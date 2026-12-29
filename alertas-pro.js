(() => {
  const STORAGE_KEY_CFG = "fin_alertas_pro_cfg";
  const STORAGE_KEY_ENVIADAS = "fin_alertas_pro_enviadas";

  const cfgDefault = {
    autoWA: false,
    apiKey: "",
    alertaSueldoPct: 75,     // Avisa cuando ya gastaste >= 75% de tu sueldo
    alertaDeudaPct: 35,      // Avisa si Créditos + TC superan el 35% de tu sueldo
    alertaItemPct: 30,       // Avisa si una partida (no vivienda) supera el 30% del sueldo
    alertaGastoUnicoPct: 15  // Avisa si un solo gasto supera el 15% del sueldo
  };

  let cfgPro = { ...cfgDefault, ...(JSON.parse(localStorage.getItem(STORAGE_KEY_CFG)) || {}) };
  let alertasEnviadas = JSON.parse(localStorage.getItem(STORAGE_KEY_ENVIADAS)) || {};
  let timerEval = null;

  const parseCLP = (txt) => {
    if (!txt) return 0;
    const neg = String(txt).includes("-");
    const n = parseInt(String(txt).replace(/[^\d]/g, ""), 10) || 0;
    return neg ? -n : n;
  };

  const fmtCLP = (v) => "$" + Math.round(v).toLocaleString("es-CL");

  const norm = (s) =>
    String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function guardarCfg() {
    localStorage.setItem(STORAGE_KEY_CFG, JSON.stringify(cfgPro));
  }

  function guardarEnviadas() {
    localStorage.setItem(STORAGE_KEY_ENVIADAS, JSON.stringify(alertasEnviadas));
  }

  // --- ENVÍO AUTOMÁTICO A WHATSAPP (CALLMEBOT SIN FIREBASE) ---
  function enviarWhatsAppAutomatico(texto, esPrueba = false) {
    const waCfg = JSON.parse(localStorage.getItem("fin_wa")) || { numero: "" };
    const telefono = (waCfg.numero || "").replace(/\D/g, "");
    const apiKey = (cfgPro.apiKey || "").trim();

    if (!telefono || !apiKey) {
      if (esPrueba) alert("Primero guarda tu número de WhatsApp (ej. 56912345678) y tu API Key de CallMeBot.");
      return false;
    }

    const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(telefono)}&text=${encodeURIComponent(texto)}&apikey=${encodeURIComponent(apiKey)}`;

    // mode: 'no-cors' permite enviar la alerta desde GitHub Pages sin servidor ni Firebase
    fetch(url, { mode: "no-cors" })
      .then(() => {
        if (esPrueba) mostrarAviso("📲 Mensaje de prueba enviado. Revisa tu WhatsApp en 5 segundos.");
      })
      .catch(() => {
        if (esPrueba) mostrarAviso("⚠️ No se pudo conectar con CallMeBot. Revisa tu conexión.");
      });

    return true;
  }

  function mostrarAviso(msg) {
    const toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = msg;
      toast.classList.remove("hidden");
      setTimeout(() => toast.classList.add("hidden"), 4000);
    }
  }

  // --- MOTOR DE LAS 7 ALERTAS ANTI-ENDEUDAMIENTO ---
  function calcularAlertasAntiDeuda() {
    const alertas = [];
    const filtroTipo = document.getElementById("filtro-tipo")?.value || "mes";
    const periodo = filtroTipo === "mes"
      ? (document.getElementById("filtro-mes")?.value || new Date().toISOString().slice(0, 7))
      : (document.getElementById("filtro-anio")?.value || String(new Date().getFullYear()));

    const ingresos = parseCLP(document.getElementById("kpi-ingresos")?.textContent);
    const gastos = parseCLP(document.getElementById("kpi-gastos")?.textContent);
    const presupuestos = JSON.parse(localStorage.getItem("fin_presupuestos")) || { global: 0, umbral: 75, partidas: {} };
    const movimientos = JSON.parse(localStorage.getItem("fin_movimientos")) || [];
    const umbral = presupuestos.umbral || 75;
    const mult = filtroTipo === "anio" ? 12 : 1;

    if (ingresos <= 0 && gastos <= 0) return { periodo, alertas };

    // Leer totales reales + cuotas por partida directo desde la tabla de informes
    const gastosPorPartida = {};
    document.querySelectorAll("#tabla-partidas tr").forEach((tr) => {
      const tds = tr.querySelectorAll("td");
      if (tds.length >= 4) {
        const nombre = tds[0].textContent.trim();
        const tipoTxt = norm(tds[1].textContent);
        const total = parseCLP(tds[3].textContent);
        if (tipoTxt.includes("gast") || tipoTxt.includes("egre")) {
          gastosPorPartida[nombre] = total;
        }
      }
    });

    // 1. PELIGRO DE DÉFICIT / ENDEUDAMIENTO (Gastos > Ingresos)
    if (ingresos > 0 && gastos > ingresos) {
      const deficit = gastos - ingresos;
      alertas.push({
        id: `${periodo}_deficit`,
        nivel: "danger",
        texto: `🆘 DÉFICIT: Tus gastos y cuotas (${fmtCLP(gastos)}) superan tu sueldo (${fmtCLP(ingresos)}) por ${fmtCLP(deficit)}. Evita usar crédito.`
      });
    } else if (ingresos > 0) {
      // 2. POCO SUELDO DISPONIBLE
      const pctSueldo = Math.round((gastos / ingresos) * 100);
      const restante = ingresos - gastos;
      if (pctSueldo >= 90) {
        alertas.push({
          id: `${periodo}_sueldo_90`,
          nivel: "danger",
          texto: `🚨 SUELDO CRÍTICO: Ya usaste el ${pctSueldo}% de tus ingresos. Solo te quedan ${fmtCLP(restante)} disponibles.`
        });
      } else if (pctSueldo >= cfgPro.alertaSueldoPct) {
        alertas.push({
          id: `${periodo}_sueldo_warn`,
          nivel: "warning",
          texto: `⚠️ POCO SUELDO: Llevas el ${pctSueldo}% de tus ingresos comprometidos. Te quedan ${fmtCLP(restante)}.`
        });
      }
    }

    // 3. RITMO DE GASTO ACELERADO (solo mes en curso)
    const hoy = new Date();
    const mesActual = hoy.toISOString().slice(0, 7);
    if (filtroTipo === "mes" && periodo === mesActual && gastos > 0) {
      const diaActual = hoy.getDate();
      const diasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
      const pctMes = (diaActual / diasMes) * 100;
      const baseRef = (presupuestos.global > 0 ? presupuestos.global : ingresos);

      if (diaActual >= 5 && baseRef > 0) {
        const pctGastado = (gastos / baseRef) * 100;
        const proyectado = Math.round((gastos / diaActual) * diasMes);
        if (pctGastado > pctMes + 15 && proyectado > baseRef) {
          alertas.push({
            id: `${periodo}_ritmo`,
            nivel: "warning",
            texto: `⏱️ RITMO ACELERADO: Al día ${diaActual} llevas ${Math.round(pctGastado)}% gastado. A este ritmo terminarás el mes en ${fmtCLP(proyectado)} (sobre tu límite de ${fmtCLP(baseRef)}).`
          });
        }
      }
    }

    // 4. SOBRECARGA DE DEUDAS Y TARJETAS DE CRÉDITO
    if (ingresos > 0) {
      let totalDeudas = 0;
      Object.entries(gastosPorPartida).forEach(([part, monto]) => {
        const p = norm(part);
        if (p.includes("credito") || p.includes("tarjeta") || p.includes("tc ") || p.includes("cmr") || p.includes("santander") || p.includes("itau") || p.includes("cuota")) {
          totalDeudas += monto;
        }
      });
      const pctDeuda = Math.round((totalDeudas / ingresos) * 100);
      if (pctDeuda >= cfgPro.alertaDeudaPct) {
        alertas.push({
          id: `${periodo}_deuda_alta`,
          nivel: pctDeuda >= 50 ? "danger" : "warning",
          texto: `💳 ALTA CARGA DE DEUDAS: Créditos y tarjetas suman ${fmtCLP(totalDeudas)} (${pctDeuda}% de tu sueldo). Lo sano es bajo ${cfgPro.alertaDeudaPct}%.`
        });
      }
    }

    // 5. GASTO CONCENTRADO EN UNA SOLA PARTIDA (excluyendo vivienda/arriendo)
    if (ingresos > 0) {
      Object.entries(gastosPorPartida).forEach(([part, monto]) => {
        const p = norm(part);
        if (p.includes("vivienda") || p.includes("arriendo") || p.includes("hipotecario") || p.includes("dividendo")) return;
        const pct = Math.round((monto / ingresos) * 100);
        if (pct >= cfgPro.alertaItemPct) {
          alertas.push({
            id: `${periodo}_concentracion_${p}`,
            nivel: "warning",
            texto: `🔥 GASTO ALTO EN "${part}": Ya consume el ${pct}% de tus ingresos (${fmtCLP(monto)}).`
          });
        }
      });
    }

    // 6. GASTO INDIVIDUAL INUSUALMENTE GRANDE
    if (ingresos > 0) {
      const topeUnico = ingresos * (cfgPro.alertaGastoUnicoPct / 100);
      const grandes = movimientos.filter((m) =>
        m.tipo === "gasto" &&
        m.fecha && m.fecha.startsWith(periodo) &&
        !norm(m.partida).includes("vivienda") &&
        m.monto >= topeUnico
      );
      if (grandes.length > 0) {
        const mayor = grandes.sort((a, b) => b.monto - a.monto)[0];
        alertas.push({
          id: `${periodo}_gasto_grande_${mayor.id}`,
          nivel: "warning",
          texto: `💸 GASTO FUERTE DETECTADO: "${mayor.desc}" por ${fmtCLP(mayor.monto)} equivale al ${Math.round((mayor.monto / ingresos) * 100)}% de tu sueldo.`
        });
      }
    }

    // 7. PRESUPUESTOS GLOBAL Y POR PARTIDA (para enviarlos también automático a WA)
    const limG = (presupuestos.global || 0) * mult;
    if (limG > 0) {
      const pct = Math.round((gastos / limG) * 100);
      if (pct >= 100) {
        alertas.push({ id: `${periodo}_pres_global_100`, nivel: "danger", soloWA: true, texto: `🚨 Presupuesto GLOBAL excedido: ${pct}% (${fmtCLP(gastos)} / ${fmtCLP(limG)}).` });
      } else if (pct >= umbral) {
        alertas.push({ id: `${periodo}_pres_global_warn`, nivel: "warning", soloWA: true, texto: `⚠️ Presupuesto GLOBAL cerca del límite: ${pct}% (${fmtCLP(gastos)} / ${fmtCLP(limG)}).` });
      }
    }

    Object.entries(presupuestos.partidas || {}).forEach(([part, limBase]) => {
      const lim = (limBase || 0) * mult;
      if (lim > 0 && gastosPorPartida[part]) {
        const g = gastosPorPartida[part];
        const pct = Math.round((g / lim) * 100);
        if (pct >= 100) {
          alertas.push({ id: `${periodo}_pres_${norm(part)}_100`, nivel: "danger", soloWA: true, texto: `🚨 Partida "${part}" EXCEDIDA: ${pct}% (${fmtCLP(g)} / ${fmtCLP(lim)}).` });
        } else if (pct >= umbral) {
          alertas.push({ id: `${periodo}_pres_${norm(part)}_warn`, nivel: "warning", soloWA: true, texto: `⚠️ Partida "${part}" al ${pct}% de su presupuesto (${fmtCLP(g)} / ${fmtCLP(lim)}).` });
        }
      }
    });

    return { periodo, alertas };
  }

  // --- RENDERIZAR ALERTAS EXTRA EN PANTALLA + DISPARAR WHATSAPP AUTOMÁTICO ---
  function evaluarYNotificar() {
    const { periodo, alertas } = calcularAlertasAntiDeuda();
    const box = document.getElementById("alertas-container");

    // 1. Mostrar en el Centro de Alertas las nuevas alertas anti-endeudamiento
    if (box) {
      box.querySelectorAll(".alerta-pro-item").forEach((el) => el.remove());
      const visibles = alertas.filter((a) => !a.soloWA);

      if (visibles.length > 0) {
        box.classList.remove("hidden");
        visibles.forEach((a) => {
          const div = document.createElement("div");
          div.className = `alerta-item alerta-${a.nivel} alerta-pro-item`;
          div.innerHTML = `
            <span>${a.texto}</span>
            <button class="btn btn-whatsapp btn-sm">📲 WhatsApp</button>
          `;
          div.querySelector("button").addEventListener("click", () => {
            if (window.enviarMensajeDirectoWA) window.enviarMensajeDirectoWA(a.texto);
          });
          box.appendChild(div);
        });
      }
    }

    // 2. Enviar por WhatsApp automático solo las alertas NUEVAS (anti-spam)
    if (!cfgPro.autoWA || !cfgPro.apiKey || alertas.length === 0) return;

    const nuevas = alertas.filter((a) => !alertasEnviadas[a.id]);
    if (nuevas.length === 0) return;

    const mensaje =
      `🛡️ *ALERTA ANTI-ENDEUDAMIENTO (${periodo})*\n\n` +
      nuevas.map((a) => `• ${a.texto}`).join("\n\n");

    if (enviarWhatsAppAutomatico(mensaje, false)) {
      nuevas.forEach((a) => (alertasEnviadas[a.id] = Date.now()));
      guardarEnviadas();
      mostrarAviso(`📲 ${nuevas.length} alerta(s) enviadas automáticamente a tu WhatsApp`);
    }
  }

  // --- INYECTAR PANEL DE CONFIGURACIÓN EN ⚙️ AJUSTES ---
  function inyectarPanelAjustes() {
    const tabAjustes = document.getElementById("tab-whatsapp");
    if (!tabAjustes || document.getElementById("card-alertas-pro")) return;

    const card = document.createElement("div");
    card.id = "card-alertas-pro";
    card.className = "card";
    card.innerHTML = `
      <h3>🛡️ Alertas Automáticas Anti-Endeudamiento (WhatsApp)</h3>
      <p class="helper-text">
        Envía avisos automáticos a tu WhatsApp sin presionar botones usando <strong>CallMeBot</strong> (gratis, sin Firebase).
      </p>
      <div class="form-grid" style="margin-bottom:12px;">
        <div class="form-field full-width">
          <label class="toggle-row">
            <input type="checkbox" id="pro-auto-wa" ${cfgPro.autoWA ? "checked" : ""}>
            <span><strong>Activar envío automático a WhatsApp al detectar alertas</strong></span>
          </label>
        </div>
        <div class="form-field">
          <label for="pro-apikey">API Key de CallMeBot</label>
          <input type="text" id="pro-apikey" value="${cfgPro.apiKey}" placeholder="Ej: 1234567">
        </div>
        <div class="form-field">
          <label for="pro-sueldo-pct">Avisar poco sueldo al usar (%)</label>
          <input type="number" id="pro-sueldo-pct" min="40" max="95" value="${cfgPro.alertaSueldoPct}">
        </div>
        <div class="form-field">
          <label for="pro-deuda-pct">Tope sano de deudas/TC (% sueldo)</label>
          <input type="number" id="pro-deuda-pct" min="15" max="80" value="${cfgPro.alertaDeudaPct}">
        </div>
        <div class="form-field">
          <label for="pro-item-pct">Alerta por partida alta (% sueldo)</label>
          <input type="number" id="pro-item-pct" min="15" max="70" value="${cfgPro.alertaItemPct}">
        </div>
      </div>
      <div class="whatsapp-actions">
        <button type="button" id="btn-guardar-pro" class="btn btn-primary">💾 Guardar Alertas Auto</button>
        <button type="button" id="btn-probar-pro-wa" class="btn btn-whatsapp">🧪 Probar WhatsApp Auto</button>
        <button type="button" id="btn-reset-enviadas" class="btn btn-outline">🔄 Re-enviar alertas hoy</button>
      </div>
    `;

    tabAjustes.prepend(card);

    document.getElementById("btn-guardar-pro").addEventListener("click", () => {
      cfgPro.autoWA = document.getElementById("pro-auto-wa").checked;
      cfgPro.apiKey = document.getElementById("pro-apikey").value.trim();
      cfgPro.alertaSueldoPct = parseInt(document.getElementById("pro-sueldo-pct").value, 10) || 75;
      cfgPro.alertaDeudaPct = parseInt(document.getElementById("pro-deuda-pct").value, 10) || 35;
      cfgPro.alertaItemPct = parseInt(document.getElementById("pro-item-pct").value, 10) || 30;
      guardarCfg();
      mostrarAviso("✅ Configuración de alertas automáticas guardada");
      evaluarYNotificar();
    });

    document.getElementById("btn-probar-pro-wa").addEventListener("click", () => {
      cfgPro.apiKey = document.getElementById("pro-apikey").value.trim();
      guardarCfg();
      enviarWhatsAppAutomatico("✅ *Prueba exitosa*: Tu App Finanzas ya envía alertas automáticas anti-endeudamiento a tu WhatsApp.", true);
    });

    document.getElementById("btn-reset-enviadas").addEventListener("click", () => {
      alertasEnviadas = {};
      guardarEnviadas();
      mostrarAviso("🔄 Historial reiniciado. Evaluando alertas...");
      evaluarYNotificar();
    });
  }

  // --- INICIAR Y VIGILAR CAMBIOS EN LA APP ---
  function iniciar() {
    inyectarPanelAjustes();

    const programarEvaluacion = () => {
      clearTimeout(timerEval);
      timerEval = setTimeout(evaluarYNotificar, 450);
    };

    const observer = new MutationObserver(programarEvaluacion);
    ["kpi-gastos", "kpi-ingresos", "tabla-partidas"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el, { childList: true, characterData: true, subtree: true });
    });

    programarEvaluacion();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();

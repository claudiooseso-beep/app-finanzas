// --- PARTIDAS POR DEFECTO (INCLUYE CRÉDITOS, TARJETAS Y SEGUROS) ---
const DEFAULT_PARTIDAS_GASTO = [
  "Alimentación",
  "Vivienda",
  "Transporte",
  "Servicios Básicos",
  "Créditos",
  "Tarjeta de Crédito Itaú",
  "Tarjeta de Crédito CMR",
  "Tarjeta de Crédito Santander",
  "Seguros",
  "Salud",
  "Entretenimiento",
  "Educación",
  "Compras y Ropa",
  "Otros Gastos"
];

const DEFAULT_PARTIDAS_INGRESO = [
  "Salario",
  "Freelance",
  "Inversiones",
  "Ventas",
  "Reembolsos",
  "Otros Ingresos"
];

// Diccionario de reconocimiento automático (se combina con las reglas del usuario)
const DICCIONARIO_BASE = {
  "Tarjeta de Crédito Itaú": ["tarjeta itau", "tc itau", "visa itau", "mastercard itau", "pago itau", "itau tc", "pac itau", "itau"],
  "Tarjeta de Crédito CMR": ["cmr", "tarjeta cmr", "tc cmr", "pago cmr", "banco falabella cmr", "cmr falabella", "puntos cmr"],
  "Tarjeta de Crédito Santander": ["tarjeta santander", "tc santander", "pago santander", "worldmember", "santander latam", "visa santander", "mastercard santander", "santander tc"],
  "Créditos": ["credito", "cuota credito", "prestamo", "credito consumo", "credito automotriz", "financiamiento", "cae", "cuota banco", "dividendo credito", "tanner", "forum", "coopeuch", "caja los andes", "la araucana"],
  "Seguros": ["seguro", "poliza", "soap", "seguro auto", "seguro automotriz", "seguro vida", "seguro hogar", "seguro salud", "seguro complementario", "metlife", "consorcio", "bci seguros", "mapfre", "hdi", "chilena consolidada", "bice vida", "zurich", "sura", "liberty"],
  "Alimentación": ["supermercado", "lider", "jumbo", "unimarc", "santa isabel", "acuenta", "tottus", "pan", "panaderia", "almuerzo", "cena", "desayuno", "restaurant", "restaurante", "cafe", "cafeteria", "comida", "pedidosya", "ubereats", "rappi", "verduleria", "carniceria", "sushi", "pizza", "hamburguesa", "mercado", "feria"],
  "Vivienda": ["arriendo", "alquiler", "dividendo", "hipoteca", "gastos comunes", "condominio", "ferreteria", "sodimac", "easy", "hogar"],
  "Transporte": ["uber", "didi", "cabify", "taxi", "metro", "bip", "micro", "bus", "pasaje", "bencina", "combustible", "copec", "shell", "petrobras", "aramco", "estacionamiento", "peaje", "tag", "mecanico", "auto"],
  "Servicios Básicos": ["luz", "electricidad", "enel", "cge", "agua", "essbio", "aguas andinas", "gas", "lipigas", "abastible", "gasco", "metrogas", "internet", "wifi", "celular", "plan", "entel", "movistar", "wom", "claro", "vtr", "mundo", "gtd"],
  "Salud": ["farmacia", "cruz verde", "salcobrand", "ahumada", "simi", "remedio", "medicamento", "doctor", "medico", "consulta", "clinica", "hospital", "dentista", "examen", "isapre", "fonasa", "optica"],
  "Entretenimiento": ["cine", "netflix", "spotify", "disney", "hbo", "max", "prime", "youtube", "bar", "pub", "salida", "fiesta", "concierto", "juego", "steam", "playstation", "xbox", "vacaciones", "viaje", "hotel"],
  "Educación": ["universidad", "colegio", "instituto", "curso", "matricula", "mensualidad", "libro", "cuaderno", "libreria", "udemy", "clases"],
  "Compras y Ropa": ["ropa", "zapatillas", "zapatos", "falabella", "paris", "ripley", "h&m", "zara", "mercadolibre", "amazon", "aliexpress", "shein", "mall", "tienda", "regalo"],
  "Salario": ["sueldo", "salario", "nomina", "remuneracion", "quincena", "aguinaldo", "liquidacion"],
  "Freelance": ["freelance", "honorarios", "boleta", "proyecto", "asesoria", "servicio prestado"],
  "Inversiones": ["dividendo ganado", "interes", "deposito a plazo", "acciones", "cripto", "rentabilidad", "fintual", "racional"],
  "Ventas": ["venta", "vendi", "cliente", "cobro"],
  "Reembolsos": ["reembolso", "devolucion", "bonificacion", "isapre reembolso"]
};

const PALABRAS_INGRESO = [
  "sueldo", "salario", "me pagaron", "pago recibido", "abono", "ingreso",
  "freelance", "vendi", "venta", "bono", "reembolso", "devolucion",
  "transferencia recibida", "honorarios", "deposito", "remuneracion"
];

// --- ESTADO PERSISTENTE ---
const fusionarPartidas = (guardadas, defaults) => {
  const res = Array.isArray(guardadas) ? [...guardadas] : [];
  defaults.forEach((d) => {
    if (!res.some((x) => normalizarClave(x) === normalizarClave(d))) {
      res.push(d);
    }
  });
  return res;
};

function normalizarTexto(txt) {
  return String(txt || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function normalizarClave(txt) {
  return normalizarTexto(txt)
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .split(" ")
    .map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w))
    .join(" ");
}

let partidasGasto = fusionarPartidas(JSON.parse(localStorage.getItem("fin_partidas_gasto")), DEFAULT_PARTIDAS_GASTO);
let partidasIngreso = fusionarPartidas(JSON.parse(localStorage.getItem("fin_partidas_ingreso")), DEFAULT_PARTIDAS_INGRESO);
let movimientos = JSON.parse(localStorage.getItem("fin_movimientos")) || [];
let presupuestos = JSON.parse(localStorage.getItem("fin_presupuestos")) || { global: 0, umbral: 75, partidas: {} };
let reglasUsuario = JSON.parse(localStorage.getItem("fin_reglas")) || {};
let configWA = JSON.parse(localStorage.getItem("fin_wa")) || { numero: "" };
let configAlertas = JSON.parse(localStorage.getItem("fin_alertas_cfg")) || { sonido: true };
let seguridad = JSON.parse(localStorage.getItem("fin_seguridad")) || { activo: false, patron: null, faceIdCred: null };

let excelTemporal = [];
let chartPartidas = null;
let chartComparativa = null;

// Patrón táctil
let modoBloqueo = "unlock";
let patronTemporalSetup = "";
let dibujandoPatron = false;
let puntosSeleccionados = [];

// --- UTILIDADES ---
const formatoMoneda = (valor) => "$" + Math.round(valor).toLocaleString("es-CL");

const mostrarToast = (msg) => {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3800);
};

const bufferToBase64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const base64ToBuffer = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

function capitalizarNombre(str) {
  const clean = String(str || "").trim().replace(/\s+/g, " ");
  if (!clean) return "";
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

// --- GESTIÓN INTELIGENTE DE PARTIDAS (RECONOCER REPETIDAS O CREAR NUEVAS) ---
function buscarPartidaExistente(nombreRaw, tipoPreferido = null) {
  const clave = normalizarClave(nombreRaw);
  if (!clave) return null;

  const buscarEnLista = (lista, tipo) => {
    // 1. Coincidencia exacta normalizada o singular/plural
    const exacta = lista.find((p) => normalizarClave(p) === clave);
    if (exacta) return { partida: exacta, tipo };

    // 2. Coincidencia por alias conocido (ej. "tc cmr" -> "Tarjeta de Crédito CMR")
    for (const p of lista) {
      const kws = DICCIONARIO_BASE[p] || [];
      if (kws.some((kw) => normalizarClave(kw) === clave)) {
        return { partida: p, tipo };
      }
    }
    return null;
  };

  if (tipoPreferido === "gasto") return buscarEnLista(partidasGasto, "gasto") || buscarEnLista(partidasIngreso, "ingreso");
  if (tipoPreferido === "ingreso") return buscarEnLista(partidasIngreso, "ingreso") || buscarEnLista(partidasGasto, "gasto");
  return buscarEnLista(partidasGasto, "gasto") || buscarEnLista(partidasIngreso, "ingreso");
}

function asegurarPartida(nombreRaw, tipo = "gasto", keywordsExtra = []) {
  const existente = buscarPartidaExistente(nombreRaw, tipo);
  let nombreFinal;
  let fueCreada = false;

  if (existente) {
    nombreFinal = existente.partida;
  } else {
    nombreFinal = capitalizarNombre(nombreRaw);
    if (!nombreFinal) return { partida: tipo === "ingreso" ? "Otros Ingresos" : "Otros Gastos", fueCreada: false };
    if (tipo === "ingreso") {
      partidasIngreso.push(nombreFinal);
    } else {
      // Insertar antes de "Otros Gastos" si existe
      const idxOtros = partidasGasto.indexOf("Otros Gastos");
      if (idxOtros >= 0) partidasGasto.splice(idxOtros, 0, nombreFinal);
      else partidasGasto.push(nombreFinal);
    }
    fueCreada = true;
  }

  // Registrar palabras clave adicionales
  keywordsExtra
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean)
    .forEach((kw) => {
      reglasUsuario[kw] = nombreFinal;
    });

  guardarStorage();
  refrescarCatalogosPartidas();
  return { partida: nombreFinal, fueCreada };
}

function refrescarCatalogosPartidas() {
  actualizarSelectPartidas();
  renderInputsPresupuesto();
  renderGestorPartidas();

  const selRegla = document.getElementById("regla-partida");
  const prev = selRegla.value;
  selRegla.innerHTML = [...partidasGasto, ...partidasIngreso]
    .map((p) => `<option value="${p}">${p}</option>`)
    .join("");
  if (prev) selRegla.value = prev;
}

// --- MOTOR DE CLASIFICACIÓN AUTOMÁTICA ---
function clasificarTexto(texto, tipoForzado = null) {
  const norm = normalizarTexto(texto);
  let tipo = tipoForzado;

  if (!tipo) {
    const esIngreso = PALABRAS_INGRESO.some((p) => norm.includes(normalizarTexto(p)));
    tipo = esIngreso ? "ingreso" : "gasto";
  }

  // 1. Revisar reglas personalizadas del usuario (mayor prioridad)
  const reglasOrdenadas = Object.entries(reglasUsuario).sort((a, b) => b[0].length - a[0].length);
  for (const [palabra, partida] of reglasOrdenadas) {
    if (norm.includes(normalizarTexto(palabra))) {
      const esIng = partidasIngreso.includes(partida);
      return { tipo: tipoForzado || (esIng ? "ingreso" : "gasto"), partida };
    }
  }

  // 2. Revisar si el texto menciona directamente el nombre de alguna partida (incluyendo las nuevas creadas por el usuario)
  const todas = tipo === "ingreso" ? partidasIngreso : partidasGasto;
  for (const p of todas) {
    if (p === "Otros Gastos" || p === "Otros Ingresos") continue;
    const pNorm = normalizarTexto(p);
    if (norm.includes(pNorm) || (pNorm.length > 4 && norm.includes(pNorm.slice(0, -1)))) {
      return { tipo, partida: p };
    }
  }

  // 3. Revisar diccionario base (priorizando tarjetas y términos más específicos primero)
  for (const partida of todas) {
    const keywords = DICCIONARIO_BASE[partida] || [];
    if (keywords.some((kw) => norm.includes(normalizarTexto(kw)))) {
      return { tipo, partida };
    }
  }

  return { tipo, partida: tipo === "ingreso" ? "Otros Ingresos" : "Otros Gastos" };
}

function analizarFraseRapida(frase) {
  const matchMonto = frase.match(/\$?\s*(\d{1,3}(?:\.\d{3})+|\d+(?:[.,]\d{1,2})?)/);
  if (!matchMonto) return null;

  let rawNum = matchMonto[1];
  rawNum = /^\d{1,3}(\.\d{3})+$/.test(rawNum) ? rawNum.replace(/\./g, "") : rawNum.replace(",", ".");
  const monto = parseFloat(rawNum);
  if (!monto || monto <= 0) return null;

  // Detectar hashtag para partida explícita o nueva (ej. #Mascotas o #Tarjeta_BCI)
  const matchTag = frase.match(/#([a-zA-ZáéíóúñÁÉÍÓÚÑ0-9_]+)/);
  let fraseSinTag = frase;
  let partidaTag = null;
  let esNuevaTag = false;

  const baseClasif = clasificarTexto(frase);
  let tipo = baseClasif.tipo;
  let partida = baseClasif.partida;

  if (matchTag) {
    fraseSinTag = frase.replace(matchTag[0], "");
    const nombreTag = matchTag[1].replace(/_/g, " ");
    const encontrada = buscarPartidaExistente(nombreTag, tipo);
    if (encontrada) {
      partida = encontrada.partida;
      tipo = encontrada.tipo;
    } else {
      partidaTag = capitalizarNombre(nombreTag);
      partida = partidaTag;
      esNuevaTag = true;
    }
  }

  let desc = fraseSinTag
    .replace(matchMonto[0], "")
    .replace(/\b(gaste|gasté|pague|pagué|compre|compré|me pagaron|recibi|recibí|pesos|clp|en)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!desc) desc = partida;
  desc = capitalizarNombre(desc);

  return { tipo, partida, monto, desc, esNuevaTag };
}

// --- SISTEMA DE ALERTAS, SONIDO Y NOTIFICACIONES ---
function reproducirSonidoAlerta(esCritico = false) {
  if (!configAlertas.sonido) return;
  try {
    if (navigator.vibrate) navigator.vibrate(esCritico ? [120, 80, 120] : [80]);
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(esCritico ? 880 : 620, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch (e) {}
}

function enviarNotificacionNativa(titulo, cuerpo) {
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification(titulo, { body: cuerpo });
    } catch (e) {}
  }
}

function actualizarEstadoNotif() {
  const el = document.getElementById("estado-notif-texto");
  if (!("Notification" in window)) {
    el.textContent = "Este navegador no soporta notificaciones nativas (igualmente verás alertas dentro de la app y por WhatsApp).";
    return;
  }
  if (Notification.permission === "granted") {
    el.textContent = "✅ Notificaciones activadas en este dispositivo.";
  } else if (Notification.permission === "denied") {
    el.textContent = "⚠️ Notificaciones bloqueadas en la configuración del navegador.";
  } else {
    el.textContent = "Activa las notificaciones para recibir avisos cuando te acerques a tu presupuesto.";
  }
}

function obtenerAlertasActivas(filtrados, totalGastos, mult) {
  const alertas = [];
  const umbral = presupuestos.umbral || 75;
  const esVistaMesActual =
    document.getElementById("filtro-tipo").value === "mes" &&
    document.getElementById("filtro-mes").value === new Date().toISOString().slice(0, 7);

  // 1. Alerta Global
  const limG = (presupuestos.global || 0) * mult;
  if (limG > 0) {
    const pct = Math.round((totalGastos / limG) * 100);
    const diff = limG - totalGastos;
    if (pct >= 100) {
      alertas.push({
        partida: "GLOBAL",
        nivel: "danger",
        pct,
        titulo: `🚨 Presupuesto GLOBAL excedido (${pct}%)`,
        detalle: `Gastaste ${formatoMoneda(totalGastos)} de ${formatoMoneda(limG)} — Te pasaste por ${formatoMoneda(Math.abs(diff))}`
      });
    } else if (pct >= 90) {
      alertas.push({
        partida: "GLOBAL",
        nivel: "critical",
        pct,
        titulo: `🟠 ¡Casi al tope! Presupuesto GLOBAL al ${pct}%`,
        detalle: `Llevas ${formatoMoneda(totalGastos)} de ${formatoMoneda(limG)} — Solo te quedan ${formatoMoneda(diff)}`
      });
    } else if (pct >= umbral) {
      alertas.push({
        partida: "GLOBAL",
        nivel: "warning",
        pct,
        titulo: `⚠️ Acercándote al límite GLOBAL (${pct}%)`,
        detalle: `Llevas ${formatoMoneda(totalGastos)} de ${formatoMoneda(limG)} — Te quedan ${formatoMoneda(diff)}`
      });
    } else if (esVistaMesActual && totalGastos > 0) {
      // Proyección de ritmo diario
      const hoy = new Date();
      const dia = hoy.getDate();
      const diasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
      if (dia >= 5) {
        const proyectado = (totalGastos / dia) * diasMes;
        if (proyectado > limG) {
          alertas.push({
            partida: "PROYECCION",
            nivel: "info",
            pct,
            titulo: `📈 Ritmo de gasto alto este mes`,
            detalle: `A este ritmo proyectas gastar ${formatoMoneda(proyectado)} (tu meta mensual es ${formatoMoneda(limG)})`
          });
        }
      }
    }
  }

  // 2. Alertas por Partida
  partidasGasto.forEach((p) => {
    const lim = (presupuestos.partidas[p] || 0) * mult;
    if (lim > 0) {
      const g = filtrados.filter((m) => m.tipo === "gasto" && m.partida === p).reduce((s, m) => s + m.monto, 0);
      const pct = Math.round((g / lim) * 100);
      const diff = lim - g;
      if (pct >= 100) {
        alertas.push({
          partida: p,
          nivel: "danger",
          pct,
          titulo: `🚨 "${p}" excedida (${pct}%)`,
          detalle: `${formatoMoneda(g)} / ${formatoMoneda(lim)} — Excedido por ${formatoMoneda(Math.abs(diff))}`
        });
      } else if (pct >= 90) {
        alertas.push({
          partida: p,
          nivel: "critical",
          pct,
          titulo: `🟠 "${p}" al tope (${pct}%)`,
          detalle: `${formatoMoneda(g)} / ${formatoMoneda(lim)} — Solo quedan ${formatoMoneda(diff)}`
        });
      } else if (pct >= umbral) {
        alertas.push({
          partida: p,
          nivel: "warning",
          pct,
          titulo: `⚠️ "${p}" cerca del límite (${pct}%)`,
          detalle: `${formatoMoneda(g)} / ${formatoMoneda(lim)} — Quedan ${formatoMoneda(diff)}`
        });
      }
    }
  });

  return alertas;
}

function mostrarModalAlertas(alertasMostrar) {
  if (!alertasMostrar || !alertasMostrar.length) return;
  const body = document.getElementById("alert-modal-body");
  body.innerHTML = alertasMostrar.map((a) => `
    <div class="alerta-item alerta-${a.nivel}">
      <div class="alerta-detalle">
        <strong>${a.titulo}</strong>
        <span class="alerta-sub">${a.detalle}</span>
      </div>
    </div>
  `).join("");
  document.getElementById("alert-modal").classList.remove("hidden");
}

function dispararAlertasPostRegistro(partidasAfectadas = []) {
  const filtrados = obtenerMovimientosFiltrados();
  const mult = obtenerMultiplicadorPeriodo();
  const totalGastos = filtrados.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
  const todasAlertas = obtenerAlertasActivas(filtrados, totalGastos, mult);

  const relevantes = todasAlertas.filter(
    (a) => a.partida === "GLOBAL" || partidasAfectadas.includes(a.partida)
  );

  if (relevantes.length > 0) {
    const hayCritica = relevantes.some((a) => a.nivel === "danger" || a.nivel === "critical");
    reproducirSonidoAlerta(hayCritica);
    mostrarModalAlertas(relevantes);
    enviarNotificacionNativa("Alerta de Presupuesto", relevantes.map((a) => `${a.titulo}: ${a.detalle}`).join("\n"));
  }
}

// --- PANTALLA DE BLOQUEO (FACE ID + PATRÓN) ---
function iniciarPantallaBloqueo(forzarSetup = false) {
  const lockScreen = document.getElementById("lock-screen");
  const title = document.getElementById("lock-title");
  const subtitle = document.getElementById("lock-subtitle");
  const btnFaceId = document.getElementById("btn-faceid-unlock");
  const btnSkip = document.getElementById("btn-skip-setup");
  document.getElementById("lock-error").textContent = "";
  limpiarPatronVisual();

  if (forzarSetup) {
    modoBloqueo = "setup1";
    title.textContent = "Crea tu Patrón";
    subtitle.textContent = "Une al menos 4 puntos para proteger tu app";
    btnFaceId.classList.add("hidden");
    btnSkip.classList.remove("hidden");
    lockScreen.classList.remove("hidden");
    return;
  }

  if (!seguridad.activo || (!seguridad.patron && !seguridad.faceIdCred)) {
    if (!localStorage.getItem("fin_seguridad_preguntado")) {
      modoBloqueo = "setup1";
      title.textContent = "Protege tus Finanzas";
      subtitle.textContent = "Dibuja un patrón (mínimo 4 puntos) para bloquear tu app";
      btnFaceId.classList.add("hidden");
      btnSkip.classList.remove("hidden");
      lockScreen.classList.remove("hidden");
    } else {
      lockScreen.classList.add("hidden");
    }
    return;
  }

  modoBloqueo = "unlock";
  title.textContent = "App Bloqueada";
  subtitle.textContent = seguridad.patron ? "Dibuja tu patrón o usa Face ID" : "Usa Face ID / Huella para entrar";
  btnSkip.classList.add("hidden");
  btnFaceId.classList.toggle("hidden", !seguridad.faceIdCred);
  lockScreen.classList.remove("hidden");
}

function configurarEventosPatron() {
  const wrapper = document.getElementById("pattern-wrapper");
  const obtenerPunto = (x, y) => {
    const dot = document.elementFromPoint(x, y)?.closest(".pattern-dot");
    return dot ? parseInt(dot.dataset.index) : null;
  };
  const iniciar = (x, y) => {
    dibujandoPatron = true;
    puntosSeleccionados = [];
    document.getElementById("lock-error").textContent = "";
    limpiarPatronVisual();
    const idx = obtenerPunto(x, y);
    if (idx !== null) agregarPuntoPatron(idx);
  };
  const mover = (x, y) => {
    if (!dibujandoPatron) return;
    const idx = obtenerPunto(x, y);
    if (idx !== null && !puntosSeleccionados.includes(idx)) agregarPuntoPatron(idx);
  };
  const finalizar = () => {
    if (!dibujandoPatron) return;
    dibujandoPatron = false;
    if (puntosSeleccionados.length) evaluarPatron(puntosSeleccionados.join("-"));
  };

  wrapper.addEventListener("touchstart", (e) => { e.preventDefault(); iniciar(e.touches[0].clientX, e.touches[0].clientY); }, { passive: false });
  wrapper.addEventListener("touchmove", (e) => { e.preventDefault(); mover(e.touches[0].clientX, e.touches[0].clientY); }, { passive: false });
  wrapper.addEventListener("touchend", finalizar);
  wrapper.addEventListener("mousedown", (e) => iniciar(e.clientX, e.clientY));
  window.addEventListener("mousemove", (e) => mover(e.clientX, e.clientY));
  window.addEventListener("mouseup", finalizar);
}

function agregarPuntoPatron(idx) {
  puntosSeleccionados.push(idx);
  document.querySelector(`.pattern-dot[data-index="${idx}"]`)?.classList.add("active");
  if (navigator.vibrate) navigator.vibrate(15);
  dibujarLineasPatron();
}

function dibujarLineasPatron(esError = false) {
  const svg = document.getElementById("pattern-svg");
  const rect = document.getElementById("pattern-wrapper").getBoundingClientRect();
  svg.innerHTML = "";
  const color = esError ? "#ef4444" : "#2563eb";
  for (let i = 0; i < puntosSeleccionados.length - 1; i++) {
    const d1 = document.querySelector(`.pattern-dot[data-index="${puntosSeleccionados[i]}"]`).getBoundingClientRect();
    const d2 = document.querySelector(`.pattern-dot[data-index="${puntosSeleccionados[i + 1]}"]`).getBoundingClientRect();
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", d1.left + d1.width / 2 - rect.left);
    line.setAttribute("y1", d1.top + d1.height / 2 - rect.top);
    line.setAttribute("x2", d2.left + d2.width / 2 - rect.left);
    line.setAttribute("y2", d2.top + d2.height / 2 - rect.top);
    line.setAttribute("stroke", color);
    line.setAttribute("stroke-width", "5");
    line.setAttribute("stroke-linecap", "round");
    svg.appendChild(line);
  }
}

function limpiarPatronVisual() {
  document.querySelectorAll(".pattern-dot").forEach((d) => d.classList.remove("active", "error"));
  document.getElementById("pattern-svg").innerHTML = "";
}

function mostrarErrorPatron(msg) {
  document.getElementById("lock-error").textContent = msg;
  document.querySelectorAll(".pattern-dot.active").forEach((d) => d.classList.add("error"));
  dibujarLineasPatron(true);
  setTimeout(limpiarPatronVisual, 700);
}

function evaluarPatron(patronStr) {
  const title = document.getElementById("lock-title");
  const subtitle = document.getElementById("lock-subtitle");
  if (modoBloqueo === "setup1") {
    if (puntosSeleccionados.length < 4) return mostrarErrorPatron("Une al menos 4 puntos");
    patronTemporalSetup = patronStr;
    modoBloqueo = "setup2";
    title.textContent = "Confirma tu Patrón";
    subtitle.textContent = "Dibuja el mismo patrón una vez más";
    limpiarPatronVisual();
    return;
  }
  if (modoBloqueo === "setup2") {
    if (patronStr !== patronTemporalSetup) {
      mostrarErrorPatron("No coinciden, intenta de nuevo");
      modoBloqueo = "setup1";
      title.textContent = "Crea tu Patrón";
      subtitle.textContent = "Une al menos 4 puntos";
      return;
    }
    seguridad.activo = true;
    seguridad.patron = patronStr;
    localStorage.setItem("fin_seguridad_preguntado", "1");
    guardarStorage();
    actualizarTextoSeguridad();
    document.getElementById("lock-screen").classList.add("hidden");
    mostrarToast("✅ Patrón guardado");
    return;
  }
  if (patronStr === seguridad.patron) {
    document.getElementById("lock-screen").classList.add("hidden");
    limpiarPatronVisual();
  } else {
    mostrarErrorPatron("Patrón incorrecto");
  }
}

async function activarFaceID() {
  if (!window.PublicKeyCredential) return mostrarToast("Tu navegador no soporta Face ID / Huella");
  try {
    const cred = await navigator.credentials.create({
      publicKey: {
        challenge: crypto.getRandomValues(new Uint8Array(32)),
        rp: { name: "App Finanzas", id: window.location.hostname },
        user: { id: crypto.getRandomValues(new Uint8Array(16)), name: "usuario@finanzas", displayName: "Usuario Finanzas" },
        pubKeyCredParams: [{ alg: -7, type: "public-key" }, { alg: -257, type: "public-key" }],
        authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required" },
        timeout: 60000
      }
    });
    seguridad.activo = true;
    seguridad.faceIdCred = bufferToBase64(cred.rawId);
    localStorage.setItem("fin_seguridad_preguntado", "1");
    guardarStorage();
    actualizarTextoSeguridad();
    mostrarToast("✅ Face ID / Huella activado");
  } catch (err) {
    mostrarToast("No se pudo activar Face ID (ábrelo en Safari/Chrome por HTTPS)");
  }
}

async function desbloquearConFaceID() {
  if (!seguridad.faceIdCred) return;
  try {
    await navigator.credentials.get({
      publicKey: {
        challenge: crypto.getRandomValues(new Uint8Array(32)),
        rpId: window.location.hostname,
        allowCredentials: [{ id: base64ToBuffer(seguridad.faceIdCred), type: "public-key", transports: ["internal"] }],
        userVerification: "required",
        timeout: 60000
      }
    });
    document.getElementById("lock-screen").classList.add("hidden");
    mostrarToast("🔓 Desbloqueado con biometría");
  } catch (err) {
    document.getElementById("lock-error").textContent = "Biometría cancelada. Usa tu patrón.";
  }
}

function actualizarTextoSeguridad() {
  const el = document.getElementById("estado-seguridad-texto");
  if (!seguridad.activo) return (el.textContent = "Estado actual: Sin bloqueo activo.");
  const m = [];
  if (seguridad.patron) m.push("Patrón táctil");
  if (seguridad.faceIdCred) m.push("Face ID / Huella");
  el.textContent = `Estado actual: Protegido con ${m.join(" + ")}.`;
}

// --- INICIALIZACIÓN ---
document.addEventListener("DOMContentLoaded", () => {
  const hoy = new Date();
  document.getElementById("filtro-mes").value = hoy.toISOString().slice(0, 7);
  document.getElementById("mov-fecha").value = hoy.toISOString().slice(0, 10);
  document.getElementById("wa-numero").value = configWA.numero || "";
  document.getElementById("chk-sonido-alerta").checked = configAlertas.sonido !== false;

  const selectAnio = document.getElementById("filtro-anio");
  const anioActual = hoy.getFullYear();
  for (let y = anioActual + 1; y >= anioActual - 4; y--) {
    const opt = document.createElement("option");
    opt.value = y;
    opt.textContent = y;
    if (y === anioActual) opt.selected = true;
    selectAnio.appendChild(opt);
  }

  guardarStorage(); // asegura persistencia de nuevas partidas por defecto
  refrescarCatalogosPartidas();
  renderReglasUsuario();
  actualizarTextoSeguridad();
  actualizarEstadoNotif();
  configurarEventos();
  configurarEventosPatron();
  actualizarTodo();
  iniciarPantallaBloqueo(false);
});

// --- EVENTOS GENERALES ---
function configurarEventos() {
  // Modal alertas y campana
  const cerrarModal = () => document.getElementById("alert-modal").classList.add("hidden");
  document.getElementById("btn-alert-modal-close").addEventListener("click", cerrarModal);
  document.getElementById("btn-alert-modal-x").addEventListener("click", cerrarModal);
  document.getElementById("btn-alert-modal-wa").addEventListener("click", () => {
    cerrarModal();
    enviarAlertasWhatsApp();
  });

  document.getElementById("btn-campana-alertas").addEventListener("click", () => {
    const f = obtenerMovimientosFiltrados();
    const gas = f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
    const alertas = obtenerAlertasActivas(f, gas, obtenerMultiplicadorPeriodo());
    if (!alertas.length) return mostrarToast("✅ Todo bajo control: no tienes alertas de presupuesto");
    mostrarModalAlertas(alertas);
  });

  // Notificaciones
  document.getElementById("btn-activar-notif").addEventListener("click", async () => {
    if (!("Notification" in window)) return mostrarToast("Tu navegador no soporta notificaciones");
    const perm = await Notification.requestPermission();
    actualizarEstadoNotif();
    if (perm === "granted") {
      enviarNotificacionNativa("App Finanzas", "✅ ¡Notificaciones de presupuesto activadas!");
      mostrarToast("✅ Notificaciones activadas");
    }
  });

  document.getElementById("chk-sonido-alerta").addEventListener("change", (e) => {
    configAlertas.sonido = e.target.checked;
    guardarStorage();
  });

  // Seguridad
  document.getElementById("btn-faceid-unlock").addEventListener("click", desbloquearConFaceID);
  document.getElementById("btn-activar-faceid").addEventListener("click", activarFaceID);
  document.getElementById("btn-cambiar-patron").addEventListener("click", () => iniciarPantallaBloqueo(true));
  document.getElementById("btn-bloquear-ahora").addEventListener("click", () => iniciarPantallaBloqueo(!seguridad.activo));
  document.getElementById("btn-skip-setup").addEventListener("click", () => {
    localStorage.setItem("fin_seguridad_preguntado", "1");
    document.getElementById("lock-screen").classList.add("hidden");
  });
  document.getElementById("btn-desactivar-bloqueo").addEventListener("click", () => {
    seguridad = { activo: false, patron: null, faceIdCred: null };
    guardarStorage();
    actualizarTextoSeguridad();
    mostrarToast("🔓 Bloqueo desactivado");
  });

  // Pestañas
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Registro rápido inteligente
  const smartInput = document.getElementById("smart-input");
  const smartPreview = document.getElementById("smart-preview");

  smartInput.addEventListener("input", () => {
    const res = analizarFraseRapida(smartInput.value);
    if (!res) return smartPreview.classList.add("hidden");
    smartPreview.classList.remove("hidden");
    smartPreview.innerHTML = `
      <span class="badge badge-${res.tipo}">${res.tipo.toUpperCase()}</span>
      <span class="badge badge-partida">📂 ${res.partida}</span>
      ${res.esNuevaTag ? `<span class="badge badge-nueva">🆕 Se creará partida</span>` : ""}
      <strong>${formatoMoneda(res.monto)}</strong>
      <span>(${res.desc})</span>
    `;
  });

  document.getElementById("form-smart").addEventListener("submit", (e) => {
    e.preventDefault();
    const res = analizarFraseRapida(smartInput.value);
    if (!res) return mostrarToast("Incluye un monto numérico. Ej: 'Pago CMR 50000'");

    let partidaFinal = res.partida;
    if (res.esNuevaTag) {
      partidaFinal = asegurarPartida(res.partida, res.tipo).partida;
    }

    const mesSel = document.getElementById("filtro-mes").value;
    const hoy = new Date().toISOString().slice(0, 10);
    movimientos.push({
      id: Date.now(),
      tipo: res.tipo,
      partida: partidaFinal,
      fecha: hoy.startsWith(mesSel) ? hoy : `${mesSel}-01`,
      monto: res.monto,
      desc: res.desc
    });

    guardarStorage();
    smartInput.value = "";
    smartPreview.classList.add("hidden");
    actualizarTodo();
    mostrarToast(`✅ Registrado en "${partidaFinal}"`);
    if (res.tipo === "gasto") dispararAlertasPostRegistro([partidaFinal]);
  });

  // Registro manual + creación de partida al vuelo
  document.getElementById("mov-desc").addEventListener("input", (e) => {
    if (e.target.value.trim().length < 3) return;
    const { tipo, partida } = clasificarTexto(e.target.value);
    document.getElementById("mov-tipo").value = tipo;
    actualizarSelectPartidas();
    document.getElementById("mov-partida").value = partida;
    document.getElementById("mov-nueva-partida-wrap").classList.add("hidden");
  });

  document.getElementById("mov-tipo").addEventListener("change", () => {
    actualizarSelectPartidas();
    document.getElementById("mov-nueva-partida-wrap").classList.add("hidden");
  });

  document.getElementById("mov-partida").addEventListener("change", (e) => {
    const esNueva = e.target.value === "__NUEVA__";
    document.getElementById("mov-nueva-partida-wrap").classList.toggle("hidden", !esNueva);
    document.getElementById("mov-nueva-partida-input").required = esNueva;
  });

  document.getElementById("form-movimiento").addEventListener("submit", (e) => {
    e.preventDefault();
    const tipo = document.getElementById("mov-tipo").value;
    let partida = document.getElementById("mov-partida").value;

    if (partida === "__NUEVA__") {
      const nueva = document.getElementById("mov-nueva-partida-input").value.trim();
      if (!nueva) return mostrarToast("Escribe el nombre de la nueva partida");
      partida = asegurarPartida(nueva, tipo).partida;
    }

    movimientos.push({
      id: Date.now(),
      tipo,
      partida,
      fecha: document.getElementById("mov-fecha").value,
      monto: parseFloat(document.getElementById("mov-monto").value),
      desc: document.getElementById("mov-desc").value.trim()
    });

    guardarStorage();
    e.target.reset();
    document.getElementById("mov-fecha").value = new Date().toISOString().slice(0, 10);
    document.getElementById("mov-nueva-partida-wrap").classList.add("hidden");
    actualizarSelectPartidas();
    actualizarTodo();
    mostrarToast(`✅ Registrado en "${partida}"`);
    if (tipo === "gasto") dispararAlertasPostRegistro([partida]);
  });

  // Filtros
  document.getElementById("filtro-tipo").addEventListener("change", (e) => {
    const esMes = e.target.value === "mes";
    document.getElementById("grupo-mes").classList.toggle("hidden", !esMes);
    document.getElementById("grupo-anio").classList.toggle("hidden", esMes);
    actualizarTodo();
  });
  document.getElementById("filtro-mes").addEventListener("change", actualizarTodo);
  document.getElementById("filtro-anio").addEventListener("change", actualizarTodo);

  // Presupuestos
  document.getElementById("form-presupuestos").addEventListener("submit", (e) => {
    e.preventDefault();
    presupuestos.global = parseFloat(document.getElementById("pres-global").value) || 0;
    presupuestos.umbral = parseInt(document.getElementById("pres-umbral").value) || 75;
    partidasGasto.forEach((p, idx) => {
      const input = document.getElementById(`pres-gasto-${idx}`);
      if (input) presupuestos.partidas[p] = parseFloat(input.value) || 0;
    });
    guardarStorage();
    actualizarTodo();
    mostrarToast("💾 Presupuestos y alertas guardados");
  });

  // Gestor de Partidas (sin tocar código)
  document.getElementById("form-nueva-partida").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nueva-partida-nombre").value.trim();
    const tipo = document.getElementById("nueva-partida-tipo").value;
    const kws = document.getElementById("nueva-partida-keywords").value.split(",");
    if (!nombre) return;

    const { partida, fueCreada } = asegurarPartida(nombre, tipo, kws);
    e.target.reset();
    renderReglasUsuario();
    actualizarTodo();
    mostrarToast(
      fueCreada
        ? `✅ Nueva partida "${partida}" creada`
        : `🔄 Partida "${partida}" ya existía (reconocida automáticamente)`
    );
  });

  // Reglas
  document.getElementById("form-regla").addEventListener("submit", (e) => {
    e.preventDefault();
    const palabra = document.getElementById("regla-palabra").value.trim().toLowerCase();
    const partida = document.getElementById("regla-partida").value;
    if (!palabra) return;
    reglasUsuario[palabra] = partida;
    guardarStorage();
    e.target.reset();
    renderReglasUsuario();
    mostrarToast(`🧠 Regla guardada: "${palabra}" → ${partida}`);
  });

  // Excel
  const inputExcel = document.getElementById("input-excel");
  const dropzone = document.getElementById("dropzone");
  inputExcel.addEventListener("change", (e) => {
    if (e.target.files[0]) procesarArchivoExcel(e.target.files[0]);
    inputExcel.value = "";
  });
  dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    if (e.dataTransfer.files[0]) procesarArchivoExcel(e.dataTransfer.files[0]);
  });

  document.getElementById("chk-excel-todos").addEventListener("change", (e) => {
    excelTemporal.forEach((item) => (item.incluir = e.target.checked));
    document.querySelectorAll(".chk-excel-fila").forEach((c) => (c.checked = e.target.checked));
  });

  document.getElementById("btn-descargar-plantilla").addEventListener("click", descargarExcelPrueba);
  document.getElementById("btn-cancelar-excel").addEventListener("click", () => {
    excelTemporal = [];
    document.getElementById("excel-preview-card").classList.add("hidden");
  });
  document.getElementById("btn-confirmar-excel").addEventListener("click", confirmarImportacionExcel);

  // WhatsApp y utilidades
  document.getElementById("btn-guardar-wa").addEventListener("click", () => {
    configWA.numero = document.getElementById("wa-numero").value.replace(/\D/g, "");
    guardarStorage();
    mostrarToast("Número guardado");
  });
  document.getElementById("btn-wa-informe").addEventListener("click", enviarInformeWhatsApp);
  document.getElementById("btn-wa-alertas").addEventListener("click", enviarAlertasWhatsApp);
  document.getElementById("btn-demo").addEventListener("click", cargarDatosEjemplo);
  document.getElementById("btn-csv").addEventListener("click", exportarCSV);
  document.getElementById("btn-borrar-todo").addEventListener("click", () => {
    if (confirm("¿Seguro que quieres borrar todos los movimientos y presupuestos?")) {
      movimientos = [];
      presupuestos = { global: 0, umbral: 75, partidas: {} };
      guardarStorage();
      renderInputsPresupuesto();
      actualizarTodo();
      mostrarToast("Datos eliminados");
    }
  });
}

// --- MOTOR MEJORADO DE IMPORTACIÓN DE EXCEL ---
function parseFechaExcel(val) {
  const hoy = new Date().toISOString().slice(0, 10);
  if (!val) return hoy;
  if (typeof val === "number" && val > 20000) {
    return new Date(Math.round((val - 25569) * 86400 * 1000)).toISOString().slice(0, 10);
  }
  const str = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
  const m = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
  if (m) return `${m[3].length === 2 ? "20" + m[3] : m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return hoy;
}

function parseMontoExcel(val) {
  if (typeof val === "number") return isNaN(val) ? 0 : val;
  if (!val) return 0;
  let str = String(val).trim();
  const esNegativo = str.startsWith("-") || (str.startsWith("(") && str.endsWith(")"));
  let s = str.replace(/[^\d.,]/g, "");
  if (!s) return 0;

  if (s.includes(".") && s.includes(",")) {
    // El último separador es decimal
    if (s.lastIndexOf(",") > s.lastIndexOf(".")) s = s.replace(/\./g, "").replace(",", ".");
    else s = s.replace(/,/g, "");
  } else if (s.includes(".")) {
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  } else if (s.includes(",")) {
    if (/^\d{1,3}(,\d{3})+$/.test(s)) s = s.replace(/,/g, "");
    else s = s.replace(",", ".");
  }

  const num = parseFloat(s) || 0;
  return esNegativo ? -Math.abs(num) : num;
}

function detectarFilaEncabezados(matriz) {
  const palabrasClave = ["fecha", "date", "descripcion", "detalle", "glosa", "concepto", "comercio", "movimiento", "monto", "importe", "valor", "cargo", "abono", "egreso", "ingreso", "debito", "credito", "partida", "categoria", "tipo"];
  let mejorIdx = 0;
  let mejorPuntaje = -1;

  const limite = Math.min(matriz.length, 25);
  for (let i = 0; i < limite; i++) {
    const fila = matriz[i] || [];
    let puntaje = 0;
    fila.forEach((celda) => {
      const c = normalizarTexto(celda);
      if (c && palabrasClave.some((p) => c.includes(p))) puntaje++;
    });
    if (puntaje > mejorPuntaje) {
      mejorPuntaje = puntaje;
      mejorIdx = i;
    }
  }
  return mejorPuntaje >= 2 ? mejorIdx : 0;
}

function procesarArchivoExcel(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: "array" });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const matriz = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
      if (!matriz.length) return mostrarToast("El archivo Excel está vacío");

      const headerIdx = detectarFilaEncabezados(matriz);
      const headers = (matriz[headerIdx] || []).map((h) => normalizarTexto(h));

      const buscarIdx = (pals, excluir = []) =>
        headers.findIndex((h) =>
          h &&
          pals.some((p) => h.includes(p)) &&
          !excluir.some((ex) => h.includes(ex))
        );

      const idxFecha = buscarIdx(["fecha", "date", "dia"]);
      const idxDesc = buscarIdx(["descripcion", "detalle", "concepto", "comercio", "glosa", "movimiento", "operacion", "establecimiento", "nombre"]);
      const idxPartida = buscarIdx(["partida", "categoria", "rubro", "clasificacion", "item", "grupo"]);
      const idxTipo = buscarIdx(["tipo", "naturaleza"]);
      const idxCargo = buscarIdx(["cargo", "egreso", "gasto", "debito", "retiro", "salida", "giro"]);
      const idxAbono = buscarIdx(["abono", "ingreso", "credito", "deposito", "entrada"]);
      const idxMonto = buscarIdx(["monto", "importe", "valor", "total", "precio"], ["saldo"]);

      excelTemporal = [];

      for (let i = headerIdx + 1; i < matriz.length; i++) {
        const row = matriz[i];
        if (!row || row.every((c) => String(c).trim() === "")) continue;

        const desc = String(idxDesc >= 0 ? row[idxDesc] : row[1] || row[0] || "Movimiento Excel").trim();
        if (/^(total|subtotal|saldo\s*(final|inicial|anterior)|resumen)/i.test(desc)) continue;

        let monto = 0;
        let tipoDet = null;

        const valCargo = idxCargo >= 0 ? parseMontoExcel(row[idxCargo]) : 0;
        const valAbono = idxAbono >= 0 ? parseMontoExcel(row[idxAbono]) : 0;

        if (valCargo !== 0) {
          monto = Math.abs(valCargo);
          tipoDet = "gasto";
        } else if (valAbono !== 0) {
          monto = Math.abs(valAbono);
          tipoDet = "ingreso";
        } else if (idxMonto >= 0) {
          const raw = parseMontoExcel(row[idxMonto]);
          if (raw < 0) tipoDet = "gasto";
          monto = Math.abs(raw);
        }

        if (idxTipo >= 0 && row[idxTipo]) {
          const t = normalizarTexto(row[idxTipo]);
          if (t.includes("ingr") || t.includes("abon") || t.includes("cred") || t.includes("entr")) tipoDet = "ingreso";
          if (t.includes("gast") || t.includes("egre") || t.includes("carg") || t.includes("deb") || t.includes("salid")) tipoDet = "gasto";
        }

        if (monto <= 0) continue;

        const fecha = parseFechaExcel(idxFecha >= 0 ? row[idxFecha] : null);
        const rawPartida = idxPartida >= 0 ? String(row[idxPartida] || "").trim() : "";

        let tipoFinal = tipoDet;
        let partidaFinal = "";
        let esNuevaPartida = false;

        if (rawPartida) {
          const encontrada = buscarPartidaExistente(rawPartida, tipoDet);
          if (encontrada) {
            partidaFinal = encontrada.partida;
            tipoFinal = tipoDet || encontrada.tipo;
          } else {
            partidaFinal = capitalizarNombre(rawPartida);
            tipoFinal = tipoDet || clasificarTexto(desc).tipo;
            esNuevaPartida = true;
          }
        } else {
          const clasif = clasificarTexto(desc, tipoDet);
          tipoFinal = clasif.tipo;
          partidaFinal = clasif.partida;
        }

        excelTemporal.push({
          incluir: true,
          fecha,
          tipo: tipoFinal,
          desc,
          monto,
          partida: partidaFinal,
          esNuevaPartida
        });
      }

      if (!excelTemporal.length) return mostrarToast("No se encontraron movimientos con montos válidos");
      renderPreviewExcel(file.name);
    } catch (err) {
      console.error(err);
      mostrarToast("Error al leer el archivo Excel");
    }
  };
  reader.readAsArrayBuffer(file);
}

function renderPreviewExcel(nombre) {
  const totalIng = excelTemporal.filter((x) => x.tipo === "ingreso").reduce((s, x) => s + x.monto, 0);
  const totalGas = excelTemporal.filter((x) => x.tipo === "gasto").reduce((s, x) => s + x.monto, 0);
  const nuevasUnicas = [...new Set(excelTemporal.filter((x) => x.esNuevaPartida).map((x) => x.partida))];

  document.getElementById("excel-resumen").textContent =
    `Archivo "${nombre}": ${excelTemporal.length} movimientos listos para importar.`;

  document.getElementById("excel-stats").innerHTML = `
    <div class="excel-stat"><span>Ingresos detectados</span><strong style="color:#10b981;">${formatoMoneda(totalIng)}</strong></div>
    <div class="excel-stat"><span>Egresos detectados</span><strong style="color:#ef4444;">${formatoMoneda(totalGas)}</strong></div>
    <div class="excel-stat"><span>Movimientos</span><strong>${excelTemporal.length}</strong></div>
    <div class="excel-stat"><span>Partidas nuevas</span><strong style="color:#2563eb;">${nuevasUnicas.length}</strong></div>
  `;

  document.getElementById("tabla-excel-preview").innerHTML = excelTemporal.map((item, i) => {
    const listaBase = item.tipo === "ingreso" ? [...partidasIngreso] : [...partidasGasto];
    if (item.esNuevaPartida && !listaBase.includes(item.partida)) listaBase.unshift(item.partida);
    const opts = listaBase.map((p) => `<option value="${p}" ${p === item.partida ? "selected" : ""}>${p}</option>`).join("");

    return `
      <tr>
        <td><input type="checkbox" class="chk-excel-fila" ${item.incluir ? "checked" : ""} onchange="excelTemporal[${i}].incluir = this.checked"></td>
        <td>${item.fecha}</td>
        <td>
          <select onchange="cambiarTipoExcel(${i}, this.value)" style="min-height:34px;padding:4px 6px;font-size:0.82rem;">
            <option value="gasto" ${item.tipo === "gasto" ? "selected" : ""}>Egreso</option>
            <option value="ingreso" ${item.tipo === "ingreso" ? "selected" : ""}>Ingreso</option>
          </select>
        </td>
        <td>${item.desc}</td>
        <td><strong>${formatoMoneda(item.monto)}</strong></td>
        <td>
          <select onchange="excelTemporal[${i}].partida = this.value" style="min-height:34px;padding:4px 6px;font-size:0.82rem;">${opts}</select>
          ${item.esNuevaPartida ? `<span class="badge badge-nueva">🆕 Nueva</span>` : ""}
        </td>
      </tr>
    `;
  }).join("");

  document.getElementById("chk-excel-todos").checked = true;
  document.getElementById("excel-preview-card").classList.remove("hidden");
}

window.cambiarTipoExcel = (idx, nuevoTipo) => {
  excelTemporal[idx].tipo = nuevoTipo;
  const clasif = clasificarTexto(excelTemporal[idx].desc, nuevoTipo);
  excelTemporal[idx].partida = clasif.partida;
  excelTemporal[idx].esNuevaPartida = false;
  renderPreviewExcel("Archivo cargado");
};

function confirmarImportacionExcel() {
  const sel = excelTemporal.filter((x) => x.incluir);
  if (!sel.length) return mostrarToast("Selecciona al menos un movimiento");

  const partidasAfectadas = new Set();
  let creadas = 0;

  sel.forEach((item, i) => {
    const { partida, fueCreada } = asegurarPartida(item.partida, item.tipo);
    if (fueCreada) creadas++;
    if (item.tipo === "gasto") partidasAfectadas.add(partida);

    movimientos.push({
      id: Date.now() + i,
      tipo: item.tipo,
      partida,
      fecha: item.fecha,
      monto: item.monto,
      desc: item.desc
    });
  });

  guardarStorage();
  excelTemporal = [];
  document.getElementById("excel-preview-card").classList.add("hidden");
  actualizarTodo();

  mostrarToast(`✅ ${sel.length} movimientos importados` + (creadas ? ` (+${creadas} partida nueva)` : ""));
  dispararAlertasPostRegistro([...partidasAfectadas]);
}

function descargarExcelPrueba() {
  const mes = document.getElementById("filtro-mes").value;
  const datos = [
    ["Fecha", "Descripción", "Cargo", "Abono", "Partida"],
    [`${mes}-01`, "Sueldo mensual empresa", "", 1500000, "Salario"],
    [`${mes}-02`, "Reembolso consulta médica", "", 35000, "Reembolsos"],
    [`${mes}-03`, "Supermercado Jumbo", 145000, "", ""],
    [`${mes}-05`, "Pago Tarjeta de Crédito CMR", 180000, "", ""],
    [`${mes}-06`, "Pago Tarjeta Itaú", 120000, "", ""],
    [`${mes}-07`, "Estado de cuenta Santander TC", 95000, "", ""],
    [`${mes}-08`, "Cuota Crédito Consumo", 210000, "", ""],
    [`${mes}-10`, "Seguro Automotriz Consorcio", 52000, "", ""],
    [`${mes}-12`, "Alimento perro veterinaria", 38000, "", "Mascotas"]
  ];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(datos), "Cartola");
  XLSX.writeFile(wb, `ejemplo_cartola_${mes}.xlsx`);
}

// --- RENDERIZADO Y ALMACENAMIENTO ---
function guardarStorage() {
  localStorage.setItem("fin_partidas_gasto", JSON.stringify(partidasGasto));
  localStorage.setItem("fin_partidas_ingreso", JSON.stringify(partidasIngreso));
  localStorage.setItem("fin_movimientos", JSON.stringify(movimientos));
  localStorage.setItem("fin_presupuestos", JSON.stringify(presupuestos));
  localStorage.setItem("fin_reglas", JSON.stringify(reglasUsuario));
  localStorage.setItem("fin_wa", JSON.stringify(configWA));
  localStorage.setItem("fin_alertas_cfg", JSON.stringify(configAlertas));
  localStorage.setItem("fin_seguridad", JSON.stringify(seguridad));
}

function actualizarSelectPartidas() {
  const lista = document.getElementById("mov-tipo").value === "gasto" ? partidasGasto : partidasIngreso;
  document.getElementById("mov-partida").innerHTML =
    lista.map((p) => `<option value="${p}">${p}</option>`).join("") +
    `<option value="__NUEVA__">➕ Crear nueva partida...</option>`;
}

function renderInputsPresupuesto() {
  document.getElementById("pres-global").value = presupuestos.global || "";
  document.getElementById("pres-umbral").value = presupuestos.umbral || 75;
  document.getElementById("lista-inputs-presupuesto").innerHTML = partidasGasto.map((p, idx) => `
    <div class="form-field">
      <label for="pres-gasto-${idx}">${p} ($)</label>
      <input type="number" id="pres-gasto-${idx}" min="0" value="${presupuestos.partidas[p] || ""}" placeholder="Sin límite">
    </div>
  `).join("");
}

function renderGestorPartidas() {
  const renderLista = (lista, tipo) =>
    lista.map((p, i) => `
      <span class="regla-chip">
        ${p}
        ${p !== "Otros Gastos" && p !== "Otros Ingresos" ? `<button onclick="eliminarPartida('${tipo}', ${i})" title="Quitar partida">✕</button>` : ""}
      </span>
    `).join("");

  document.getElementById("lista-partidas-gasto").innerHTML = renderLista(partidasGasto, "gasto");
  document.getElementById("lista-partidas-ingreso").innerHTML = renderLista(partidasIngreso, "ingreso");
}

window.eliminarPartida = (tipo, idx) => {
  const lista = tipo === "gasto" ? partidasGasto : partidasIngreso;
  const nombre = lista[idx];
  if (!confirm(`¿Quitar la partida "${nombre}" del catálogo? (Los movimientos ya guardados no se borrarán)`)) return;
  lista.splice(idx, 1);
  guardarStorage();
  refrescarCatalogosPartidas();
  actualizarTodo();
  mostrarToast(`Partida "${nombre}" quitada`);
};

function renderReglasUsuario() {
  const entries = Object.entries(reglasUsuario);
  document.getElementById("lista-reglas").innerHTML = entries.length
    ? entries.map(([pal, part], idx) => `
        <span class="regla-chip">
          <strong>"${pal}"</strong> → ${part}
          <button onclick="eliminarReglaPorIndice(${idx})">✕</button>
        </span>
      `).join("")
    : `<p class="helper-text">Ya incluye reconocimiento automático para bancos, tarjetas, créditos, seguros y +120 comercios.</p>`;
}

window.eliminarReglaPorIndice = (idx) => {
  const key = Object.keys(reglasUsuario)[idx];
  if (key !== undefined) {
    delete reglasUsuario[key];
    guardarStorage();
    renderReglasUsuario();
  }
};

function obtenerMovimientosFiltrados() {
  const tipo = document.getElementById("filtro-tipo").value;
  const mes = document.getElementById("filtro-mes").value;
  const anio = document.getElementById("filtro-anio").value;
  document.getElementById("periodo-label").textContent = tipo === "mes" ? `Mes: ${mes}` : `Año: ${anio}`;
  return movimientos.filter((m) => (tipo === "mes" ? m.fecha.startsWith(mes) : m.fecha.startsWith(anio)));
}

function obtenerMultiplicadorPeriodo() {
  return document.getElementById("filtro-tipo").value === "anio" ? 12 : 1;
}

function actualizarTodo() {
  const filtrados = obtenerMovimientosFiltrados();
  const mult = obtenerMultiplicadorPeriodo();
  const ing = filtrados.filter((m) => m.tipo === "ingreso").reduce((s, m) => s + m.monto, 0);
  const gas = filtrados.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);

  document.getElementById("kpi-ingresos").textContent = formatoMoneda(ing);
  document.getElementById("kpi-gastos").textContent = formatoMoneda(gas);
  document.getElementById("kpi-balance").textContent = formatoMoneda(ing - gas);

  const limGlobal = (presupuestos.global || 0) * mult;
  if (limGlobal > 0) {
    document.getElementById("kpi-presupuesto").textContent = `${Math.round((gas / limGlobal) * 100)}%`;
    document.getElementById("kpi-presupuesto-detalle").textContent = `de ${formatoMoneda(limGlobal)}`;
  } else {
    document.getElementById("kpi-presupuesto").textContent = "N/A";
    document.getElementById("kpi-presupuesto-detalle").textContent = "Sin límite";
  }

  renderAlertas(filtrados, gas, mult);
  renderTablaMovimientos(filtrados);
  renderTablaPartidas(filtrados, ing, gas);
  renderBarrasPresupuesto(filtrados, mult);
  renderGraficos(filtrados, ing, gas);
}

function renderAlertas(filtrados, gas, mult) {
  const box = document.getElementById("alertas-container");
  const badge = document.getElementById("badge-alertas");
  const alertas = obtenerAlertasActivas(filtrados, gas, mult);

  badge.textContent = alertas.length;
  badge.classList.toggle("hidden", alertas.length === 0);

  if (!alertas.length) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }

  box.classList.remove("hidden");
  box.innerHTML = alertas.map((a, idx) => `
    <div class="alerta-item alerta-${a.nivel}">
      <div class="alerta-detalle">
        <strong>${a.titulo}</strong>
        <span class="alerta-sub">${a.detalle}</span>
      </div>
      <button class="btn btn-whatsapp btn-sm" onclick="enviarAlertaIndividualWA(${idx})">📲 WhatsApp</button>
    </div>
  `).join("");
}

window.enviarAlertaIndividualWA = (idx) => {
  const f = obtenerMovimientosFiltrados();
  const gas = f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
  const a = obtenerAlertasActivas(f, gas, obtenerMultiplicadorPeriodo())[idx];
  if (a) enviarMensajeDirectoWA(`${a.titulo}\n${a.detalle}`);
};

function renderTablaMovimientos(filtrados) {
  const tbody = document.getElementById("tabla-movimientos");
  if (!filtrados.length) return (tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;">Sin movimientos.</td></tr>`);
  tbody.innerHTML = [...filtrados].sort((a, b) => b.fecha.localeCompare(a.fecha)).map((m) => `
    <tr>
      <td>${m.fecha.slice(5)}</td>
      <td><span class="badge badge-${m.tipo}">${m.tipo === "gasto" ? "Egreso" : "Ingreso"}</span></td>
      <td>${m.partida}</td>
      <td>${m.desc}</td>
      <td><strong>${formatoMoneda(m.monto)}</strong></td>
      <td><button class="btn btn-danger btn-sm" onclick="eliminarMovimiento(${m.id})">✕</button></td>
    </tr>
  `).join("");
}

window.eliminarMovimiento = (id) => {
  movimientos = movimientos.filter((m) => m.id !== id);
  guardarStorage();
  actualizarTodo();
  mostrarToast("Movimiento eliminado");
};

function renderTablaPartidas(filtrados, ing, gas) {
  const tbody = document.getElementById("tabla-partidas");
  const mapa = {};
  filtrados.forEach((m) => {
    const k = `${m.tipo}-${m.partida}`;
    if (!mapa[k]) mapa[k] = { partida: m.partida, tipo: m.tipo, count: 0, total: 0 };
    mapa[k].count++;
    mapa[k].total += m.monto;
  });
  const filas = Object.values(mapa).sort((a, b) => b.total - a.total);
  if (!filas.length) return (tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#64748b;">Sin datos.</td></tr>`);
  tbody.innerHTML = filas.map((f) => {
    const base = f.tipo === "ingreso" ? ing : gas;
    return `<tr><td><strong>${f.partida}</strong></td><td><span class="badge badge-${f.tipo}">${f.tipo === "gasto" ? "Egreso" : "Ingreso"}</span></td><td>${f.count}</td><td>${formatoMoneda(f.total)}</td><td>${base > 0 ? ((f.total / base) * 100).toFixed(0) : 0}%</td></tr>`;
  }).join("");
}

function renderBarrasPresupuesto(filtrados, mult) {
  const container = document.getElementById("barras-presupuesto");
  const umbral = presupuestos.umbral || 75;
  const items = partidasGasto.filter((p) => (presupuestos.partidas[p] || 0) > 0);
  if (!items.length) return (container.innerHTML = `<p class="helper-text">Define límites arriba para ver tus barras de control.</p>`);

  container.innerHTML = items.map((p) => {
    const lim = presupuestos.partidas[p] * mult;
    const g = filtrados.filter((m) => m.tipo === "gasto" && m.partida === p).reduce((s, m) => s + m.monto, 0);
    const pct = Math.round((g / lim) * 100);
    const color = pct >= 100 ? "#ef4444" : pct >= 90 ? "#ea580c" : pct >= umbral ? "#f59e0b" : "#10b981";
    const restante = lim - g;
    const textoRest = restante >= 0 ? `Quedan ${formatoMoneda(restante)}` : `Excedido ${formatoMoneda(Math.abs(restante))}`;
    return `
      <div>
        <div class="bar-item-header">
          <strong>${p}</strong>
          <span>${formatoMoneda(g)} / ${formatoMoneda(lim)} (${pct}% · ${textoRest})</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.min(pct, 100)}%;background:${color};"></div></div>
      </div>
    `;
  }).join("");
}

function renderGraficos(filtrados, ing, gas) {
  const gastosPorPartida = {};
  filtrados.filter((m) => m.tipo === "gasto").forEach((m) => (gastosPorPartida[m.partida] = (gastosPorPartida[m.partida] || 0) + m.monto));

  if (chartPartidas) chartPartidas.destroy();
  chartPartidas = new Chart(document.getElementById("chart-partidas").getContext("2d"), {
    type: "doughnut",
    data: {
      labels: Object.keys(gastosPorPartida),
      datasets: [{
        data: Object.values(gastosPorPartida),
        backgroundColor: ["#2563eb", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899", "#14b8a6", "#ea580c", "#0ea5e9", "#6366f1", "#84cc16", "#64748b"]
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });

  if (chartComparativa) chartComparativa.destroy();
  chartComparativa = new Chart(document.getElementById("chart-comparativa").getContext("2d"), {
    type: "bar",
    data: { labels: ["Ingresos", "Egresos"], datasets: [{ data: [ing, gas], backgroundColor: ["#10b981", "#ef4444"], borderRadius: 8 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });
}

// --- WHATSAPP, DEMO Y CSV ---
window.enviarMensajeDirectoWA = (mensaje) => {
  const num = configWA.numero;
  window.open(num ? `https://wa.me/${num}?text=${encodeURIComponent(mensaje)}` : `https://wa.me/?text=${encodeURIComponent(mensaje)}`, "_blank");
};

function enviarInformeWhatsApp() {
  const f = obtenerMovimientosFiltrados();
  const ing = f.filter((m) => m.tipo === "ingreso").reduce((s, m) => s + m.monto, 0);
  const gas = f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
  let msg = `📊 *INFORME FINANCIERO* (${document.getElementById("periodo-label").textContent})\n✅ Ingresos: ${formatoMoneda(ing)}\n❌ Egresos: ${formatoMoneda(gas)}\n💰 Balance: ${formatoMoneda(ing - gas)}\n\n*Detalle por Partida:*\n`;
  const mapa = {};
  f.filter((m) => m.tipo === "gasto").forEach((m) => (mapa[m.partida] = (mapa[m.partida] || 0) + m.monto));
  Object.entries(mapa).forEach(([k, v]) => (msg += `• ${k}: ${formatoMoneda(v)}\n`));
  enviarMensajeDirectoWA(msg);
}

function enviarAlertasWhatsApp() {
  const f = obtenerMovimientosFiltrados();
  const gas = f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
  const alertas = obtenerAlertasActivas(f, gas, obtenerMultiplicadorPeriodo());
  if (!alertas.length) return mostrarToast("No tienes alertas activas");
  enviarMensajeDirectoWA("🚨 *ALERTAS DE PRESUPUESTO*\n\n" + alertas.map((a) => `${a.titulo}\n${a.detalle}`).join("\n\n"));
}

function cargarDatosEjemplo() {
  const mes = document.getElementById("filtro-mes").value;
  movimientos = [
    { id: 1, tipo: "ingreso", partida: "Salario", fecha: `${mes}-01`, monto: 1650000, desc: "Sueldo mensual" },
    { id: 2, tipo: "gasto", partida: "Vivienda", fecha: `${mes}-02`, monto: 450000, desc: "Arriendo" },
    { id: 3, tipo: "gasto", partida: "Créditos", fecha: `${mes}-04`, monto: 210000, desc: "Cuota crédito consumo" },
    { id: 4, tipo: "gasto", partida: "Tarjeta de Crédito CMR", fecha: `${mes}-05`, monto: 175000, desc: "Estado de cuenta CMR" },
    { id: 5, tipo: "gasto", partida: "Tarjeta de Crédito Itaú", fecha: `${mes}-06`, monto: 115000, desc: "Pago TC Itaú" },
    { id: 6, tipo: "gasto", partida: "Tarjeta de Crédito Santander", fecha: `${mes}-08`, monto: 130000, desc: "Pago TC Santander" },
    { id: 7, tipo: "gasto", partida: "Seguros", fecha: `${mes}-10`, monto: 55000, desc: "Seguro auto y vida" },
    { id: 8, tipo: "gasto", partida: "Alimentación", fecha: `${mes}-12`, monto: 195000, desc: "Supermercado Jumbo" }
  ];
  presupuestos = {
    global: 1400000,
    umbral: 75,
    partidas: {
      "Vivienda": 450000,
      "Créditos": 220000,
      "Tarjeta de Crédito CMR": 180000,
      "Tarjeta de Crédito Itaú": 150000,
      "Tarjeta de Crédito Santander": 120000,
      "Seguros": 60000,
      "Alimentación": 200000
    }
  };
  guardarStorage();
  renderInputsPresupuesto();
  actualizarTodo();
  mostrarToast("Datos de ejemplo cargados");
  dispararAlertasPostRegistro(Object.keys(presupuestos.partidas));
}

function exportarCSV() {
  const f = obtenerMovimientosFiltrados();
  if (!f.length) return mostrarToast("No hay datos");
  let csv = "Fecha,Tipo,Partida,Descripcion,Monto\n";
  f.forEach((m) => (csv += `${m.fecha},${m.tipo},"${m.partida}","${m.desc}",${m.monto}\n`));
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  a.download = "informe_finanzas.csv";
  a.click();
}

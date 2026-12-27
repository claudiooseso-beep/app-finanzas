// --- PARTIDAS POR DEFECTO ---
const DEFAULT_PARTIDAS_GASTO = [
  "Crédito Hipotecario",
  "Vivienda",
  "Tarjeta de Crédito Santander",
  "Tarjeta de Crédito Itaú",
  "Tarjeta de Crédito CMR",
  "Otras Tarjetas de Crédito",
  "Créditos",
  "Seguros",
  "Teléfono e Internet",
  "Servicios Básicos",
  "Alimentación",
  "Transporte",
  "Salud",
  "Educación",
  "Entretenimiento",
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

// Diccionario reforzado (se evalúa por coincidencia más específica, sin importar el orden)
const DICCIONARIO_BASE = {
  "Tarjeta de Crédito Santander": [
    "tarjeta de credito santander", "tarjeta credito santander", "pago tc santander",
    "tc santander", "t c santander", "tcsantander", "tarjeta santander", "tarj santander",
    "visa santander", "mastercard santander", "worldmember", "santander latam",
    "latam pass", "pago santander", "estado cuenta santander", "cuota santander",
    "banco santander", "santander tc", "santander"
  ],
  "Tarjeta de Crédito Itaú": [
    "tarjeta de credito itau", "tarjeta credito itau", "pago tc itau",
    "tc itau", "t c itau", "tcitau", "tarjeta itau", "tarj itau",
    "visa itau", "mastercard itau", "pago itau", "pac itau",
    "banco itau", "itau tc", "cuota itau", "itau"
  ],
  "Tarjeta de Crédito CMR": [
    "tarjeta de credito cmr", "tarjeta credito cmr", "pago tc cmr",
    "tc cmr", "t c cmr", "tccmr", "tarjeta cmr", "tarj cmr",
    "cmr falabella", "banco falabella", "pago cmr", "cuota cmr",
    "puntos cmr", "cmr"
  ],
  "Otras Tarjetas de Crédito": [
    "tarjeta de credito", "tarjeta credito", "pago tarjeta", "estado de cuenta tc",
    "tc bci", "tc chile", "tc banco chile", "tc scotiabank", "tc bice", "tc estado",
    "tarjeta bci", "tarjeta chile", "tarjeta scotiabank", "tarjeta ripley", "tarjeta lider",
    "mastercard", "american express", "amex", "visa"
  ],
  "Crédito Hipotecario": [
    "credito hipotecario", "cuota hipotecario", "dividendo hipotecario",
    "hipotecario", "hipoteca", "dividendo"
  ],
  "Créditos": [
    "credito de consumo", "credito consumo", "credito automotriz", "cuota credito",
    "prestamo", "financiamiento", "cae", "cuota banco", "tanner", "forum",
    "coopeuch", "caja los andes", "la araucana", "credito"
  ],
  "Seguros": [
    "seguro automotriz", "seguro auto", "seguro vida", "seguro hogar",
    "seguro salud", "seguro complementario", "seguro cesantia", "seguro",
    "poliza", "soap", "metlife", "consorcio", "bci seguros", "mapfre",
    "hdi", "chilena consolidada", "bice vida", "zurich", "sura", "liberty"
  ],
  "Teléfono e Internet": [
    "telefono", "telefonia", "celular", "plan celular", "plan movil",
    "internet", "wifi", "fibra optica", "entel", "movistar", "wom",
    "claro", "vtr", "mundo pacifico", "mundo", "gtd", "telsur"
  ],
  "Servicios Básicos": [
    "luz", "electricidad", "enel", "cge", "chilquinta", "saesa",
    "agua", "essbio", "aguas andinas", "esval", "gas", "lipigas",
    "abastible", "gasco", "metrogas"
  ],
  "Vivienda": [
    "arriendo", "alquiler", "gastos comunes", "condominio", "contribuciones",
    "ferreteria", "sodimac", "easy", "hogar", "vivienda"
  ],
  "Alimentación": [
    "supermercado", "lider", "jumbo", "unimarc", "santa isabel", "acuenta",
    "tottus", "mayorista", "panaderia", "almuerzo", "cena", "desayuno",
    "restaurant", "restaurante", "cafeteria", "comida", "pedidosya",
    "ubereats", "rappi", "verduleria", "carniceria", "sushi", "pizza",
    "hamburguesa", "mercado", "feria", "cafe"
  ],
  "Transporte": [
    "uber", "didi", "cabify", "taxi", "metro", "bip", "micro", "bus",
    "pasaje", "bencina", "combustible", "copec", "shell", "petrobras",
    "aramco", "estacionamiento", "peaje", "tag", "mecanico", "permiso circulacion"
  ],
  "Salud": [
    "farmacia", "cruz verde", "salcobrand", "ahumada", "simi", "remedio",
    "medicamento", "doctor", "medico", "consulta", "clinica", "hospital",
    "dentista", "examen", "isapre", "fonasa", "optica", "bono medico"
  ],
  "Educación": [
    "estudios", "estudio", "universidad", "colegio", "jardin", "instituto",
    "arancel", "matricula", "mensualidad", "curso", "diplomado", "libro",
    "cuaderno", "libreria", "udemy", "clases", "preuniversitario"
  ],
  "Entretenimiento": [
    "cine", "netflix", "spotify", "disney", "hbo", "max", "prime", "youtube",
    "bar", "pub", "salida", "fiesta", "concierto", "juego", "steam",
    "playstation", "xbox", "vacaciones", "viaje", "hotel"
  ],
  "Compras y Ropa": [
    "ropa", "zapatillas", "zapatos", "falabella", "paris", "ripley", "h&m",
    "zara", "mercadolibre", "amazon", "aliexpress", "shein", "mall", "tienda", "regalo"
  ],
  "Salario": ["sueldo", "salario", "nomina", "remuneracion", "quincena", "aguinaldo", "liquidacion"],
  "Freelance": ["freelance", "honorarios", "boleta", "proyecto", "asesoria", "servicio prestado"],
  "Inversiones": ["dividendo ganado", "interes", "deposito a plazo", "acciones", "cripto", "rentabilidad", "fintual", "racional"],
  "Ventas": ["venta", "vendi", "cliente", "cobro"],
  "Reembolsos": ["reembolso", "devolucion", "bonificacion"]
};

const PALABRAS_INGRESO = [
  "sueldo", "salario", "me pagaron", "pago recibido", "abono", "ingreso",
  "freelance", "vendi", "venta", "bono", "reembolso", "devolucion",
  "transferencia recibida", "honorarios", "deposito", "remuneracion"
];

// --- NORMALIZACIÓN ROBUSTA ---
function normalizarTexto(txt) {
  return String(txt || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizarClave(txt) {
  return normalizarTexto(txt)
    .split(" ")
    .map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w))
    .join(" ");
}

const fusionarPartidas = (guardadas, defaults) => {
  const res = Array.isArray(guardadas) ? [...guardadas] : [];
  defaults.forEach((d) => {
    if (!res.some((x) => normalizarClave(x) === normalizarClave(d))) {
      const idxOtros = res.indexOf("Otros Gastos");
      if (idxOtros >= 0 && d !== "Otros Gastos" && d !== "Otros Ingresos") {
        res.splice(idxOtros, 0, d);
      } else {
        res.push(d);
      }
    }
  });
  return res;
};

// --- ESTADO PERSISTENTE ---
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

// --- GESTIÓN INTELIGENTE DE PARTIDAS ---
function buscarPartidaExistente(nombreRaw, tipoPreferido = null) {
  const clave = normalizarClave(nombreRaw);
  const norm = normalizarTexto(nombreRaw);
  if (!clave) return null;

  const buscarEnLista = (lista, tipo) => {
    const exacta = lista.find((p) => normalizarClave(p) === clave);
    if (exacta) return { partida: exacta, tipo };

    for (const p of lista) {
      const kws = DICCIONARIO_BASE[p] || [];
      if (kws.some((kw) => normalizarTexto(kw) === norm || normalizarClave(kw) === clave)) {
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
      const idxOtros = partidasGasto.indexOf("Otros Gastos");
      if (idxOtros >= 0) partidasGasto.splice(idxOtros, 0, nombreFinal);
      else partidasGasto.push(nombreFinal);
    }
    fueCreada = true;
  }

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

// --- MOTOR DE CLASIFICACIÓN POR ESPECIFICIDAD (SIN BUGS DE ORDEN) ---
function coincideKeyword(textoNorm, textoCompact, kw) {
  const kwNorm = normalizarTexto(kw);
  if (!kwNorm) return false;

  // Para palabras muy cortas (2-3 letras como "tc", "cmr", "gas", "wom", "vtr", "tag", "cae") exigir límite de palabra
  if (kwNorm.length <= 3) {
    const regex = new RegExp(`(^|\\s)${kwNorm}(\\s|$)`);
    return regex.test(textoNorm);
  }

  // Coincidencia normal o compacta (para "tcsantander" vs "tc santander")
  const kwCompact = kwNorm.replace(/\s+/g, "");
  return textoNorm.includes(kwNorm) || (kwCompact.length >= 6 && textoCompact.includes(kwCompact));
}

function clasificarTexto(texto, tipoForzado = null) {
  const norm = normalizarTexto(texto);
  const compact = norm.replace(/\s+/g, "");
  let tipo = tipoForzado;

  if (!tipo) {
    const esIngreso = PALABRAS_INGRESO.some((p) => coincideKeyword(norm, compact, p));
    tipo = esIngreso ? "ingreso" : "gasto";
  }

  // 1. Reglas personalizadas del usuario (gana la palabra clave más larga)
  let mejorRegla = null;
  for (const [palabra, partida] of Object.entries(reglasUsuario)) {
    if (coincideKeyword(norm, compact, palabra)) {
      const score = normalizarTexto(palabra).length;
      if (!mejorRegla || score > mejorRegla.score) {
        const esIng = partidasIngreso.includes(partida);
        mejorRegla = { tipo: tipoForzado || (esIng ? "ingreso" : "gasto"), partida, score };
      }
    }
  }
  if (mejorRegla) return { tipo: mejorRegla.tipo, partida: mejorRegla.partida };

  // 2. Coincidencia más específica entre nombres de partidas y DICCIONARIO_BASE
  const todas = tipo === "ingreso" ? partidasIngreso : partidasGasto;
  let mejorMatch = null;

  for (const partida of todas) {
    if (partida === "Otros Gastos" || partida === "Otros Ingresos") continue;

    // A) Nombre de la propia partida (incluye partidas nuevas creadas por el usuario)
    const pNorm = normalizarTexto(partida);
    const pSing = pNorm.length > 4 && pNorm.endsWith("s") ? pNorm.slice(0, -1) : pNorm;
    if (coincideKeyword(norm, compact, pNorm) || coincideKeyword(norm, compact, pSing)) {
      const score = pNorm.length + 10;
      if (!mejorMatch || score > mejorMatch.score) {
        mejorMatch = { partida, score };
      }
    }

    // B) Palabras clave del diccionario
    const keywords = DICCIONARIO_BASE[partida] || [];
    for (const kw of keywords) {
      if (coincideKeyword(norm, compact, kw)) {
        const score = normalizarTexto(kw).length;
        if (!mejorMatch || score > mejorMatch.score) {
          mejorMatch = { partida, score };
        }
      }
    }
  }

  if (mejorMatch) return { tipo, partida: mejorMatch.partida };

  // 3. Respaldo genérico para "tc" sola si no se nombró banco
  if (tipo === "gasto" && coincideKeyword(norm, compact, "tc")) {
    return { tipo: "gasto", partida: "Otras Tarjetas de Crédito" };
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

  const matchTag = frase.match(/#([a-zA-ZáéíóúñÁÉÍÓÚÑ0-9_]+)/);
  let fraseSinTag = frase;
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
      partida = capitalizarNombre(nombreTag);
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

// --- ALERTAS, SONIDO Y NOTIFICACIONES ---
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
    try { new Notification(titulo, { body: cuerpo }); } catch (e) {}
  }
}

function actualizarEstadoNotif() {
  const el = document.getElementById("estado-notif-texto");
  if (!("Notification" in window)) {
    el.textContent = "Este navegador no soporta notificaciones nativas (igualmente verás alertas dentro de la app y por WhatsApp).";
    return;
  }
  if (Notification.permission === "granted") el.textContent = "✅ Notificaciones activadas en este dispositivo.";
  else if (Notification.permission === "denied") el.textContent = "⚠️ Notificaciones bloqueadas en la configuración del navegador.";
  else el.textContent = "Activa las notificaciones para recibir avisos cuando te acerques a tu presupuesto.";
}

function obtenerAlertasActivas(filtrados, totalGastos, mult) {
  const alertas = [];
  const umbral = presupuestos.umbral || 75;
  const esVistaMesActual =
    document.getElementById("filtro-tipo").value === "mes" &&
    document.getElementById("filtro-mes").value === new Date().toISOString().slice(0, 7);

  const limG = (presupuestos.global || 0) * mult;
  if (limG > 0) {
    const pct = Math.round((totalGastos / limG) * 100);
    const diff = limG - totalGastos;
    if (pct >= 100) {
      alertas.push({ partida: "GLOBAL", nivel: "danger", pct, titulo: `🚨 Presupuesto GLOBAL excedido (${pct}%)`, detalle: `Gastaste ${formatoMoneda(totalGastos)} de ${formatoMoneda(limG)} — Te pasaste por ${formatoMoneda(Math.abs(diff))}` });
    } else if (pct >= 90) {
      alertas.push({ partida: "GLOBAL", nivel: "critical", pct, titulo: `🟠 ¡Casi al tope! Presupuesto GLOBAL al ${pct}%`, detalle: `Llevas ${formatoMoneda(totalGastos)} de ${formatoMoneda(limG)} — Solo te quedan ${formatoMoneda(diff)}` });
    } else if (pct >= umbral) {
      alertas.push({ partida: "GLOBAL", nivel: "warning", pct, titulo: `⚠️ Acercándote al límite GLOBAL (${pct}%)`, detalle: `Llevas ${formatoMoneda(totalGastos)} de ${formatoMoneda(limG)} — Te quedan ${formatoMoneda(diff)}` });
    } else if (esVistaMesActual && totalGastos > 0) {
      const hoy = new Date();
      const dia = hoy.getDate();
      const diasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
      if (dia >= 5) {
        const proyectado = (totalGastos / dia) * diasMes;
        if (proyectado > limG) {
          alertas.push({ partida: "PROYECCION", nivel: "info", pct, titulo: `📈 Ritmo de gasto alto este mes`, detalle: `A este ritmo proyectas gastar ${formatoMoneda(proyectado)} (tu meta mensual es ${formatoMoneda(limG)})` });
        }
      }
    }
  }

  partidasGasto.forEach((p) => {
    const lim = (presupuestos.partidas[p] || 0) * mult;
    if (lim > 0) {
      const g = filtrados.filter((m) => m.tipo === "gasto" && m.partida === p).reduce((s, m) => s + m.monto, 0);
      const pct = Math.round((g / lim) * 100);
      const diff = lim - g;
      if (pct >= 100) {
        alertas.push({ partida: p, nivel: "danger", pct, titulo: `🚨 "${p}" excedida (${pct}%)`, detalle: `${formatoMoneda(g)} / ${formatoMoneda(lim)} — Excedido por ${formatoMoneda(Math.abs(diff))}` });
      } else if (pct >= 90) {
        alertas.push({ partida: p, nivel: "critical", pct, titulo: `🟠 "${p}" al tope (${pct}%)`, detalle: `${formatoMoneda(g)} / ${formatoMoneda(lim)} — Solo quedan ${formatoMoneda(diff)}` });
      } else if (pct >= umbral) {
        alertas.push({ partida: p, nivel: "warning", pct, titulo: `⚠️ "${p}" cerca del límite (${pct}%)`, detalle: `${formatoMoneda(g)} / ${formatoMoneda(lim)} — Quedan ${formatoMoneda(diff)}` });
      }
    }
  });

  return alertas;
}

function mostrarModalAlertas(alertasMostrar) {
  if (!alertasMostrar || !alertasMostrar.length) return;
  document.getElementById("alert-modal-body").innerHTML = alertasMostrar.map((a) => `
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
  const relevantes = obtenerAlertasActivas(filtrados, totalGastos, mult).filter(
    (a) => a.partida === "GLOBAL" || partidasAfectadas.includes(a.partida)
  );
  if (relevantes.length > 0) {
    reproducirSonidoAlerta(relevantes.some((a) => a.nivel === "danger" || a.nivel === "critical"));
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

  guardarStorage();
  refrescarCatalogosPartidas();
  renderReglasUsuario();
  actualizarTextoSeguridad();
  actualizarEstadoNotif();
  configurarEventos();
  configurarEventosPatron();
  actualizarTodo();
  iniciarPantallaBloqueo(false);
});

// --- NAVEGACIÓN A PESTAÑA ---
function irAPestana(tabId) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-content").forEach((c) => c.classList.toggle("active", c.id === tabId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.verPartidaEnLista = (partida) => {
  irAPestana("tab-movimientos");
  const sel = document.getElementById("filtro-lista-partida");
  if ([...sel.options].some((o) => o.value === partida)) {
    sel.value = partida;
  }
  document.getElementById("filtro-lista-tipo").value = "todos";
  document.getElementById("filtro-lista-texto").value = "";
  renderTablaMovimientos(obtenerMovimientosFiltrados());
};

// --- MODAL DE EDICIÓN DE MOVIMIENTO ---
function actualizarSelectPartidasModal(tipo, partidaActual = "") {
  const lista = tipo === "gasto" ? [...partidasGasto] : [...partidasIngreso];
  if (partidaActual && !lista.includes(partidaActual)) lista.unshift(partidaActual);
  const sel = document.getElementById("edit-partida");
  sel.innerHTML =
    lista.map((p) => `<option value="${p}">${p}</option>`).join("") +
    `<option value="__NUEVA__">➕ Crear nueva partida...</option>`;
  if (partidaActual) sel.value = partidaActual;
}

window.abrirModalEditar = (id) => {
  const mov = movimientos.find((m) => m.id === id);
  if (!mov) return;
  document.getElementById("edit-id").value = mov.id;
  document.getElementById("edit-desc").value = mov.desc;
  document.getElementById("edit-tipo").value = mov.tipo;
  document.getElementById("edit-fecha").value = mov.fecha;
  document.getElementById("edit-monto").value = mov.monto;
  document.getElementById("edit-aprender-regla").checked = true;
  document.getElementById("edit-nueva-partida-wrap").classList.add("hidden");
  document.getElementById("edit-nueva-partida-input").value = "";
  actualizarSelectPartidasModal(mov.tipo, mov.partida);
  document.getElementById("edit-modal").classList.remove("hidden");
};

function cerrarModalEditar() {
  document.getElementById("edit-modal").classList.add("hidden");
}

// --- EVENTOS GENERALES ---
function configurarEventos() {
  // Modal alertas y campana
  const cerrarModal = () => document.getElementById("alert-modal").classList.add("hidden");
  document.getElementById("btn-alert-modal-close").addEventListener("click", cerrarModal);
  document.getElementById("btn-alert-modal-x").addEventListener("click", cerrarModal);
  document.getElementById("btn-alert-modal-wa").addEventListener("click", () => { cerrarModal(); enviarAlertasWhatsApp(); });

  document.getElementById("btn-campana-alertas").addEventListener("click", () => {
    const f = obtenerMovimientosFiltrados();
    const gas = f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
    const alertas = obtenerAlertasActivas(f, gas, obtenerMultiplicadorPeriodo());
    if (!alertas.length) return mostrarToast("✅ Todo bajo control: no tienes alertas de presupuesto");
    mostrarModalAlertas(alertas);
  });

  // Modal edición
  document.getElementById("btn-edit-modal-x").addEventListener("click", cerrarModalEditar);
  document.getElementById("btn-edit-cancelar").addEventListener("click", cerrarModalEditar);
  document.getElementById("edit-tipo").addEventListener("change", (e) => {
    actualizarSelectPartidasModal(e.target.value);
    document.getElementById("edit-nueva-partida-wrap").classList.add("hidden");
  });
  document.getElementById("edit-partida").addEventListener("change", (e) => {
    const esNueva = e.target.value === "__NUEVA__";
    document.getElementById("edit-nueva-partida-wrap").classList.toggle("hidden", !esNueva);
    document.getElementById("edit-nueva-partida-input").required = esNueva;
  });

  document.getElementById("btn-edit-eliminar").addEventListener("click", () => {
    const id = parseInt(document.getElementById("edit-id").value);
    if (!confirm("¿Seguro que quieres borrar este movimiento?")) return;
    movimientos = movimientos.filter((m) => m.id !== id);
    guardarStorage();
    cerrarModalEditar();
    actualizarTodo();
    mostrarToast("🗑️ Movimiento borrado");
  });

  document.getElementById("form-editar-movimiento").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById("edit-id").value);
    const idx = movimientos.findIndex((m) => m.id === id);
    if (idx < 0) return;

    const tipo = document.getElementById("edit-tipo").value;
    let partida = document.getElementById("edit-partida").value;
    if (partida === "__NUEVA__") {
      const nueva = document.getElementById("edit-nueva-partida-input").value.trim();
      if (!nueva) return mostrarToast("Escribe el nombre de la nueva partida");
      partida = asegurarPartida(nueva, tipo).partida;
    }

    const desc = document.getElementById("edit-desc").value.trim();
    const fecha = document.getElementById("edit-fecha").value;
    const monto = parseFloat(document.getElementById("edit-monto").value);

    movimientos[idx] = { ...movimientos[idx], tipo, partida, desc, fecha, monto };

    if (document.getElementById("edit-aprender-regla").checked && desc.length >= 3) {
      reglasUsuario[desc.toLowerCase()] = partida;
      renderReglasUsuario();
    }

    guardarStorage();
    cerrarModalEditar();
    actualizarTodo();
    mostrarToast(`✅ Actualizado en "${partida}"`);
    if (tipo === "gasto") dispararAlertasPostRegistro([partida]);
  });

  // Filtros de la pestaña Lista y acciones en lote por partida
  document.getElementById("filtro-lista-partida").addEventListener("change", () => renderTablaMovimientos(obtenerMovimientosFiltrados()));
  document.getElementById("filtro-lista-tipo").addEventListener("change", () => renderTablaMovimientos(obtenerMovimientosFiltrados()));
  document.getElementById("filtro-lista-texto").addEventListener("input", () => renderTablaMovimientos(obtenerMovimientosFiltrados()));

  document.getElementById("btn-reasignar-lote").addEventListener("click", () => {
    const origen = document.getElementById("filtro-lista-partida").value;
    const destino = document.getElementById("select-reasignar-destino").value;
    if (origen === "__TODAS__" || !destino || origen === destino) return;

    const filtradosLista = obtenerMovimientosFiltradosLista(obtenerMovimientosFiltrados());
    if (!filtradosLista.length) return;
    if (!confirm(`¿Mover ${filtradosLista.length} movimiento(s) de "${origen}" hacia "${destino}"?`)) return;

    const ids = new Set(filtradosLista.map((m) => m.id));
    movimientos.forEach((m) => {
      if (ids.has(m.id)) m.partida = destino;
    });

    guardarStorage();
    document.getElementById("filtro-lista-partida").value = destino;
    actualizarTodo();
    mostrarToast(`🔄 ${filtradosLista.length} movimientos movidos a "${destino}"`);
    dispararAlertasPostRegistro([destino]);
  });

  document.getElementById("btn-borrar-lote-partida").addEventListener("click", () => {
    const partida = document.getElementById("filtro-lista-partida").value;
    if (partida === "__TODAS__") return;

    const filtradosLista = obtenerMovimientosFiltradosLista(obtenerMovimientosFiltrados());
    if (!filtradosLista.length) return;
    if (!confirm(`¿Seguro que deseas BORRAR los ${filtradosLista.length} movimientos de "${partida}" en este periodo? Esta acción no se puede deshacer.`)) return;

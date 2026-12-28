// --- CATÁLOGO POR DEFECTO ---
const DEFAULT_PARTIDAS_GASTO = [
  "Crédito Hipotecario", "Vivienda", "Tarjeta de Crédito Santander", "Tarjeta de Crédito Itaú",
  "Tarjeta de Crédito CMR", "Otras Tarjetas de Crédito", "Créditos", "Seguros",
  "Teléfono e Internet", "Servicios Básicos", "Alimentación", "Transporte",
  "Salud", "Educación", "Entretenimiento", "Compras y Ropa", "Otros Gastos"
];
const DEFAULT_PARTIDAS_INGRESO = ["Salario", "Freelance", "Inversiones", "Ventas", "Reembolsos", "Otros Ingresos"];

const DEFAULT_TARJETAS = {
  "Tarjeta de Crédito Santander": { diaCorte: 15, desfasePago: 0 },
  "Tarjeta de Crédito Itaú": { diaCorte: 18, desfasePago: 1 },
  "Tarjeta de Crédito CMR": { diaCorte: 20, desfasePago: 1 },
  "Otras Tarjetas de Crédito": { diaCorte: 15, desfasePago: 1 }
};

const DICCIONARIO_BASE = {
  "Tarjeta de Crédito Santander": ["tarjeta de credito santander", "tarjeta credito santander", "pago tc santander", "tc santander", "t c santander", "tcsantander", "tarjeta santander", "tarj santander", "visa santander", "mastercard santander", "worldmember", "santander latam", "latam pass", "pago santander", "estado cuenta santander", "cuota santander", "banco santander", "santander tc", "santander"],
  "Tarjeta de Crédito Itaú": ["tarjeta de credito itau", "tarjeta credito itau", "pago tc itau", "tc itau", "t c itau", "tcitau", "tarjeta itau", "tarj itau", "visa itau", "mastercard itau", "pago itau", "pac itau", "banco itau", "itau tc", "cuota itau", "itau"],
  "Tarjeta de Crédito CMR": ["tarjeta de credito cmr", "tarjeta credito cmr", "pago tc cmr", "tc cmr", "t c cmr", "tccmr", "tarjeta cmr", "tarj cmr", "cmr falabella", "banco falabella", "pago cmr", "cuota cmr", "puntos cmr", "cmr"],
  "Otras Tarjetas de Crédito": ["tarjeta de credito", "tarjeta credito", "pago tarjeta", "estado de cuenta tc", "tc bci", "tc chile", "tc scotiabank", "tc bice", "tarjeta bci", "tarjeta chile", "tarjeta scotiabank", "tarjeta ripley", "tarjeta lider", "mastercard", "american express", "amex", "visa"],
  "Crédito Hipotecario": ["credito hipotecario", "cuota hipotecario", "dividendo hipotecario", "hipotecario", "hipoteca", "dividendo"],
  "Créditos": ["credito de consumo", "credito consumo", "credito automotriz", "cuota credito", "prestamo", "financiamiento", "cae", "cuota banco", "tanner", "forum", "coopeuch", "caja los andes", "la araucana", "credito"],
  "Seguros": ["seguro automotriz", "seguro auto", "seguro vida", "seguro hogar", "seguro salud", "seguro complementario", "seguro cesantia", "seguro", "poliza", "soap", "metlife", "consorcio", "bci seguros", "mapfre", "hdi", "chilena consolidada", "bice vida", "zurich", "sura", "liberty"],
  "Teléfono e Internet": ["telefono", "telefonia", "celular", "plan celular", "plan movil", "internet", "wifi", "fibra optica", "entel", "movistar", "wom", "claro", "vtr", "mundo pacifico", "mundo", "gtd", "telsur"],
  "Servicios Básicos": ["luz", "electricidad", "enel", "cge", "chilquinta", "saesa", "agua", "essbio", "aguas andinas", "esval", "gas", "lipigas", "abastible", "gasco", "metrogas"],
  "Vivienda": ["arriendo", "alquiler", "gastos comunes", "condominio", "contribuciones", "ferreteria", "sodimac", "easy", "hogar", "vivienda"],
  "Alimentación": ["supermercado", "lider", "jumbo", "unimarc", "santa isabel", "acuenta", "tottus", "mayorista", "panaderia", "almuerzo", "cena", "desayuno", "restaurant", "restaurante", "cafeteria", "comida", "pedidosya", "ubereats", "rappi", "verduleria", "carniceria", "sushi", "pizza", "hamburguesa", "mercado", "feria", "cafe"],
  "Transporte": ["uber", "didi", "cabify", "taxi", "metro", "bip", "micro", "bus", "pasaje", "bencina", "combustible", "copec", "shell", "petrobras", "aramco", "estacionamiento", "peaje", "tag", "mecanico", "permiso circulacion"],
  "Salud": ["farmacia", "cruz verde", "salcobrand", "ahumada", "simi", "remedio", "medicamento", "doctor", "medico", "consulta", "clinica", "hospital", "dentista", "examen", "isapre", "fonasa", "optica", "bono medico"],
  "Educación": ["estudios", "estudio", "universidad", "colegio", "jardin", "instituto", "arancel", "matricula", "mensualidad", "curso", "diplomado", "libro", "cuaderno", "libreria", "udemy", "clases", "preuniversitario"],
  "Entretenimiento": ["cine", "netflix", "spotify", "disney", "hbo", "max", "prime", "youtube", "bar", "pub", "salida", "fiesta", "concierto", "juego", "steam", "playstation", "xbox", "vacaciones", "viaje", "hotel"],
  "Compras y Ropa": ["ropa", "zapatillas", "zapatos", "falabella", "paris", "ripley", "h&m", "zara", "mercadolibre", "amazon", "aliexpress", "shein", "mall", "tienda", "regalo"],
  "Salario": ["sueldo", "salario", "nomina", "remuneracion", "quincena", "aguinaldo", "liquidacion"],
  "Freelance": ["freelance", "honorarios", "boleta", "proyecto", "asesoria", "servicio prestado"],
  "Inversiones": ["dividendo ganado", "interes", "deposito a plazo", "acciones", "cripto", "rentabilidad", "fintual", "racional"],
  "Ventas": ["venta", "vendi", "cliente", "cobro"],
  "Reembolsos": ["reembolso", "devolucion", "bonificacion"]
};
const PALABRAS_INGRESO = ["sueldo", "salario", "me pagaron", "pago recibido", "abono", "ingreso", "freelance", "vendi", "venta", "bono", "reembolso", "devolucion", "transferencia recibida", "honorarios", "deposito", "remuneracion"];

// --- UTILIDADES Y FECHAS ---
const normalizarTexto = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const normalizarClave = (t) => normalizarTexto(t).split(" ").map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w)).join(" ");
const capitalizarNombre = (s) => { const c = String(s || "").trim().replace(/\s+/g, " "); return c ? c.charAt(0).toUpperCase() + c.slice(1) : ""; };
const formatoMoneda = (v) => "$" + Math.round(v).toLocaleString("es-CL");
const mesAIdx = (ym) => { const [y, m] = String(ym).split("-").map(Number); return y * 12 + (m - 1); };
const idxAMes = (idx) => `${Math.floor(idx / 12)}-${String((idx % 12) + 1).padStart(2, "0")}`;
const nombreMesCorto = (ym) => { const [y, m] = ym.split("-").map(Number); return `${["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"][m - 1]} ${y}`; };
const bufferToBase64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const base64ToBuffer = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const mostrarToast = (msg) => { const t = document.getElementById("toast"); t.textContent = msg; t.classList.remove("hidden"); setTimeout(() => t.classList.add("hidden"), 3800); };

const fusionarPartidas = (guardadas, defaults) => {
  const res = Array.isArray(guardadas) ? [...guardadas] : [];
  defaults.forEach((d) => {
    if (!res.some((x) => normalizarClave(x) === normalizarClave(d))) {
      const idx = res.indexOf("Otros Gastos");
      if (idx >= 0 && d !== "Otros Gastos" && d !== "Otros Ingresos") res.splice(idx, 0, d);
      else res.push(d);
    }
  });
  return res;
};

// --- ESTADO PERSISTENTE ---
let partidasGasto = fusionarPartidas(JSON.parse(localStorage.getItem("fin_partidas_gasto")), DEFAULT_PARTIDAS_GASTO);
let partidasIngreso = fusionarPartidas(JSON.parse(localStorage.getItem("fin_partidas_ingreso")), DEFAULT_PARTIDAS_INGRESO);
let movimientos = JSON.parse(localStorage.getItem("fin_movimientos")) || [];
let presupuestos = JSON.parse(localStorage.getItem("fin_presupuestos")) || { global: 0, umbral: 75, ingresoBase: 0, partidas: {} };
let reglasUsuario = JSON.parse(localStorage.getItem("fin_reglas")) || {};
let configWA = JSON.parse(localStorage.getItem("fin_wa")) || { numero: "" };
let configAlertas = JSON.parse(localStorage.getItem("fin_alertas_cfg")) || { sonido: true };
let seguridad = JSON.parse(localStorage.getItem("fin_seguridad")) || { activo: false, patron: null, faceIdCred: null };
let configTarjetas = { ...DEFAULT_TARJETAS, ...(JSON.parse(localStorage.getItem("fin_tarjetas")) || {}) };
let compromisos = JSON.parse(localStorage.getItem("fin_compromisos")) || [];
let pagosCompromisos = JSON.parse(localStorage.getItem("fin_pagos_comp")) || {};

let excelTemporal = [];
let chartPartidas = null, chartComparativa = null, chartProyeccion = null;
let modoBloqueo = "unlock", patronTemporalSetup = "", dibujandoPatron = false, puntosSeleccionados = [];

const esPartidaTarjeta = (p) => normalizarTexto(p).includes("tarjeta") || /\btc\b/.test(normalizarTexto(p));
const obtenerPartidasTarjeta = () => partidasGasto.filter(esPartidaTarjeta);

function guardarStorage() {
  localStorage.setItem("fin_partidas_gasto", JSON.stringify(partidasGasto));
  localStorage.setItem("fin_partidas_ingreso", JSON.stringify(partidasIngreso));
  localStorage.setItem("fin_movimientos", JSON.stringify(movimientos));
  localStorage.setItem("fin_presupuestos", JSON.stringify(presupuestos));
  localStorage.setItem("fin_reglas", JSON.stringify(reglasUsuario));
  localStorage.setItem("fin_wa", JSON.stringify(configWA));
  localStorage.setItem("fin_alertas_cfg", JSON.stringify(configAlertas));
  localStorage.setItem("fin_seguridad", JSON.stringify(seguridad));
  localStorage.setItem("fin_tarjetas", JSON.stringify(configTarjetas));
  localStorage.setItem("fin_compromisos", JSON.stringify(compromisos));
  localStorage.setItem("fin_pagos_comp", JSON.stringify(pagosCompromisos));
}

// --- CÁLCULO DE CICLO DE FACTURACIÓN Y PROYECCIÓN (OPCIÓN A) ---
function calcularPrimeraCuotaTC(fechaCompra, tarjeta) {
  if (!fechaCompra) fechaCompra = new Date().toISOString().slice(0, 10);
  const [y, m, d] = fechaCompra.split("-").map(Number);
  const cfg = configTarjetas[tarjeta] || { diaCorte: 15, desfasePago: 1 };
  const idxCompra = y * 12 + (m - 1);
  const saltoCorte = d > Number(cfg.diaCorte);
  const idxCierre = saltoCorte ? idxCompra + 1 : idxCompra;
  const idxPago = idxCierre + (Number(cfg.desfasePago) || 0);
  return { mesCierre: idxAMes(idxCierre), mesPago: idxAMes(idxPago), saltoCorte, cfg };
}

function generarCompromisosMes(ym) {
  const idxM = mesAIdx(ym);
  const lista = [];
  compromisos.forEach((c) => {
    if (c.activo === false) return;
    const key = `${c.id}_${ym}`;
    if (pagosCompromisos[key] === "omitido") return;

    let incluir = false, etiqueta = "", monto = Number(c.monto) || 0, dia = Math.min(Number(c.diaPago) || 1, 28);
    if (c.modalidad === "fijo") {
      if (idxM >= mesAIdx(c.mesInicio || ym)) { incluir = true; etiqueta = "Fijo mensual"; }
    } else if (c.modalidad === "credito") {
      const n = (Number(c.cuotaActual) || 1) + (idxM - mesAIdx(c.mesReferencia || ym));
      if (n >= 1 && n <= Number(c.totalCuotas)) { incluir = true; etiqueta = `Cuota ${n}/${c.totalCuotas}`; }
    } else if (c.modalidad === "cuota_tc") {
      const n = 1 + (idxM - mesAIdx(c.mesPrimeraCuota));
      if (n >= 1 && n <= Number(c.totalCuotas)) {
        incluir = true;
        etiqueta = `Cuota ${n}/${c.totalCuotas}`;
        dia = Math.min(Number(configTarjetas[c.partida]?.diaCorte) || 15, 28);
      }
    }

    if (incluir && monto > 0) {
      lista.push({
        id: `comp_${c.id}_${ym}`,
        compromisoId: c.id,
        modalidad: c.modalidad,
        mesKey: ym,
        esProyectado: true,
        pagado: pagosCompromisos[key] === "pagado",
        tipo: "gasto",
        partida: c.partida,
        fecha: `${ym}-${String(dia).padStart(2, "0")}`,
        monto,
        desc: `${c.desc} (${etiqueta})`
      });
    }
  });
  return lista;
}

function obtenerMovimientosPeriodo() {
  const tipo = document.getElementById("filtro-tipo").value;
  const mes = document.getElementById("filtro-mes").value;
  const anio = document.getElementById("filtro-anio").value;
  document.getElementById("periodo-label").textContent = tipo === "mes" ? `Mes: ${nombreMesCorto(mes)}` : `Año: ${anio}`;

  const reales = movimientos.filter((m) => (tipo === "mes" ? m.fecha.startsWith(mes) : m.fecha.startsWith(anio)));
  let proyectados = [];
  if (tipo === "mes") {
    proyectados = generarCompromisosMes(mes);
  } else {
    for (let m = 1; m <= 12; m++) proyectados.push(...generarCompromisosMes(`${anio}-${String(m).padStart(2, "0")}`));
  }
  return [...reales, ...proyectados];
}

// --- GESTIÓN INTELIGENTE DE PARTIDAS Y CLASIFICACIÓN ---
function buscarPartidaExistente(nombreRaw, tipoPref = null) {
  const clave = normalizarClave(nombreRaw), norm = normalizarTexto(nombreRaw);
  if (!clave) return null;
  const buscar = (lista, tipo) => {
    const ex = lista.find((p) => normalizarClave(p) === clave);
    if (ex) return { partida: ex, tipo };
    for (const p of lista) {
      if ((DICCIONARIO_BASE[p] || []).some((kw) => normalizarTexto(kw) === norm || normalizarClave(kw) === clave)) return { partida: p, tipo };
    }
    return null;
  };
  return tipoPref === "ingreso" ? buscar(partidasIngreso, "ingreso") || buscar(partidasGasto, "gasto") : buscar(partidasGasto, "gasto") || buscar(partidasIngreso, "ingreso");
}

function asegurarPartida(nombreRaw, tipo = "gasto", kwsExtra = []) {
  const ex = buscarPartidaExistente(nombreRaw, tipo);
  let nombreFinal, fueCreada = false;
  if (ex) { nombreFinal = ex.partida; }
  else {
    nombreFinal = capitalizarNombre(nombreRaw);
    if (!nombreFinal) return { partida: tipo === "ingreso" ? "Otros Ingresos" : "Otros Gastos", fueCreada: false };
    if (tipo === "ingreso") partidasIngreso.push(nombreFinal);
    else {
      const idx = partidasGasto.indexOf("Otros Gastos");
      if (idx >= 0) partidasGasto.splice(idx, 0, nombreFinal);
      else partidasGasto.push(nombreFinal);
      if (esPartidaTarjeta(nombreFinal) && !configTarjetas[nombreFinal]) configTarjetas[nombreFinal] = { diaCorte: 15, desfasePago: 1 };
    }
    fueCreada = true;
  }
  kwsExtra.map((k) => k.trim().toLowerCase()).filter(Boolean).forEach((kw) => (reglasUsuario[kw] = nombreFinal));
  guardarStorage();
  refrescarCatalogosPartidas();
  return { partida: nombreFinal, fueCreada };
}

function coincideKeyword(norm, compact, kw) {
  const kwNorm = normalizarTexto(kw);
  if (!kwNorm) return false;
  if (kwNorm.length <= 3) return new RegExp(`(^|\\s)${kwNorm}(\\s|$)`).test(norm);
  const kwComp = kwNorm.replace(/\s+/g, "");
  return norm.includes(kwNorm) || (kwComp.length >= 6 && compact.includes(kwComp));
}

function clasificarTexto(texto, tipoForzado = null) {
  const norm = normalizarTexto(texto), compact = norm.replace(/\s+/g, "");
  let tipo = tipoForzado || (PALABRAS_INGRESO.some((p) => coincideKeyword(norm, compact, p)) ? "ingreso" : "gasto");

  let mejorRegla = null;
  for (const [pal, part] of Object.entries(reglasUsuario)) {
    if (coincideKeyword(norm, compact, pal)) {
      const score = normalizarTexto(pal).length;
      if (!mejorRegla || score > mejorRegla.score) mejorRegla = { tipo: tipoForzado || (partidasIngreso.includes(part) ? "ingreso" : "gasto"), partida: part, score };
    }
  }
  if (mejorRegla) return { tipo: mejorRegla.tipo, partida: mejorRegla.partida };

  const todas = tipo === "ingreso" ? partidasIngreso : partidasGasto;
  let mejor = null;
  for (const p of todas) {
    if (p === "Otros Gastos" || p === "Otros Ingresos") continue;
    const pNorm = normalizarTexto(p), pSing = pNorm.length > 4 && pNorm.endsWith("s") ? pNorm.slice(0, -1) : pNorm;
    if (coincideKeyword(norm, compact, pNorm) || coincideKeyword(norm, compact, pSing)) {
      const sc = pNorm.length + 10;
      if (!mejor || sc > mejor.score) mejor = { partida: p, score: sc };
    }
    for (const kw of DICCIONARIO_BASE[p] || []) {
      if (coincideKeyword(norm, compact, kw)) {
        const sc = normalizarTexto(kw).length;
        if (!mejor || sc > mejor.score) mejor = { partida: p, score: sc };
      }
    }
  }
  if (mejor) return { tipo, partida: mejor.partida };
  if (tipo === "gasto" && coincideKeyword(norm, compact, "tc")) return { tipo: "gasto", partida: "Otras Tarjetas de Crédito" };
  return { tipo, partida: tipo === "ingreso" ? "Otros Ingresos" : "Otros Gastos" };
}

function analizarFraseRapida(frase) {
  const mMonto = frase.match(/\$?\s*(\d{1,3}(?:\.\d{3})+|\d+(?:[.,]\d{1,2})?)/);
  if (!mMonto) return null;
  let raw = /^\d{1,3}(\.\d{3})+$/.test(mMonto[1]) ? mMonto[1].replace(/\./g, "") : mMonto[1].replace(",", ".");
  const monto = parseFloat(raw);
  if (!monto || monto <= 0) return null;

  const mTag = frase.match(/#([a-zA-ZáéíóúñÁÉÍÓÚÑ0-9_]+)/);
  let sinTag = frase, esNuevaTag = false;
  let { tipo, partida } = clasificarTexto(frase);
  if (mTag) {
    sinTag = frase.replace(mTag[0], "");
    const nomTag = mTag[1].replace(/_/g, " ");
    const enc = buscarPartidaExistente(nomTag, tipo);
    if (enc) { partida = enc.partida; tipo = enc.tipo; } else { partida = capitalizarNombre(nomTag); esNuevaTag = true; }
  }
  let desc = capitalizarNombre(sinTag.replace(mMonto[0], "").replace(/\b(gaste|gasté|pague|pagué|compre|compré|me pagaron|recibi|recibí|pesos|clp|en)\b/gi, "")) || partida;
  return { tipo, partida, monto, desc, esNuevaTag };
}

// --- ALERTAS Y NOTIFICACIONES ---
function reproducirSonidoAlerta(critico = false) {
  if (!configAlertas.sonido) return;
  try {
    if (navigator.vibrate) navigator.vibrate(critico ? [120, 80, 120] : [80]);
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx(), osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.frequency.setValueAtTime(critico ? 880 : 620, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.26);
  } catch (e) {}
}

function enviarNotificacionNativa(titulo, cuerpo) {
  if ("Notification" in window && Notification.permission === "granted") { try { new Notification(titulo, { body: cuerpo }); } catch (e) {} }
}

function obtenerAlertasActivas(filtrados, totalGastos, mult) {
  const alertas = [], umbral = presupuestos.umbral || 75;
  const esMesActual = document.getElementById("filtro-tipo").value === "mes" && document.getElementById("filtro-mes").value === new Date().toISOString().slice(0, 7);

  const limG = (presupuestos.global || 0) * mult;
  if (limG > 0) {
    const pct = Math.round((totalGastos / limG) * 100), diff = limG - totalGastos;
    if (pct >= 100) alertas.push({ partida: "GLOBAL", nivel: "danger", titulo: `🚨 Presupuesto GLOBAL excedido (${pct}%)`, detalle: `${formatoMoneda(totalGastos)} / ${formatoMoneda(limG)} — Te pasaste por ${formatoMoneda(Math.abs(diff))}` });
    else if (pct >= 90) alertas.push({ partida: "GLOBAL", nivel: "critical", titulo: `🟠 Presupuesto GLOBAL al tope (${pct}%)`, detalle: `${formatoMoneda(totalGastos)} / ${formatoMoneda(limG)} — Quedan ${formatoMoneda(diff)}` });
    else if (pct >= umbral) alertas.push({ partida: "GLOBAL", nivel: "warning", titulo: `⚠️ Acercándote al límite GLOBAL (${pct}%)`, detalle: `${formatoMoneda(totalGastos)} / ${formatoMoneda(limG)} — Quedan ${formatoMoneda(diff)}` });
    else if (esMesActual && totalGastos > 0) {
      const hoy = new Date(), dia = hoy.getDate(), diasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
      const realesMes = filtrados.filter((m) => m.tipo === "gasto" && !m.esProyectado).reduce((s, m) => s + m.monto, 0);
      const compMes = totalGastos - realesMes;
      const proy = compMes + (dia >= 5 ? (realesMes / dia) * diasMes : realesMes);
      if (dia >= 5 && proy > limG) alertas.push({ partida: "PROYECCION", nivel: "info", titulo: `📈 Ritmo de gasto alto este mes`, detalle: `Fijos/cuotas + ritmo actual proyectan ${formatoMoneda(proy)} (meta: ${formatoMoneda(limG)})` });
    }
  }

  partidasGasto.forEach((p) => {
    const lim = (presupuestos.partidas[p] || 0) * mult;
    if (lim > 0) {
      const g = filtrados.filter((m) => m.tipo === "gasto" && m.partida === p).reduce((s, m) => s + m.monto, 0);
      const pct = Math.round((g / lim) * 100), diff = lim - g;
      if (pct >= 100) alertas.push({ partida: p, nivel: "danger", titulo: `🚨 "${p}" excedida (${pct}%)`, detalle: `${formatoMoneda(g)} / ${formatoMoneda(lim)} — Excedido por ${formatoMoneda(Math.abs(diff))}` });
      else if (pct >= 90) alertas.push({ partida: p, nivel: "critical", titulo: `🟠 "${p}" al tope (${pct}%)`, detalle: `${formatoMoneda(g)} / ${formatoMoneda(lim)} — Quedan ${formatoMoneda(diff)}` });
      else if (pct >= umbral) alertas.push({ partida: p, nivel: "warning", titulo: `⚠️ "${p}" cerca del límite (${pct}%)`, detalle: `${formatoMoneda(g)} / ${formatoMoneda(lim)} — Quedan ${formatoMoneda(diff)}` });
    }
  });
  return alertas;
}

function mostrarModalAlertas(alertas) {
  if (!alertas.length) return;
  document.getElementById("alert-modal-body").innerHTML = alertas.map((a) => `<div class="alerta-item alerta-${a.nivel}"><div class="alerta-detalle"><strong>${a.titulo}</strong><span class="alerta-sub">${a.detalle}</span></div></div>`).join("");
  document.getElementById("alert-modal").classList.remove("hidden");
}

function dispararAlertasPostRegistro(partidasAfectadas = []) {
  const f = obtenerMovimientosPeriodo(), gas = f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
  const rel = obtenerAlertasActivas(f, gas, document.getElementById("filtro-tipo").value === "anio" ? 12 : 1)
    .filter((a) => a.partida === "GLOBAL" || partidasAfectadas.includes(a.partida));
  if (rel.length) {
    reproducirSonidoAlerta(rel.some((a) => a.nivel === "danger" || a.nivel === "critical"));
    mostrarModalAlertas(rel);
    enviarNotificacionNativa("Alerta de Presupuesto", rel.map((a) => `${a.titulo}: ${a.detalle}`).join("\n"));
  }
}

// --- PANTALLA DE BLOQUEO (FACE ID + PATRÓN) ---
function iniciarPantallaBloqueo(forzarSetup = false) {
  const lock = document.getElementById("lock-screen"), t = document.getElementById("lock-title"), s = document.getElementById("lock-subtitle");
  const btnFace = document.getElementById("btn-faceid-unlock"), btnSkip = document.getElementById("btn-skip-setup");
  document.getElementById("lock-error").textContent = "";
  limpiarPatronVisual();

  if (forzarSetup || (!seguridad.activo && !localStorage.getItem("fin_seguridad_preguntado"))) {
    modoBloqueo = "setup1";
    t.textContent = forzarSetup ? "Crea tu Patrón" : "Protege tus Finanzas";
    s.textContent = "Desliza uniendo al menos 4 puntos";
    btnFace.classList.add("hidden"); btnSkip.classList.remove("hidden"); lock.classList.remove("hidden");
    return;
  }
  if (!seguridad.activo || (!seguridad.patron && !seguridad.faceIdCred)) { lock.classList.add("hidden"); return; }
  modoBloqueo = "unlock"; t.textContent = "App Bloqueada";
  s.textContent = seguridad.patron ? "Dibuja tu patrón o usa Face ID" : "Usa Face ID / Huella";
  btnSkip.classList.add("hidden"); btnFace.classList.toggle("hidden", !seguridad.faceIdCred); lock.classList.remove("hidden");
}

function configurarEventosPatron() {
  const wrapper = document.getElementById("pattern-wrapper"), dots = [...document.querySelectorAll(".pattern-dot")];
  const obtenerPunto = (x, y) => {
    for (const d of dots) { const r = d.getBoundingClientRect(); if (Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) <= 34) return parseInt(d.dataset.index); }
    return null;
  };
  const iniciar = (x, y) => { dibujandoPatron = true; puntosSeleccionados = []; document.getElementById("lock-error").textContent = ""; limpiarPatronVisual(); const i = obtenerPunto(x, y); if (i !== null) agregarPuntoPatron(i); };
  const mover = (x, y) => { if (!dibujandoPatron) return; const i = obtenerPunto(x, y); if (i !== null && !puntosSeleccionados.includes(i)) agregarPuntoPatron(i); };
  const finalizar = () => { if (!dibujandoPatron) return; dibujandoPatron = false; if (puntosSeleccionados.length) evaluarPatron(puntosSeleccionados.join("-")); };

  wrapper.addEventListener("touchstart", (e) => { e.preventDefault(); iniciar(e.touches[0].clientX, e.touches[0].clientY); }, { passive: false });
  wrapper.addEventListener("touchmove", (e) => { e.preventDefault(); mover(e.touches[0].clientX, e.touches[0].clientY); }, { passive: false });
  wrapper.addEventListener("touchend", finalizar); wrapper.addEventListener("touchcancel", finalizar);
  wrapper.addEventListener("mousedown", (e) => { e.preventDefault(); iniciar(e.clientX, e.clientY); });
  window.addEventListener("mousemove", (e) => mover(e.clientX, e.clientY));
  window.addEventListener("mouseup", finalizar);
}

function agregarPuntoPatron(idx) {
  puntosSeleccionados.push(idx);
  document.querySelector(`.pattern-dot[data-index="${idx}"]`)?.classList.add("active");
  if (navigator.vibrate) navigator.vibrate(15);
  dibujarLineasPatron();
}

function dibujarLineasPatron(err = false) {
  const svg = document.getElementById("pattern-svg"), rect = document.getElementById("pattern-wrapper").getBoundingClientRect();
  svg.innerHTML = "";
  for (let i = 0; i < puntosSeleccionados.length - 1; i++) {
    const d1 = document.querySelector(`.pattern-dot[data-index="${puntosSeleccionados[i]}"]`).getBoundingClientRect();
    const d2 = document.querySelector(`.pattern-dot[data-index="${puntosSeleccionados[i + 1]}"]`).getBoundingClientRect();
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("x1", d1.left + d1.width / 2 - rect.left); l.setAttribute("y1", d1.top + d1.height / 2 - rect.top);
    l.setAttribute("x2", d2.left + d2.width / 2 - rect.left); l.setAttribute("y2", d2.top + d2.height / 2 - rect.top);
    l.setAttribute("stroke", err ? "#ef4444" : "#2563eb"); l.setAttribute("stroke-width", "5"); l.setAttribute("stroke-linecap", "round");
    svg.appendChild(l);
  }
}

function limpiarPatronVisual() { document.querySelectorAll(".pattern-dot").forEach((d) => d.classList.remove("active", "error")); document.getElementById("pattern-svg").innerHTML = ""; }
function mostrarErrorPatron(msg) { document.getElementById("lock-error").textContent = msg; document.querySelectorAll(".pattern-dot.active").forEach((d) => d.classList.add("error")); dibujarLineasPatron(true); setTimeout(limpiarPatronVisual, 700); }

function evaluarPatron(p) {
  const t = document.getElementById("lock-title"), s = document.getElementById("lock-subtitle");
  if (modoBloqueo === "setup1") {
    if (puntosSeleccionados.length < 4) return mostrarErrorPatron("Une al menos 4 puntos");
    patronTemporalSetup = p; modoBloqueo = "setup2"; t.textContent = "Confirma tu Patrón"; s.textContent = "Dibújalo otra vez"; limpiarPatronVisual(); return;
  }
  if (modoBloqueo === "setup2") {
    if (p !== patronTemporalSetup) { mostrarErrorPatron("No coinciden, intenta de nuevo"); modoBloqueo = "setup1"; t.textContent = "Crea tu Patrón"; s.textContent = "Une al menos 4 puntos"; return; }
    seguridad.activo = true; seguridad.patron = p; localStorage.setItem("fin_seguridad_preguntado", "1"); guardarStorage(); actualizarTextosAjustes();
    document.getElementById("lock-screen").classList.add("hidden"); mostrarToast("✅ Patrón guardado"); return;
  }
  if (p === seguridad.patron) { document.getElementById("lock-screen").classList.add("hidden"); limpiarPatronVisual(); }
  else mostrarErrorPatron("Patrón incorrecto");
}

async function activarFaceID() {
  if (!window.PublicKeyCredential) return mostrarToast("Navegador sin soporte Face ID / Huella");
  try {
    const cred = await navigator.credentials.create({
      publicKey: {
        challenge: crypto.getRandomValues(new Uint8Array(32)), rp: { name: "App Finanzas", id: window.location.hostname },
        user: { id: crypto.getRandomValues(new Uint8Array(16)), name: "usuario@finanzas", displayName: "Usuario" },
        pubKeyCredParams: [{ alg: -7, type: "public-key" }, { alg: -257, type: "public-key" }],
        authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required" }, timeout: 60000
      }
    });
    seguridad.activo = true; seguridad.faceIdCred = bufferToBase64(cred.rawId); localStorage.setItem("fin_seguridad_preguntado", "1"); guardarStorage(); actualizarTextosAjustes();
    mostrarToast("✅ Face ID / Huella activado");
  } catch (e) { mostrarToast("No se pudo activar Face ID"); }
}

async function desbloquearConFaceID() {
  if (!seguridad.faceIdCred) return;
  try {
    await navigator.credentials.get({
      publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), rpId: window.location.hostname, allowCredentials: [{ id: base64ToBuffer(seguridad.faceIdCred), type: "public-key", transports: ["internal"] }], userVerification: "required", timeout: 60000 }
    });
    document.getElementById("lock-screen").classList.add("hidden"); mostrarToast("🔓 Desbloqueado");
  } catch (e) { document.getElementById("lock-error").textContent = "Biometría cancelada. Usa tu patrón."; }
}

// --- INICIALIZACIÓN ---
document.addEventListener("DOMContentLoaded", () => {
  const hoy = new Date(), mesHoy = hoy.toISOString().slice(0, 7), fechaHoy = hoy.toISOString().slice(0, 10);
  document.getElementById("filtro-mes").value = mesHoy;
  document.getElementById("mov-fecha").value = fechaHoy;
  document.getElementById("comp-fecha-compra").value = fechaHoy;
  document.getElementById("comp-mes-inicio").value = mesHoy;
  document.getElementById("wa-numero").value = configWA.numero || "";
  document.getElementById("proy-ingreso-base").value = presupuestos.ingresoBase || "";
  document.getElementById("chk-sonido-alerta").checked = configAlertas.sonido !== false;

  const selAnio = document.getElementById("filtro-anio"), yHoy = hoy.getFullYear();
  for (let y = yHoy + 5; y >= yHoy - 3; y--) {
    const o = document.createElement("option"); o.value = y; o.textContent = y; if (y === yHoy) o.selected = true; selAnio.appendChild(o);
  }

  guardarStorage();
  refrescarCatalogosPartidas();
  cambiarModalidadCompromiso("cuota_tc");
  renderReglasUsuario();
  actualizarTextosAjustes();
  configurarEventos();
  configurarEventosPatron();
  actualizarTodo();
  iniciarPantallaBloqueo(false);
});

function irAPestana(tabId) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-content").forEach((c) => c.classList.toggle("active", c.id === tabId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.irAMesFuturo = (ym) => {
  document.getElementById("filtro-tipo").value = "mes";
  document.getElementById("grupo-mes").classList.remove("hidden");
  document.getElementById("grupo-anio").classList.add("hidden");
  document.getElementById("filtro-mes").value = ym;
  actualizarTodo();
  irAPestana("tab-informes");
  mostrarToast(`📅 Viendo proyección de ${nombreMesCorto(ym)}`);
};

window.verPartidaEnLista = (partida) => {
  irAPestana("tab-movimientos");
  const sel = document.getElementById("filtro-lista-partida");
  if ([...sel.options].some((o) => o.value === partida)) sel.value = partida;
  document.getElementById("filtro-lista-tipo").value = "todos";
  document.getElementById("filtro-lista-texto").value = "";
  renderTablaMovimientos(obtenerMovimientosPeriodo());
};

// --- FORMULARIO DE FIJOS, CRÉDITOS Y CUOTAS TC ---
function cambiarModalidadCompromiso(modo) {
  document.getElementById("comp-modalidad").value = modo;
  document.querySelectorAll(".mode-pill").forEach((b) => b.classList.toggle("active", b.dataset.mode === modo));

  document.querySelectorAll(".comp-only-tc").forEach((el) => el.classList.add("hidden"));
  document.querySelectorAll(".comp-only-credito").forEach((el) => el.classList.add("hidden"));
  document.querySelectorAll(".comp-only-fijo").forEach((el) => el.classList.add("hidden"));

  const selPartida = document.getElementById("comp-partida");
  if (modo === "cuota_tc") {
    document.querySelectorAll(".comp-only-tc").forEach((el) => el.classList.remove("hidden"));
    document.getElementById("lbl-comp-partida").textContent = "Tarjeta de Crédito";
    document.getElementById("lbl-comp-monto").textContent = "Monto Total de la Compra ($)";
    selPartida.innerHTML = obtenerPartidasTarjeta().map((p) => `<option value="${p}">${p}</option>`).join("");
  } else if (modo === "credito") {
    document.querySelectorAll(".comp-only-credito").forEach((el) => el.classList.remove("hidden"));
    document.getElementById("lbl-comp-partida").textContent = "Partida del Crédito";
    document.getElementById("lbl-comp-monto").textContent = "Valor Cuota Mensual ($)";
    document.getElementById("lbl-comp-mes").textContent = "Mes de la Cuota Actual";
    selPartida.innerHTML = partidasGasto.map((p) => `<option value="${p}" ${p === "Créditos" ? "selected" : ""}>${p}</option>`).join("");
    document.getElementById("comp-total-cuotas").value = 60;
  } else {
    document.querySelectorAll(".comp-only-fijo").forEach((el) => el.classList.remove("hidden"));
    document.getElementById("lbl-comp-partida").textContent = "Partida del Gasto Fijo";
    document.getElementById("lbl-comp-monto").textContent = "Monto Mensual ($)";
    document.getElementById("lbl-comp-mes").textContent = "A partir del Mes";
    selPartida.innerHTML = partidasGasto.map((p) => `<option value="${p}">${p}</option>`).join("");
  }
  actualizarPreviewCompromiso();
}

function actualizarPreviewCompromiso() {
  const box = document.getElementById("comp-preview");
  const modo = document.getElementById("comp-modalidad").value;
  const monto = parseFloat(document.getElementById("comp-monto").value) || 0;
  if (monto <= 0) return box.classList.add("hidden");

  if (modo === "cuota_tc") {
    const tarjeta = document.getElementById("comp-partida").value;
    const fecha = document.getElementById("comp-fecha-compra").value;
    const cuotas = Math.max(1, parseInt(document.getElementById("comp-total-cuotas").value) || 1);
    const valCuota = Math.round(monto / cuotas);
    const info = calcularPrimeraCuotaTC(fecha, tarjeta);
    const mesFin = idxAMes(mesAIdx(info.mesPago) + cuotas - 1);
    box.classList.remove("hidden");
    box.innerHTML = `
      <span class="badge badge-proy">Corte día ${info.cfg.diaCorte}</span>
      <span>${info.saltoCorte ? "Compra posterior al corte → salta facturación." : "Entra en facturación del mes."}</span>
      <strong>${cuotas} cuotas de ${formatoMoneda(valCuota)}</strong>
      <span>(Cuota 1 en <strong>${nombreMesCorto(info.mesPago)}</strong> hasta <strong>${nombreMesCorto(mesFin)}</strong>)</span>
    `;
  } else if (modo === "credito") {
    const cuotas = Math.max(1, parseInt(document.getElementById("comp-total-cuotas").value) || 1);
    const actual = Math.min(cuotas, Math.max(1, parseInt(document.getElementById("comp-cuota-actual").value) || 1));
    const mesRef = document.getElementById("comp-mes-inicio").value || new Date().toISOString().slice(0, 7);
    const restantes = cuotas - actual + 1;
    const mesFin = idxAMes(mesAIdx(mesRef) + restantes - 1);
    box.classList.remove("hidden");
    box.innerHTML = `
      <span class="badge badge-proy">Quedan ${restantes} cuotas</span>
      <strong>${formatoMoneda(monto)}/mes</strong>
      <span>Terminas de pagar en <strong>${nombreMesCorto(mesFin)}</strong> (Total restante: ${formatoMoneda(monto * restantes)})</span>
    `;
  } else {
    const mesIni = document.getElementById("comp-mes-inicio").value || new Date().toISOString().slice(0, 7);
    box.classList.remove("hidden");
    box.innerHTML = `<span class="badge badge-proy">Fijo Mensual</span> <strong>${formatoMoneda(monto)}/mes</strong> desde <strong>${nombreMesCorto(mesIni)}</strong>`;
  }
}

// --- EVENTOS ---
function configurarEventos() {
  // Modales
  const cerrarAlert = () => document.getElementById("alert-modal").classList.add("hidden");
  document.getElementById("btn-alert-modal-close").addEventListener("click", cerrarAlert);
  document.getElementById("btn-alert-modal-x").addEventListener("click", cerrarAlert);
  document.getElementById("btn-alert-modal-wa").addEventListener("click", () => { cerrarAlert(); enviarAlertasWhatsApp(); });
  document.getElementById("btn-campana-alertas").addEventListener("click", () => {
    const f = obtenerMovimientosPeriodo(), gas = f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
    const a = obtenerAlertasActivas(f, gas, document.getElementById("filtro-tipo").value === "anio" ? 12 : 1);
    if (!a.length) return mostrarToast("✅ Sin alertas de presupuesto");
    mostrarModalAlertas(a);
  });

  const cerrarEdit = () => document.getElementById("edit-modal").classList.add("hidden");
  document.getElementById("btn-edit-modal-x").addEventListener("click", cerrarEdit);
  document.getElementById("btn-edit-cancelar").addEventListener("click", cerrarEdit);
  document.getElementById("edit-tipo").addEventListener("change", (e) => { actualizarSelectPartidasModal(e.target.value); document.getElementById("edit-nueva-partida-wrap").classList.add("hidden"); });
  document.getElementById("edit-partida").addEventListener("change", (e) => { const n = e.target.value === "__NUEVA__"; document.getElementById("edit-nueva-partida-wrap").classList.toggle("hidden", !n); document.getElementById("edit-nueva-partida-input").required = n; });
  document.getElementById("btn-edit-eliminar").addEventListener("click", () => {
    const id = parseInt(document.getElementById("edit-id").value);
    if (!confirm("¿Borrar este movimiento?")) return;
    movimientos = movimientos.filter((m) => m.id !== id); guardarStorage(); cerrarEdit(); actualizarTodo(); mostrarToast("🗑️ Movimiento borrado");
  });
  document.getElementById("form-editar-movimiento").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById("edit-id").value), idx = movimientos.findIndex((m) => m.id === id);
    if (idx < 0) return;
    const tipo = document.getElementById("edit-tipo").value;
    let partida = document.getElementById("edit-partida").value;
    if (partida === "__NUEVA__") partida = asegurarPartida(document.getElementById("edit-nueva-partida-input").value, tipo).partida;
    const desc = document.getElementById("edit-desc").value.trim(), fecha = document.getElementById("edit-fecha").value, monto = parseFloat(document.getElementById("edit-monto").value);
    movimientos[idx] = { ...movimientos[idx], tipo, partida, desc, fecha, monto };
    if (document.getElementById("edit-aprender-regla").checked && desc.length >= 3) { reglasUsuario[desc.toLowerCase()] = partida; renderReglasUsuario(); }
    guardarStorage(); cerrarEdit(); actualizarTodo(); mostrarToast(`✅ Guardado en "${partida}"`);
    if (tipo === "gasto") dispararAlertasPostRegistro([partida]);
  });

  // Cuotas, Fijos y Tarjetas
  document.querySelectorAll(".mode-pill").forEach((b) => b.addEventListener("click", () => cambiarModalidadCompromiso(b.dataset.mode)));
  ["comp-partida", "comp-monto", "comp-fecha-compra", "comp-total-cuotas", "comp-cuota-actual", "comp-mes-inicio"].forEach((id) =>
    document.getElementById(id).addEventListener("input", actualizarPreviewCompromiso)
  );

  document.getElementById("form-compromiso").addEventListener("submit", (e) => {
    e.preventDefault();
    const modalidad = document.getElementById("comp-modalidad").value;
    const desc = document.getElementById("comp-desc").value.trim();
    const partida = document.getElementById("comp-partida").value;
    const montoInput = parseFloat(document.getElementById("comp-monto").value);
    if (!desc || !montoInput) return;

    const nuevo = { id: Date.now(), modalidad, desc, partida, activo: true };
    if (modalidad === "cuota_tc") {
      const fechaCompra = document.getElementById("comp-fecha-compra").value;
      const totalCuotas = Math.max(1, parseInt(document.getElementById("comp-total-cuotas").value) || 1);
      const info = calcularPrimeraCuotaTC(fechaCompra, partida);
      Object.assign(nuevo, { fechaCompra, montoTotal: montoInput, totalCuotas, monto: Math.round(montoInput / totalCuotas), mesPrimeraCuota: info.mesPago });
    } else if (modalidad === "credito") {
      const totalCuotas = Math.max(1, parseInt(document.getElementById("comp-total-cuotas").value) || 1);
      const cuotaActual = Math.min(totalCuotas, Math.max(1, parseInt(document.getElementById("comp-cuota-actual").value) || 1));
      Object.assign(nuevo, { monto: montoInput, totalCuotas, cuotaActual, mesReferencia: document.getElementById("comp-mes-inicio").value, diaPago: parseInt(document.getElementById("comp-dia-pago").value) || 5 });
    } else {
      Object.assign(nuevo, { monto: montoInput, mesInicio: document.getElementById("comp-mes-inicio").value, diaPago: parseInt(document.getElementById("comp-dia-pago").value) || 5 });
    }

    compromisos.push(nuevo);
    guardarStorage();
    document.getElementById("comp-desc").value = "";
    document.getElementById("comp-monto").value = "";
    document.getElementById("comp-preview").classList.add("hidden");
    actualizarTodo();
    mostrarToast(`✅ "${desc}" proyectado automáticamente`);
    dispararAlertasPostRegistro([partida]);
  });

  document.getElementById("form-tarjetas").addEventListener("submit", (e) => {
    e.preventDefault();
    obtenerPartidasTarjeta().forEach((t, i) => {
      const dia = Math.min(31, Math.max(1, parseInt(document.getElementById(`tc-corte-${i}`).value) || 15));
      const desf = parseInt(document.getElementById(`tc-desfase-${i}`).value) || 0;
      configTarjetas[t] = { diaCorte: dia, desfasePago: desf };
    });
    // Recalcular mes de primera cuota de compras TC existentes según nuevas fechas de corte
    compromisos.forEach((c) => {
      if (c.modalidad === "cuota_tc" && c.fechaCompra) c.mesPrimeraCuota = calcularPrimeraCuotaTC(c.fechaCompra, c.partida).mesPago;
    });
    guardarStorage();
    actualizarPreviewCompromiso();
    actualizarTodo();
    mostrarToast("💳 Fechas de corte actualizadas y cuotas recalculadas");
  });

  document.getElementById("proy-horizonte").addEventListener("change", () => renderProyeccionFutura());
  document.getElementById("proy-ingreso-base").addEventListener("input", (e) => {
    presupuestos.ingresoBase = parseFloat(e.target.value) || 0;
    guardarStorage();
    renderProyeccionFutura();
  });

  // Navegación y filtros
  document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => irAPestana(b.dataset.tab)));
  document.getElementById("filtro-tipo").addEventListener("change", (e) => {
    const esMes = e.target.value === "mes";
    document.getElementById("grupo-mes").classList.toggle("hidden", !esMes);
    document.getElementById("grupo-anio").classList.toggle("hidden", esMes);
    actualizarTodo();
  });
  document.getElementById("filtro-mes").addEventListener("change", actualizarTodo);
  document.getElementById("filtro-anio").addEventListener("change", actualizarTodo);

  // Registro rápido
  const sIn = document.getElementById("smart-input"), sPrev = document.getElementById("smart-preview");
  sIn.addEventListener("input", () => {
    const r = analizarFraseRapida(sIn.value);
    if (!r) return sPrev.classList.add("hidden");
    sPrev.classList.remove("hidden");
    sPrev.innerHTML = `<span class="badge badge-${r.tipo}">${r.tipo.toUpperCase()}</span><span class="badge badge-partida">📂 ${r.partida}</span>${r.esNuevaTag ? `<span class="badge badge-nueva">🆕 Nueva</span>` : ""}<strong>${formatoMoneda(r.monto)}</strong><span>(${r.desc})</span>`;
  });
  document.getElementById("form-smart").addEventListener("submit", (e) => {
    e.preventDefault();
    const r = analizarFraseRapida(sIn.value);
    if (!r) return mostrarToast("Incluye un monto. Ej: 'TC Santander 85000'");
    const part = r.esNuevaTag ? asegurarPartida(r.partida, r.tipo).partida : r.partida;
    const mesSel = document.getElementById("filtro-mes").value, hoy = new Date().toISOString().slice(0, 10);
    movimientos.push({ id: Date.now(), tipo: r.tipo, partida: part, fecha: hoy.startsWith(mesSel) ? hoy : `${mesSel}-01`, monto: r.monto, desc: r.desc });
    guardarStorage(); sIn.value = ""; sPrev.classList.add("hidden"); actualizarTodo(); mostrarToast(`✅ Registrado en "${part}"`);
    if (r.tipo === "gasto") dispararAlertasPostRegistro([part]);
  });

  // Manual y filtros de Lista
  document.getElementById("mov-desc").addEventListener("input", (e) => {
    if (e.target.value.trim().length < 2) return;
    const { tipo, partida } = clasificarTexto(e.target.value);
    document.getElementById("mov-tipo").value = tipo; actualizarSelectPartidas(); document.getElementById("mov-partida").value = partida;
    document.getElementById("mov-nueva-partida-wrap").classList.add("hidden");
  });
  document.getElementById("mov-tipo").addEventListener("change", () => { actualizarSelectPartidas(); document.getElementById("mov-nueva-partida-wrap").classList.add("hidden"); });
  document.getElementById("mov-partida").addEventListener("change", (e) => { const n = e.target.value === "__NUEVA__"; document.getElementById("mov-nueva-partida-wrap").classList.toggle("hidden", !n); document.getElementById("mov-nueva-partida-input").required = n; });
  document.getElementById("form-movimiento").addEventListener("submit", (e) => {
    e.preventDefault();
    const tipo = document.getElementById("mov-tipo").value;
    let partida = document.getElementById("mov-partida").value;
    if (partida === "__NUEVA__") partida = asegurarPartida(document.getElementById("mov-nueva-partida-input").value, tipo).partida;
    movimientos.push({ id: Date.now(), tipo, partida, fecha: document.getElementById("mov-fecha").value, monto: parseFloat(document.getElementById("mov-monto").value), desc: document.getElementById("mov-desc").value.trim() });
    guardarStorage(); e.target.reset(); document.getElementById("mov-fecha").value = new Date().toISOString().slice(0, 10);
    document.getElementById("mov-nueva-partida-wrap").classList.add("hidden"); actualizarSelectPartidas(); actualizarTodo(); mostrarToast(`✅ Registrado en "${partida}"`);
    if (tipo === "gasto") dispararAlertasPostRegistro([partida]);
  });

  ["filtro-lista-partida", "filtro-lista-tipo", "filtro-lista-texto"].forEach((id) =>
    document.getElementById(id).addEventListener(id === "filtro-lista-texto" ? "input" : "change", () => renderTablaMovimientos(obtenerMovimientosPeriodo()))
  );

  document.getElementById("btn-reasignar-lote").addEventListener("click", () => {
    const origen = document.getElementById("filtro-lista-partida").value, dest = document.getElementById("select-reasignar-destino").value;
    const reales = obtenerMovimientosFiltradosLista(obtenerMovimientosPeriodo()).filter((m) => !m.esProyectado);
    if (!reales.length || origen === dest) return mostrarToast("No hay movimientos reales para mover");
    if (!confirm(`¿Mover ${reales.length} movimiento(s) de "${origen}" a "${dest}"?`)) return;
    const ids = new Set(reales.map((m) => m.id));
    movimientos.forEach((m) => { if (ids.has(m.id)) m.partida = dest; });
    guardarStorage(); document.getElementById("filtro-lista-partida").value = dest; actualizarTodo(); mostrarToast(`🔄 Movidos a "${dest}"`);
  });

  document.getElementById("btn-borrar-lote-partida").addEventListener("click", () => {
    const part = document.getElementById("filtro-lista-partida").value;
    const reales = obtenerMovimientosFiltradosLista(obtenerMovimientosPeriodo()).filter((m) => !m.esProyectado);
    if (!reales.length) return mostrarToast("Solo hay cuotas proyectadas aquí (edítalas en 📅 Cuotas)");
    if (!confirm(`¿Borrar ${reales.length} movimiento(s) reales de "${part}"?`)) return;
    const ids = new Set(reales.map((m) => m.id));
    movimientos = movimientos.filter((m) => !ids.has(m.id));
    guardarStorage(); document.getElementById("filtro-lista-partida").value = "__TODAS__"; actualizarTodo(); mostrarToast("🗑️ Borrados");
  });

  // Presupuestos, Partidas, Reglas
  document.getElementById("form-presupuestos").addEventListener("submit", (e) => {
    e.preventDefault();
    presupuestos.global = parseFloat(document.getElementById("pres-global").value) || 0;
    presupuestos.umbral = parseInt(document.getElementById("pres-umbral").value) || 75;
    partidasGasto.forEach((p, i) => { const inp = document.getElementById(`pres-gasto-${i}`); if (inp) presupuestos.partidas[p] = parseFloat(inp.value) || 0; });
    guardarStorage(); actualizarTodo(); mostrarToast("💾 Presupuestos guardados");
  });

  document.getElementById("form-nueva-partida").addEventListener("submit", (e) => {
    e.preventDefault();
    const { partida, fueCreada } = asegurarPartida(document.getElementById("nueva-partida-nombre").value, document.getElementById("nueva-partida-tipo").value, document.getElementById("nueva-partida-keywords").value.split(","));
    e.target.reset(); renderReglasUsuario(); actualizarTodo();
    mostrarToast(fueCreada ? `✅ Partida "${partida}" creada` : `🔄 "${partida}" ya existía (reconocida)`);
  });

  document.getElementById("form-regla").addEventListener("submit", (e) => {
    e.preventDefault();
    const pal = document.getElementById("regla-palabra").value.trim().toLowerCase(), part = document.getElementById("regla-partida").value;
    if (!pal) return;
    reglasUsuario[pal] = part; guardarStorage(); e.target.reset(); renderReglasUsuario(); mostrarToast(`🧠 Regla guardada`);
  });

  // Excel
  const inpEx = document.getElementById("input-excel"), dz = document.getElementById("dropzone");
  inpEx.addEventListener("change", (e) => { if (e.target.files[0]) procesarArchivoExcel(e.target.files[0]); inpEx.value = ""; });
  dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("dragover"); });
  dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
  dz.addEventListener("drop", (e) => { e.preventDefault(); dz.classList.remove("dragover"); if (e.dataTransfer.files[0]) procesarArchivoExcel(e.dataTransfer.files[0]); });
  document.getElementById("chk-excel-todos").addEventListener("change", (e) => { excelTemporal.forEach((x) => (x.incluir = e.target.checked)); document.querySelectorAll(".chk-excel-fila").forEach((c) => (c.checked = e.target.checked)); });
  document.getElementById("btn-descargar-plantilla").addEventListener("click", descargarExcelPrueba);
  document.getElementById("btn-cancelar-excel").addEventListener("click", () => { excelTemporal = []; document.getElementById("excel-preview-card").classList.add("hidden"); });
  document.getElementById("btn-confirmar-excel").addEventListener("click", confirmarImportacionExcel);

  // Ajustes, Seguridad, Notif, WhatsApp
  document.getElementById("btn-activar-notif").addEventListener("click", async () => {
    if (!("Notification" in window)) return mostrarToast("Sin soporte de notificaciones");
    const perm = await Notification.requestPermission(); actualizarTextosAjustes();
    if (perm === "granted") { enviarNotificacionNativa("App Finanzas", "✅ Notificaciones activadas"); mostrarToast("✅ Activadas"); }
  });
  document.getElementById("chk-sonido-alerta").addEventListener("change", (e) => { configAlertas.sonido = e.target.checked; guardarStorage(); });
  document.getElementById("btn-faceid-unlock").addEventListener("click", desbloquearConFaceID);
  document.getElementById("btn-activar-faceid").addEventListener("click", activarFaceID);
  document.getElementById("btn-cambiar-patron").addEventListener("click", () => iniciarPantallaBloqueo(true));
  document.getElementById("btn-bloquear-ahora").addEventListener("click", () => iniciarPantallaBloqueo(!seguridad.activo));
  document.getElementById("btn-skip-setup").addEventListener("click", () => { localStorage.setItem("fin_seguridad_preguntado", "1"); document.getElementById("lock-screen").classList.add("hidden"); });
  document.getElementById("btn-desactivar-bloqueo").addEventListener("click", () => { seguridad = { activo: false, patron: null, faceIdCred: null }; guardarStorage(); actualizarTextosAjustes(); mostrarToast("🔓 Bloqueo quitado"); });
  document.getElementById("btn-guardar-wa").addEventListener("click", () => { configWA.numero = document.getElementById("wa-numero").value.replace(/\D/g, ""); guardarStorage(); mostrarToast("Número guardado"); });
  document.getElementById("btn-wa-informe").addEventListener("click", enviarInformeWhatsApp);
  document.getElementById("btn-wa-alertas").addEventListener("click", enviarAlertasWhatsApp);
  document.getElementById("btn-demo").addEventListener("click", cargarDatosEjemplo);
  document.getElementById("btn-csv").addEventListener("click", exportarCSV);
  document.getElementById("btn-borrar-todo").addEventListener("click", () => {
    if (!confirm("¿Borrar todos los movimientos, fijos/cuotas y presupuestos?")) return;
    movimientos = []; compromisos = []; pagosCompromisos = {}; presupuestos = { global: 0, umbral: 75, ingresoBase: 0, partidas: {} };
    document.getElementById("proy-ingreso-base").value = "";
    guardarStorage(); renderInputsPresupuesto(); actualizarTodo(); mostrarToast("Datos borrados");
  });
}

// --- EXCEL (CON PROTECCIÓN ANTI-DUPLICADO TC OPCIÓN A) ---
function parseFechaExcel(val) {
  const hoy = new Date().toISOString().slice(0, 10);
  if (!val) return hoy;
  if (typeof val === "number" && val > 20000) return new Date(Math.round((val - 25569) * 86400 * 1000)).toISOString().slice(0, 10);
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
  return m ? `${m[3].length === 2 ? "20" + m[3] : m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : hoy;
}

function parseMontoExcel(val) {
  if (typeof val === "number") return isNaN(val) ? 0 : val;
  if (!val) return 0;
  const str = String(val).trim(), neg = str.startsWith("-") || (str.startsWith("(") && str.endsWith(")"));
  let s = str.replace(/[^\d.,]/g, "");
  if (!s) return 0;
  if (s.includes(".") && s.includes(",")) s = s.lastIndexOf(",") > s.lastIndexOf(".") ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  else if (s.includes(".") && /^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  else if (s.includes(",")) s = /^\d{1,3}(,\d{3})+$/.test(s) ? s.replace(/,/g, "") : s.replace(",", ".");
  return neg ? -Math.abs(parseFloat(s) || 0) : parseFloat(s) || 0;
}

function procesarArchivoExcel(file) {
  if (typeof XLSX === "undefined") return mostrarToast("No se pudo cargar el lector de Excel");
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: "array" });
      const matriz = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: "" });
      if (!matriz.length) return mostrarToast("Archivo vacío");

      const palsH = ["fecha", "descripcion", "detalle", "glosa", "concepto", "comercio", "monto", "cargo", "abono", "egreso", "ingreso", "partida", "tipo"];
      let headerIdx = 0, mejorP = -1;
      for (let i = 0; i < Math.min(matriz.length, 25); i++) {
        const pt = (matriz[i] || []).filter((c) => palsH.some((p) => normalizarTexto(c).includes(p))).length;
        if (pt > mejorP) { mejorP = pt; headerIdx = i; }
      }
      if (mejorP < 2) headerIdx = 0;

      const headers = (matriz[headerIdx] || []).map(normalizarTexto);
      const bIdx = (pals, excl = []) => headers.findIndex((h) => h && pals.some((p) => h.includes(p)) && !excl.some((x) => h.includes(x)));
      const iF = bIdx(["fecha", "date", "dia"]), iD = bIdx(["descripcion", "detalle", "concepto", "comercio", "glosa", "movimiento", "nombre"]);
      const iP = bIdx(["partida", "categoria", "rubro", "item"]), iT = bIdx(["tipo"]), iC = bIdx(["cargo", "egreso", "gasto", "debito", "salida"]);
      const iA = bIdx(["abono", "ingreso", "credito", "deposito", "entrada"]), iM = bIdx(["monto", "importe", "valor", "total"], ["saldo"]);

      excelTemporal = [];
      for (let i = headerIdx + 1; i < matriz.length; i++) {
        const row = matriz[i];
        if (!row || row.every((c) => !String(c).trim())) continue;
        const desc = String(iD >= 0 ? row[iD] : row[1] || row[0] || "Movimiento Excel").trim();
        if (/^(total|subtotal|saldo\s*(final|inicial)|resumen)/i.test(desc)) continue;

        let monto = 0, tipoDet = null;
        const vC = iC >= 0 ? parseMontoExcel(row[iC]) : 0, vA = iA >= 0 ? parseMontoExcel(row[iA]) : 0;
        if (vC !== 0) { monto = Math.abs(vC); tipoDet = "gasto"; }
        else if (vA !== 0) { monto = Math.abs(vA); tipoDet = "ingreso"; }
        else if (iM >= 0) { const r = parseMontoExcel(row[iM]); if (r < 0) tipoDet = "gasto"; monto = Math.abs(r); }
        if (iT >= 0 && row[iT]) {
          const t = normalizarTexto(row[iT]);
          if (t.includes("ingr") || t.includes("abon")) tipoDet = "ingreso";
          if (t.includes("gast") || t.includes("egre") || t.includes("carg")) tipoDet = "gasto";
        }
        if (monto <= 0) continue;

        const fecha = parseFechaExcel(iF >= 0 ? row[iF] : null), ym = fecha.slice(0, 7);
        const rawP = iP >= 0 ? String(row[iP] || "").trim() : "";
        let tipoFinal, partidaFinal, esNueva = false;
        if (rawP) {
          const enc = buscarPartidaExistente(rawP, tipoDet);
          if (enc) { partidaFinal = enc.partida; tipoFinal = tipoDet || enc.tipo; }
          else { partidaFinal = capitalizarNombre(rawP); tipoFinal = tipoDet || clasificarTexto(desc).tipo; esNueva = true; }
        } else { const cl = clasificarTexto(desc, tipoDet); tipoFinal = cl.tipo; partidaFinal = cl.partida; }

        // Detección anti-duplicado Opción A (si ya hay cuotas TC proyectadas en ese mes para esa tarjeta)
        const tieneCuotasProy = tipoFinal === "gasto" && esPartidaTarjeta(partidaFinal) &&
          generarCompromisosMes(ym).some((c) => c.modalidad === "cuota_tc" && c.partida === partidaFinal);

        excelTemporal.push({ incluir: !tieneCuotasProy, posibleDupTC: tieneCuotasProy, fecha, tipo: tipoFinal, desc, monto, partida: partidaFinal, esNuevaPartida: esNueva });
      }
      if (!excelTemporal.length) return mostrarToast("No se encontraron montos válidos");
      renderPreviewExcel(file.name);
    } catch (err) { mostrarToast("Error al leer el Excel"); }
  };
  reader.readAsArrayBuffer(file);
}

function renderPreviewExcel(nombre) {
  const ing = excelTemporal.filter((x) => x.tipo === "ingreso").reduce((s, x) => s + x.monto, 0);
  const gas = excelTemporal.filter((x) => x.tipo === "gasto").reduce((s, x) => s + x.monto, 0);
  const dups = excelTemporal.filter((x) => x.posibleDupTC).length;
  document.getElementById("excel-resumen").textContent = `"${nombre}": ${excelTemporal.length} detectados` + (dups ? ` (${dups} pago(s) TC desmarcados para evitar duplicar cuotas proyectadas).` : ".");
  document.getElementById("excel-stats").innerHTML = `
    <div class="excel-stat"><span>Ingresos</span><strong style="color:#10b981;">${formatoMoneda(ing)}</strong></div>
    <div class="excel-stat"><span>Egresos</span><strong style="color:#ef4444;">${formatoMoneda(gas)}</strong></div>
    <div class="excel-stat"><span>Movimientos</span><strong>${excelTemporal.length}</strong></div>
    <div class="excel-stat"><span>Alertas dup. TC</span><strong style="color:#ea580c;">${dups}</strong></div>
  `;
  document.getElementById("tabla-excel-preview").innerHTML = excelTemporal.map((it, i) => {
    const base = it.tipo === "ingreso" ? [...partidasIngreso] : [...partidasGasto];
    if (it.esNuevaPartida && !base.includes(it.partida)) base.unshift(it.partida);
    const opts = base.map((p) => `<option value="${p}" ${p === it.partida ? "selected" : ""}>${p}</option>`).join("");
    return `<tr>
      <td><input type="checkbox" class="chk-excel-fila" ${it.incluir ? "checked" : ""} onchange="excelTemporal[${i}].incluir = this.checked"></td>
      <td>${it.fecha}</td>
      <td><select onchange="cambiarTipoExcel(${i}, this.value)" style="min-height:32px;padding:3px 6px;font-size:0.8rem;"><option value="gasto" ${it.tipo === "gasto" ? "selected" : ""}>Egreso</option><option value="ingreso" ${it.tipo === "ingreso" ? "selected" : ""}>Ingreso</option></select></td>
      <td>${it.desc}${it.posibleDupTC ? `<div><span class="badge badge-warn">⚠️ Ya proyectado en cuotas TC</span></div>` : ""}</td>
      <td><strong>${formatoMoneda(it.monto)}</strong></td>
      <td><select onchange="excelTemporal[${i}].partida = this.value" style="min-height:32px;padding:3px 6px;font-size:0.8rem;">${opts}</select>${it.esNuevaPartida ? `<span class="badge badge-nueva">🆕</span>` : ""}</td>
    </tr>`;
  }).join("");
  document.getElementById("excel-preview-card").classList.remove("hidden");
}

window.cambiarTipoExcel = (i, t) => { excelTemporal[i].tipo = t; excelTemporal[i].partida = clasificarTexto(excelTemporal[i].desc, t).partida; excelTemporal[i].esNuevaPartida = false; renderPreviewExcel("Archivo cargado"); };

function confirmarImportacionExcel() {
  const sel = excelTemporal.filter((x) => x.incluir);
  if (!sel.length) return mostrarToast("Selecciona al menos uno");
  const af = new Set();
  sel.forEach((it, i) => {
    const p = asegurarPartida(it.partida, it.tipo).partida;
    if (it.tipo === "gasto") af.add(p);
    movimientos.push({ id: Date.now() + i, tipo: it.tipo, partida: p, fecha: it.fecha, monto: it.monto, desc: it.desc });
  });
  guardarStorage(); excelTemporal = []; document.getElementById("excel-preview-card").classList.add("hidden"); actualizarTodo();
  mostrarToast(`✅ ${sel.length} importados`); dispararAlertasPostRegistro([...af]);
}

function descargarExcelPrueba() {
  if (typeof XLSX === "undefined") return;
  const mes = document.getElementById("filtro-mes").value;
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Fecha", "Descripción", "Cargo", "Abono", "Partida"],
    [`${mes}-01`, "Sueldo mensual", "", 1850000, "Salario"],
    [`${mes}-04`, "Pago TC Santander", 145000, "", ""],
    [`${mes}-08`, "Supermercado Jumbo", 165000, "", ""],
    [`${mes}-10`, "Plan Teléfono Entel", 32000, "", ""],
    [`${mes}-12`, "Veterinaria perro", 35000, "", "Mascotas"]
  ]), "Cartola");
  XLSX.writeFile(wb, `ejemplo_cartola_${mes}.xlsx`);
}

// --- RENDERIZADO PRINCIPAL Y PROYECCIÓN DE MESES FUTUROS ---
function actualizarTodo() {
  const filtrados = obtenerMovimientosPeriodo();
  const mult = document.getElementById("filtro-tipo").value === "anio" ? 12 : 1;
  const ing = filtrados.filter((m) => m.tipo === "ingreso").reduce((s, m) => s + m.monto, 0);
  const gas = filtrados.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);

  document.getElementById("kpi-ingresos").textContent = formatoMoneda(ing);
  document.getElementById("kpi-gastos").textContent = formatoMoneda(gas);
  document.getElementById("kpi-balance").textContent = formatoMoneda(ing - gas);

  const limG = (presupuestos.global || 0) * mult;
  document.getElementById("kpi-presupuesto").textContent = limG > 0 ? `${Math.round((gas / limG) * 100)}%` : "N/A";
  document.getElementById("kpi-presupuesto-detalle").textContent = limG > 0 ? `de ${formatoMoneda(limG)}` : "Sin límite";

  actualizarOpcionesFiltroLista(filtrados);
  renderAlertas(filtrados, gas, mult);
  renderRankingGastos(filtrados, gas);
  renderTablaMovimientos(filtrados);
  renderTablaPartidas(filtrados, ing, gas);
  renderBarrasPresupuesto(filtrados, mult);
  renderGraficos(filtrados, ing, gas);
  renderConfigTarjetas();
  renderTablaCompromisos();
  renderProyeccionFutura();
}

function renderProyeccionFutura() {
  const mesBase = document.getElementById("filtro-mes").value || new Date().toISOString().slice(0, 7);
  const horizonte = parseInt(document.getElementById("proy-horizonte").value) || 12;
  const idxInicio = mesAIdx(mesBase);
  const umbral = presupuestos.umbral || 75;

  // Ingreso de referencia para meses futuros sin ingresos reales
  const ingMesBase = movimientos.filter((m) => m.tipo === "ingreso" && m.fecha.startsWith(mesBase)).reduce((s, m) => s + m.monto, 0);
  const ingRef = presupuestos.ingresoBase || ingMesBase || 0;

  const filas = [];
  for (let i = 0; i < horizonte; i++) {
    const ym = idxAMes(idxInicio + i);
    const comps = generarCompromisosMes(ym);
    const fijos = comps.filter((c) => c.modalidad === "fijo").reduce((s, c) => s + c.monto, 0);
    const creditos = comps.filter((c) => c.modalidad === "credito").reduce((s, c) => s + c.monto, 0);
    const cuotasTC = comps.filter((c) => c.modalidad === "cuota_tc").reduce((s, c) => s + c.monto, 0);
    const otros = movimientos.filter((m) => m.tipo === "gasto" && m.fecha.startsWith(ym)).reduce((s, m) => s + m.monto, 0);
    const ingMes = movimientos.filter((m) => m.tipo === "ingreso" && m.fecha.startsWith(ym)).reduce((s, m) => s + m.monto, 0) || ingRef;
    const totalComp = fijos + creditos + cuotasTC + otros;

    const detalleTC = {};
    comps.filter((c) => c.modalidad === "cuota_tc").forEach((c) => (detalleTC[c.partida.replace("Tarjeta de Crédito ", "TC ")] = (detalleTC[c.partida.replace("Tarjeta de Crédito ", "TC ")] || 0) + c.monto));
    filas.push({ ym, fijos, creditos, cuotasTC, otros, totalComp, ingMes, saldo: ingMes - totalComp, detalleTC });
  }

  // Tabla proyección
  document.getElementById("tabla-proyeccion").innerHTML = filas.map((f) => {
    const baseLim = presupuestos.global || f.ingMes;
    const pct = baseLim > 0 ? Math.round((f.totalComp / baseLim) * 100) : 0;
    const estado = !baseLim ? `<span class="badge badge-partida">—</span>`
      : pct >= 100 || (f.ingMes > 0 && f.saldo < 0) ? `<span class="badge badge-gasto">🔴 ${pct}%</span>`
      : pct >= umbral ? `<span class="badge badge-warn">🟡 ${pct}%</span>`
      : `<span class="badge badge-ingreso">🟢 ${pct}%</span>`;
    const tcSub = Object.entries(f.detalleTC).map(([k, v]) => `${k}: ${formatoMoneda(v)}`).join(" · ");
    return `<tr>
      <td><strong>${nombreMesCorto(f.ym)}</strong></td>
      <td>${formatoMoneda(f.fijos)}</td>
      <td>${formatoMoneda(f.creditos)}</td>
      <td><strong>${formatoMoneda(f.cuotasTC)}</strong>${tcSub ? `<div style="font-size:0.72rem;color:#64748b;">${tcSub}</div>` : ""}</td>
      <td><strong>${formatoMoneda(f.totalComp)}</strong></td>
      <td style="color:${f.saldo < 0 ? "#ef4444" : "#10b981"};font-weight:600;">${f.ingMes > 0 ? formatoMoneda(f.saldo) : "Define ingreso"}</td>
      <td>${estado}</td>
      <td><button class="btn btn-outline btn-sm" onclick="irAMesFuturo('${f.ym}')">Ver</button></td>
    </tr>`;
  }).join("");

  // Hitos de liberación de flujo en el horizonte
  const hitos = [];
  compromisos.forEach((c) => {
    if (c.modalidad === "fijo") return;
    let idxFin = c.modalidad === "cuota_tc" ? mesAIdx(c.mesPrimeraCuota) + c.totalCuotas - 1 : mesAIdx(c.mesReferencia) + (c.totalCuotas - c.cuotaActual);
    if (idxFin >= idxInicio && idxFin < idxInicio + horizonte) {
      hitos.push({ idxFin, texto: `🎉 En <strong>${nombreMesCorto(idxAMes(idxFin))}</strong> terminas <strong>"${c.desc}"</strong> y desde el mes siguiente liberas <strong>${formatoMoneda(c.monto)}/mes</strong>.` });
    }
  });
  document.getElementById("proy-hitos").innerHTML = hitos.sort((a, b) => a.idxFin - b.idxFin).map((h) => `<div class="hito-chip">${h.texto}</div>`).join("");

  // Gráfico apilado de carga futura
  if (typeof Chart === "undefined") return;
  if (chartProyeccion) chartProyeccion.destroy();
  chartProyeccion = new Chart(document.getElementById("chart-proyeccion").getContext("2d"), {
    type: "bar",
    data: {
      labels: filas.map((f) => nombreMesCorto(f.ym)),
      datasets: [
        { label: "Fijos", data: filas.map((f) => f.fijos), backgroundColor: "#64748b" },
        { label: "Créditos", data: filas.map((f) => f.creditos), backgroundColor: "#f59e0b" },
        { label: "Cuotas TC", data: filas.map((f) => f.cuotasTC), backgroundColor: "#ef4444" },
        { label: "Otros del mes", data: filas.map((f) => f.otros), backgroundColor: "#2563eb" }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { x: { stacked: true }, y: { stacked: true } } }
  });
}

function renderConfigTarjetas() {
  const tarjetas = obtenerPartidasTarjeta();
  document.getElementById("lista-config-tarjetas").innerHTML = tarjetas.map((t, i) => {
    const cfg = configTarjetas[t] || { diaCorte: 15, desfasePago: 1 };
    return `<div class="tarjeta-card">
      <strong>💳 ${t}</strong>
      <div class="tarjeta-row">
        <div class="form-field"><label>Día de corte</label><input type="number" id="tc-corte-${i}" min="1" max="31" value="${cfg.diaCorte}"></div>
        <div class="form-field"><label>Cuándo se paga</label>
          <select id="tc-desfase-${i}">
            <option value="0" ${cfg.desfasePago == 0 ? "selected" : ""}>Fin del mismo mes del corte</option>
            <option value="1" ${cfg.desfasePago == 1 ? "selected" : ""}>Mes siguiente al corte</option>
          </select>
        </div>
      </div>
    </div>`;
  }).join("");
}

function renderTablaCompromisos() {
  const tbody = document.getElementById("tabla-compromisos");
  if (!compromisos.length) return (tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;">Aún no registras gastos fijos, créditos ni compras en cuotas.</td></tr>`);
  tbody.innerHTML = compromisos.map((c) => {
    let badge = "", vig = "";
    if (c.modalidad === "fijo") { badge = `<span class="badge badge-partida">📌 Fijo</span>`; vig = `Desde ${nombreMesCorto(c.mesInicio)}`; }
    else if (c.modalidad === "credito") {
      badge = `<span class="badge badge-warn">🏦 Crédito</span>`;
      const fin = idxAMes(mesAIdx(c.mesReferencia) + (c.totalCuotas - c.cuotaActual));
      vig = `${c.totalCuotas} cuotas (hasta ${nombreMesCorto(fin)})`;
    } else {
      badge = `<span class="badge badge-proy">💳 Cuota TC</span>`;
      const fin = idxAMes(mesAIdx(c.mesPrimeraCuota) + c.totalCuotas - 1);
      vig = `${c.totalCuotas}x (${nombreMesCorto(c.mesPrimeraCuota)} → ${nombreMesCorto(fin)})`;
    }
    return `<tr><td>${badge}</td><td><strong>${c.desc}</strong></td><td>${c.partida}</td><td><strong>${formatoMoneda(c.monto)}</strong></td><td>${vig}</td><td><button class="btn btn-danger btn-sm" onclick="eliminarCompromiso(${c.id})">✕</button></td></tr>`;
  }).join("");
}

window.eliminarCompromiso = (id) => {
  if (!confirm("¿Eliminar este compromiso de todos los meses?")) return;
  compromisos = compromisos.filter((c) => c.id !== id);
  guardarStorage(); actualizarTodo(); mostrarToast("🗑️ Compromiso eliminado");
};

window.togglePagoCompromiso = (compId, ym) => {
  const k = `${compId}_${ym}`;
  pagosCompromisos[k] = pagosCompromisos[k] === "pagado" ? "" : "pagado";
  if (!pagosCompromisos[k]) delete pagosCompromisos[k];
  guardarStorage(); actualizarTodo();
};

window.omitirCompromisoMes = (compId, ym) => {
  if (!confirm(`¿Omitir esta cuota/fijo solo en ${nombreMesCorto(ym)}?`)) return;
  pagosCompromisos[`${compId}_${ym}`] = "omitido";
  guardarStorage(); actualizarTodo(); mostrarToast("Omitido solo este mes");
};

// --- RESTO DE VISTAS (RANKING, LISTA, TABLAS, GRÁFICOS, CATÁLOGOS) ---
function refrescarCatalogosPartidas() {
  actualizarSelectPartidas();
  renderInputsPresupuesto();
  document.getElementById("lista-partidas-gasto").innerHTML = partidasGasto.map((p, i) => `<span class="regla-chip">${p}${p !== "Otros Gastos" ? `<button onclick="eliminarPartida('gasto',${i})">✕</button>` : ""}</span>`).join("");
  document.getElementById("lista-partidas-ingreso").innerHTML = partidasIngreso.map((p, i) => `<span class="regla-chip">${p}${p !== "Otros Ingresos" ? `<button onclick="eliminarPartida('ingreso',${i})">✕</button>` : ""}</span>`).join("");
  const selR = document.getElementById("regla-partida"), prev = selR.value;
  selR.innerHTML = [...partidasGasto, ...partidasIngreso].map((p) => `<option value="${p}">${p}</option>`).join("");
  if (prev) selR.value = prev;
  cambiarModalidadCompromiso(document.getElementById("comp-modalidad").value);
}

function actualizarSelectPartidas() {
  const l = document.getElementById("mov-tipo").value === "gasto" ? partidasGasto : partidasIngreso;
  document.getElementById("mov-partida").innerHTML = l.map((p) => `<option value="${p}">${p}</option>`).join("") + `<option value="__NUEVA__">➕ Crear nueva partida...</option>`;
}

function actualizarSelectPartidasModal(tipo, actual = "") {
  const l = tipo === "gasto" ? [...partidasGasto] : [...partidasIngreso];
  if (actual && !l.includes(actual)) l.unshift(actual);
  const s = document.getElementById("edit-partida");
  s.innerHTML = l.map((p) => `<option value="${p}">${p}</option>`).join("") + `<option value="__NUEVA__">➕ Crear nueva partida...</option>`;
  if (actual) s.value = actual;
}

window.abrirModalEditar = (id) => {
  const m = movimientos.find((x) => x.id === id); if (!m) return;
  document.getElementById("edit-id").value = m.id; document.getElementById("edit-desc").value = m.desc;
  document.getElementById("edit-tipo").value = m.tipo; document.getElementById("edit-fecha").value = m.fecha;
  document.getElementById("edit-monto").value = m.monto; document.getElementById("edit-aprender-regla").checked = true;
  document.getElementById("edit-nueva-partida-wrap").classList.add("hidden"); actualizarSelectPartidasModal(m.tipo, m.partida);
  document.getElementById("edit-modal").classList.remove("hidden");
};

function renderInputsPresupuesto() {
  document.getElementById("pres-global").value = presupuestos.global || "";
  document.getElementById("pres-umbral").value = presupuestos.umbral || 75;
  document.getElementById("lista-inputs-presupuesto").innerHTML = partidasGasto.map((p, i) => `<div class="form-field"><label for="pres-gasto-${i}">${p} ($)</label><input type="number" id="pres-gasto-${i}" min="0" value="${presupuestos.partidas[p] || ""}" placeholder="Sin límite"></div>`).join("");
}

window.eliminarPartida = (tipo, i) => {
  const l = tipo === "gasto" ? partidasGasto : partidasIngreso;
  if (!confirm(`¿Quitar "${l[i]}" del catálogo?`)) return;
  l.splice(i, 1); guardarStorage(); refrescarCatalogosPartidas(); actualizarTodo();
};

function renderReglasUsuario() {
  const e = Object.entries(reglasUsuario);
  document.getElementById("lista-reglas").innerHTML = e.length
    ? e.map(([k, v], i) => `<span class="regla-chip"><strong>"${k}"</strong> → ${v}<button onclick="eliminarReglaPorIndice(${i})">✕</button></span>`).join("")
    : `<p class="helper-text">Reconocimiento automático integrado para bancos, tarjetas, créditos, seguros y comercios.</p>`;
}
window.eliminarReglaPorIndice = (i) => { const k = Object.keys(reglasUsuario)[i]; if (k !== undefined) { delete reglasUsuario[k]; guardarStorage(); renderReglasUsuario(); } };

function actualizarOpcionesFiltroLista(filtrados) {
  const sel = document.getElementById("filtro-lista-partida"), prev = sel.value, c = {};
  filtrados.forEach((m) => (c[m.partida] = (c[m.partida] || 0) + 1));
  const todas = [...new Set([...Object.keys(c), ...partidasGasto, ...partidasIngreso])].sort((a, b) => (c[b] || 0) - (c[a] || 0));
  sel.innerHTML = `<option value="__TODAS__">Todas (${filtrados.length})</option>` + todas.map((p) => `<option value="${p}">${p}${c[p] ? ` (${c[p]})` : ""}</option>`).join("");
  sel.value = [...sel.options].some((o) => o.value === prev) ? prev : "__TODAS__";
}

function obtenerMovimientosFiltradosLista(f) {
  const p = document.getElementById("filtro-lista-partida").value, t = document.getElementById("filtro-lista-tipo").value, q = normalizarTexto(document.getElementById("filtro-lista-texto").value);
  return f.filter((m) => (p === "__TODAS__" || m.partida === p) && (t === "todos" || m.tipo === t) && (!q || normalizarTexto(`${m.desc} ${m.partida}`).includes(q)));
}

function renderRankingGastos(filtrados, totalGastos) {
  const bEl = document.getElementById("resumen-bloques-gasto"), lEl = document.getElementById("ranking-gastos");
  const gas = filtrados.filter((m) => m.tipo === "gasto");
  if (!gas.length) { bEl.innerHTML = ""; lEl.innerHTML = `<p class="helper-text">Sin gastos en este periodo.</p>`; return; }
  const sum = (fn) => gas.filter(fn).reduce((s, m) => s + m.monto, 0), pct = (v) => (totalGastos ? Math.round((v / totalGastos) * 100) : 0);
  const tTC = sum((m) => esPartidaTarjeta(m.partida)), tViv = sum((m) => ["credito hipotecario", "vivienda"].includes(normalizarTexto(m.partida))), tCred = sum((m) => ["creditos", "seguros"].includes(normalizarTexto(m.partida)));
  bEl.innerHTML = `
    <div class="bloque-pill"><span>💳 Tarjetas de Crédito</span><strong>${formatoMoneda(tTC)}</strong><small>${pct(tTC)}% del gasto</small></div>
    <div class="bloque-pill"><span>🏠 Hipotecario + Vivienda</span><strong>${formatoMoneda(tViv)}</strong><small>${pct(tViv)}% del gasto</small></div>
    <div class="bloque-pill"><span>🏦 Créditos + Seguros</span><strong>${formatoMoneda(tCred)}</strong><small>${pct(tCred)}% del gasto</small></div>
  `;
  const mapa = {};
  gas.forEach((m) => { if (!mapa[m.partida]) mapa[m.partida] = { p: m.partida, t: 0, c: 0 }; mapa[m.partida].t += m.monto; mapa[m.partida].c++; });
  const rank = Object.values(mapa).sort((a, b) => b.t - a.t), max = rank[0].t || 1;
  lEl.innerHTML = rank.map((r, i) => `
    <div class="ranking-item">
      <div class="ranking-top">
        <div class="ranking-left"><span class="rank-num ${i < 3 ? `top${i + 1}` : ""}">#${i + 1}</span><strong>${r.p}</strong><span class="ranking-meta">(${r.c})</span></div>
        <div class="ranking-right"><strong>${formatoMoneda(r.t)}</strong><span class="ranking-meta">${((r.t / totalGastos) * 100).toFixed(1)}%</span><button class="btn btn-outline btn-sm" onclick="verPartidaEnLista('${r.p.replace(/'/g, "\\'")}')">Ver</button></div>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${Math.round((r.t / max) * 100)}%;background:${["#ef4444","#ea580c","#f59e0b"][i] || "#2563eb"};"></div></div>
    </div>
  `).join("");
}

function renderAlertas(f, gas, mult) {
  const box = document.getElementById("alertas-container"), badge = document.getElementById("badge-alertas");
  const alertas = obtenerAlertasActivas(f, gas, mult);
  badge.textContent = alertas.length; badge.classList.toggle("hidden", !alertas.length);
  box.classList.toggle("hidden", !alertas.length);
  box.innerHTML = alertas.map((a, i) => `<div class="alerta-item alerta-${a.nivel}"><div class="alerta-detalle"><strong>${a.titulo}</strong><span class="alerta-sub">${a.detalle}</span></div><button class="btn btn-whatsapp btn-sm" onclick="enviarAlertaIndividualWA(${i})">📲 WA</button></div>`).join("");
}
window.enviarAlertaIndividualWA = (i) => {
  const f = obtenerMovimientosPeriodo(), a = obtenerAlertasActivas(f, f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0), document.getElementById("filtro-tipo").value === "anio" ? 12 : 1)[i];
  if (a) enviarMensajeDirectoWA(`${a.titulo}\n${a.detalle}`);
};

function renderTablaMovimientos(fPeriodo) {
  const tbody = document.getElementById("tabla-movimientos"), lote = document.getElementById("acciones-lote-partida");
  const partSel = document.getElementById("filtro-lista-partida").value, vis = obtenerMovimientosFiltradosLista(fPeriodo);
  const realesVis = vis.filter((m) => !m.esProyectado);

  if (partSel !== "__TODAS__" && realesVis.length) {
    document.getElementById("lote-info-texto").textContent = `"${partSel}": ${realesVis.length} real(es) (${formatoMoneda(realesVis.reduce((s, m) => s + m.monto, 0))})`;
    document.getElementById("select-reasignar-destino").innerHTML = [...new Set([...partidasGasto, ...partidasIngreso])].filter((p) => p !== partSel).map((p) => `<option value="${p}">${p}</option>`).join("");
    lote.classList.remove("hidden");
  } else lote.classList.add("hidden");

  if (!vis.length) return (tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;">Sin movimientos para este filtro.</td></tr>`);
  tbody.innerHTML = [...vis].sort((a, b) => b.fecha.localeCompare(a.fecha)).map((m) => {
    const acciones = m.esProyectado
      ? `<button class="btn ${m.pagado ? "btn-success" : "btn-outline"} btn-sm" onclick="togglePagoCompromiso(${m.compromisoId},'${m.mesKey}')">${m.pagado ? "✅ Pagado" : "⏳ Pagar"}</button><button class="btn btn-outline btn-sm" onclick="omitirCompromisoMes(${m.compromisoId},'${m.mesKey}')" title="Omitir este mes">✕</button>`
      : `<button class="btn btn-outline btn-sm" onclick="abrirModalEditar(${m.id})">✏️</button><button class="btn btn-danger btn-sm" onclick="eliminarMovimiento(${m.id})">✕</button>`;
    const badge = m.esProyectado ? `<span class="badge badge-proy">${m.modalidad === "fijo" ? "📌 Fijo" : m.modalidad === "credito" ? "🏦 Créd." : "💳 TC"}</span>` : `<span class="badge badge-${m.tipo}">${m.tipo === "gasto" ? "Egreso" : "Ingreso"}</span>`;
    return `<tr class="${m.esProyectado ? "fila-proyectada" : ""}"><td>${m.fecha.slice(5)}</td><td>${badge}</td><td>${m.partida}</td><td>${m.desc}</td><td><strong>${formatoMoneda(m.monto)}</strong></td><td><div class="acciones-fila">${acciones}</div></td></tr>`;
  }).join("");
}

window.eliminarMovimiento = (id) => { movimientos = movimientos.filter((m) => m.id !== id); guardarStorage(); actualizarTodo(); mostrarToast("Eliminado"); };

function renderTablaPartidas(f, ing, gas) {
  const tb = document.getElementById("tabla-partidas"), mapa = {};
  f.forEach((m) => { const k = `${m.tipo}-${m.partida}`; if (!mapa[k]) mapa[k] = { p: m.partida, t: m.tipo, c: 0, tot: 0 }; mapa[k].c++; mapa[k].tot += m.monto; });
  const rows = Object.values(mapa).sort((a, b) => b.tot - a.tot);
  tb.innerHTML = rows.length ? rows.map((r) => `<tr><td><strong>${r.p}</strong></td><td><span class="badge badge-${r.t}">${r.t === "gasto" ? "Egreso" : "Ingreso"}</span></td><td>${r.c}</td><td>${formatoMoneda(r.tot)}</td><td>${(r.t === "ingreso" ? ing : gas) > 0 ? ((r.tot / (r.t === "ingreso" ? ing : gas)) * 100).toFixed(0) : 0}%</td><td><button class="btn btn-outline btn-sm" onclick="verPartidaEnLista('${r.p.replace(/'/g, "\\'")}')">Ver</button></td></tr>`).join("") : `<tr><td colspan="6" style="text-align:center;color:#64748b;">Sin datos.</td></tr>`;
}

function renderBarrasPresupuesto(f, mult) {
  const el = document.getElementById("barras-presupuesto"), u = presupuestos.umbral || 75;
  const items = partidasGasto.filter((p) => (presupuestos.partidas[p] || 0) > 0);
  if (!items.length) return (el.innerHTML = `<p class="helper-text">Define límites arriba.</p>`);
  el.innerHTML = items.map((p) => {
    const lim = presupuestos.partidas[p] * mult, g = f.filter((m) => m.tipo === "gasto" && m.partida === p).reduce((s, m) => s + m.monto, 0);
    const pct = Math.round((g / lim) * 100), rest = lim - g, col = pct >= 100 ? "#ef4444" : pct >= 90 ? "#ea580c" : pct >= u ? "#f59e0b" : "#10b981";
    return `<div><div class="bar-item-header"><strong>${p}</strong><span>${formatoMoneda(g)} / ${formatoMoneda(lim)} (${pct}% · ${rest >= 0 ? `Quedan ${formatoMoneda(rest)}` : `Excedido ${formatoMoneda(Math.abs(rest))}`})</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.min(pct, 100)}%;background:${col};"></div></div></div>`;
  }).join("");
}

function renderGraficos(f, ing, gas) {
  if (typeof Chart === "undefined") return;
  const gp = {}; f.filter((m) => m.tipo === "gasto").forEach((m) => (gp[m.partida] = (gp[m.partida] || 0) + m.monto));
  if (chartPartidas) chartPartidas.destroy();
  chartPartidas = new Chart(document.getElementById("chart-partidas").getContext("2d"), {
    type: "doughnut", data: { labels: Object.keys(gp), datasets: [{ data: Object.values(gp), backgroundColor: ["#2563eb","#ef4444","#f59e0b","#10b981","#8b5cf6","#ec4899","#14b8a6","#ea580c","#0ea5e9","#6366f1","#84cc16","#64748b"] }] },
    options: { responsive: true, maintainAspectRatio: false }
  });
  if (chartComparativa) chartComparativa.destroy();
  chartComparativa = new Chart(document.getElementById("chart-comparativa").getContext("2d"), {
    type: "bar", data: { labels: ["Ingresos", "Egresos"], datasets: [{ data: [ing, gas], backgroundColor: ["#10b981", "#ef4444"], borderRadius: 8 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });
}

function actualizarTextosAjustes() {
  const nEl = document.getElementById("estado-notif-texto");
  nEl.textContent = !("Notification" in window) ? "Navegador sin notificaciones nativas." : Notification.permission === "granted" ? "✅ Notificaciones activadas." : "Activa las notificaciones para avisos de presupuesto.";
  const sEl = document.getElementById("estado-seguridad-texto");
  if (!seguridad.activo) sEl.textContent = "Estado: Sin bloqueo activo.";
  else sEl.textContent = `Estado: Protegido (${[seguridad.patron && "Patrón", seguridad.faceIdCred && "Face ID"].filter(Boolean).join(" + ")}).`;
}

// --- WHATSAPP, DEMO Y CSV ---
window.enviarMensajeDirectoWA = (msg) => window.open(configWA.numero ? `https://wa.me/${configWA.numero}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");

function enviarInformeWhatsApp() {
  const f = obtenerMovimientosPeriodo(), ing = f.filter((m) => m.tipo === "ingreso").reduce((s, m) => s + m.monto, 0), gas = f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
  let msg = `📊 *INFORME* (${document.getElementById("periodo-label").textContent})\n✅ Ingresos: ${formatoMoneda(ing)}\n❌ Egresos+Cuotas: ${formatoMoneda(gas)}\n💰 Balance: ${formatoMoneda(ing - gas)}\n\n*Por Partida:*\n`;
  const mapa = {}; f.filter((m) => m.tipo === "gasto").forEach((m) => (mapa[m.partida] = (mapa[m.partida] || 0) + m.monto));
  Object.entries(mapa).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => (msg += `• ${k}: ${formatoMoneda(v)}\n`));
  enviarMensajeDirectoWA(msg);
}

function enviarAlertasWhatsApp() {
  const f = obtenerMovimientosPeriodo(), a = obtenerAlertasActivas(f, f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0), document.getElementById("filtro-tipo").value === "anio" ? 12 : 1);
  if (!a.length) return mostrarToast("No tienes alertas activas");
  enviarMensajeDirectoWA("🚨 *ALERTAS DE PRESUPUESTO*\n\n" + a.map((x) => `${x.titulo}\n${x.detalle}`).join("\n\n"));
}

function cargarDatosEjemplo() {
  const mes = document.getElementById("filtro-mes").value;
  movimientos = [
    { id: 1, tipo: "ingreso", partida: "Salario", fecha: `${mes}-01`, monto: 1950000, desc: "Sueldo mensual" },
    { id: 2, tipo: "gasto", partida: "Alimentación", fecha: `${mes}-06`, monto: 185000, desc: "Supermercado Jumbo" }
  ];
  const compraDespuesCorte = calcularPrimeraCuotaTC(`${mes}-20`, "Tarjeta de Crédito Santander").mesPago;
  const compraAntesCorte = calcularPrimeraCuotaTC(`${mes}-10`, "Tarjeta de Crédito CMR").mesPago;
  compromisos = [
    { id: 101, modalidad: "fijo", desc: "Dividendo Hipotecario", partida: "Crédito Hipotecario", monto: 460000, mesInicio: mes, diaPago: 5, activo: true },
    { id: 102, modalidad: "fijo", desc: "Plan Entel + Internet", partida: "Teléfono e Internet", monto: 48000, mesInicio: mes, diaPago: 10, activo: true },
    { id: 103, modalidad: "fijo", desc: "Seguro Auto y Vida", partida: "Seguros", monto: 55000, mesInicio: mes, diaPago: 12, activo: true },
    { id: 104, modalidad: "credito", desc: "Crédito de Consumo", partida: "Créditos", monto: 215000, totalCuotas: 60, cuotaActual: 14, mesReferencia: mes, diaPago: 5, activo: true },
    { id: 105, modalidad: "cuota_tc", desc: "Compra día 20 (Notebook)", partida: "Tarjeta de Crédito Santander", fechaCompra: `${mes}-20`, montoTotal: 360000, totalCuotas: 6, monto: 60000, mesPrimeraCuota: compraDespuesCorte, activo: true },
    { id: 106, modalidad: "cuota_tc", desc: "Neumáticos Auto", partida: "Tarjeta de Crédito CMR", fechaCompra: `${mes}-10`, montoTotal: 270000, totalCuotas: 3, monto: 90000, mesPrimeraCuota: compraAntesCorte, activo: true }
  ];
  presupuestos = { global: 1500000, umbral: 75, ingresoBase: 1950000, partidas: { "Crédito Hipotecario": 460000, "Créditos": 220000, "Tarjeta de Crédito Santander": 100000, "Tarjeta de Crédito CMR": 100000, "Alimentación": 200000 } };
  document.getElementById("proy-ingreso-base").value = 1950000;
  guardarStorage(); renderInputsPresupuesto(); actualizarTodo();
  mostrarToast("⚡ Demo cargada: revisa 📅 Cuotas para ver tu proyección a 12 meses");
}

function exportarCSV() {
  const f = obtenerMovimientosPeriodo();
  if (!f.length) return mostrarToast("No hay datos");
  let csv = "Fecha,Tipo,Origen,Partida,Descripcion,Monto\n";
  f.forEach((m) => (csv += `${m.fecha},${m.tipo},${m.esProyectado ? "Proyectado" : "Real"},"${m.partida}","${m.desc}",${m.monto}\n`));
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  a.download = "informe_finanzas.csv";
  a.click();
}
// FIN DE SCRIPT.JS

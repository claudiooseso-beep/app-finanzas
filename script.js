// --- PARTIDAS Y DICCIONARIO DE RECONOCIMIENTO AUTOMÁTICO ---
const PARTIDAS_GASTO = [
  "Alimentación", "Vivienda", "Transporte", "Servicios Básicos",
  "Salud", "Entretenimiento", "Educación", "Compras y Ropa", "Otros Gastos"
];

const PARTIDAS_INGRESO = [
  "Salario", "Freelance", "Inversiones", "Ventas", "Otros Ingresos"
];

const DICCIONARIO_BASE = {
  "Alimentación": ["supermercado", "lider", "jumbo", "unimarc", "santa isabel", "acuenta", "tottus", "pan", "panaderia", "almuerzo", "cena", "desayuno", "restaurant", "restaurante", "cafe", "cafeteria", "comida", "pedidosya", "ubereats", "rappi", "verduleria", "carniceria", "sushi", "pizza", "hamburguesa", "mercado", "feria"],
  "Vivienda": ["arriendo", "alquiler", "dividendo", "hipoteca", "gastos comunes", "condominio", "ferreteria", "sodimac", "easy", "hogar"],
  "Transporte": ["uber", "didi", "cabify", "taxi", "metro", "bip", "micro", "bus", "pasaje", "bencina", "combustible", "copec", "shell", "petrobras", "aramco", "estacionamiento", "peaje", "tag", "mecanico", "auto"],
  "Servicios Básicos": ["luz", "electricidad", "enel", "cge", "agua", "essbio", "aguas andinas", "gas", "lipigas", "abastible", "gasco", "metrogas", "internet", "wifi", "celular", "plan", "entel", "movistar", "wom", "claro", "vtr", "mundo", "gtd"],
  "Salud": ["farmacia", "cruz verde", "salcobrand", "ahumada", "simi", "remedio", "medicamento", "doctor", "medico", "consulta", "clinica", "hospital", "dentista", "examen", "isapre", "fonasa", "optica"],
  "Entretenimiento": ["cine", "netflix", "spotify", "disney", "hbo", "max", "prime", "youtube", "bar", "pub", "salida", "fiesta", "concierto", "juego", "steam", "playstation", "xbox", "vacaciones", "viaje", "hotel"],
  "Educación": ["universidad", "colegio", "instituto", "curso", "matricula", "mensualidad", "libro", "cuaderno", "libreria", "udemy", "clases"],
  "Compras y Ropa": ["ropa", "zapatillas", "zapatos", "falabella", "paris", "ripley", "h&m", "zara", "mercadolibre", "amazon", "aliexpress", "shein", "mall", "tienda", "regalo"],
  "Salario": ["sueldo", "salario", "nomina", "remuneracion", "quincena", "aguinaldo"],
  "Freelance": ["freelance", "honorarios", "boleta", "proyecto", "asesoria", "servicio prestado"],
  "Inversiones": ["dividendo ganado", "interes", "deposito a plazo", "acciones", "cripto", "rentabilidad"],
  "Ventas": ["venta", "vendi", "cliente", "cobro"]
};

const PALABRAS_INGRESO = ["sueldo", "salario", "me pagaron", "pago recibido", "abono", "ingreso", "freelance", "vendi", "venta", "bono", "reembolso", "transferencia recibida", "honorarios"];

// --- ESTADO PERSISTENTE ---
let movimientos = JSON.parse(localStorage.getItem("fin_movimientos")) || [];
let presupuestos = JSON.parse(localStorage.getItem("fin_presupuestos")) || { global: 0, umbral: 80, partidas: {} };
let reglasUsuario = JSON.parse(localStorage.getItem("fin_reglas")) || {};
let configWA = JSON.parse(localStorage.getItem("fin_wa")) || { numero: "" };
let seguridad = JSON.parse(localStorage.getItem("fin_seguridad")) || { activo: false, patron: null, faceIdCred: null };

let excelTemporal = [];
let chartPartidas = null;
let chartComparativa = null;

// --- VARIABLES DEL PATRÓN TÁCTIL ---
let modoBloqueo = "unlock"; // "unlock" | "setup1" | "setup2"
let patronTemporalSetup = "";
let dibujandoPatron = false;
let puntosSeleccionados = [];

// --- UTILIDADES ---
const formatoMoneda = (valor) => "$" + Math.round(valor).toLocaleString("es-CL");

const normalizarTexto = (txt) =>
  String(txt || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const mostrarToast = (msg) => {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3500);
};

const bufferToBase64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const base64ToBuffer = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

// --- SISTEMA DE SEGURIDAD (FACE ID + PATRÓN) ---
function iniciarPantallaBloqueo(forzarSetup = false) {
  const lockScreen = document.getElementById("lock-screen");
  const title = document.getElementById("lock-title");
  const subtitle = document.getElementById("lock-subtitle");
  const btnFaceId = document.getElementById("btn-faceid-unlock");
  const btnSkip = document.getElementById("btn-skip-setup");
  const err = document.getElementById("lock-error");

  err.textContent = "";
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
    // Primera vez: invitar a crear patrón o entrar directo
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

  // Modo desbloqueo normal
  modoBloqueo = "unlock";
  title.textContent = "App Bloqueada";
  subtitle.textContent = seguridad.patron ? "Dibuja tu patrón o usa Face ID" : "Usa Face ID / Huella para entrar";
  btnSkip.classList.add("hidden");
  btnFaceId.classList.toggle("hidden", !seguridad.faceIdCred);
  lockScreen.classList.remove("hidden");
}

function configurarEventosPatron() {
  const wrapper = document.getElementById("pattern-wrapper");

  const obtenerPuntoEnCoordenada = (x, y) => {
    const el = document.elementFromPoint(x, y);
    if (!el) return null;
    const dot = el.closest(".pattern-dot");
    return dot ? parseInt(dot.dataset.index) : null;
  };

  const iniciarTrazo = (x, y) => {
    dibujandoPatron = true;
    puntosSeleccionados = [];
    document.getElementById("lock-error").textContent = "";
    limpiarPatronVisual();
    const idx = obtenerPuntoEnCoordenada(x, y);
    if (idx !== null) agregarPuntoPatron(idx);
  };

  const moverTrazo = (x, y) => {
    if (!dibujandoPatron) return;
    const idx = obtenerPuntoEnCoordenada(x, y);
    if (idx !== null && !puntosSeleccionados.includes(idx)) {
      agregarPuntoPatron(idx);
    }
  };

  const finalizarTrazo = () => {
    if (!dibujandoPatron) return;
    dibujandoPatron = false;
    if (puntosSeleccionados.length > 0) {
      evaluarPatron(puntosSeleccionados.join("-"));
    }
  };

  // Eventos táctiles (iPhone / Android)
  wrapper.addEventListener("touchstart", (e) => {
    e.preventDefault();
    const t = e.touches[0];
    iniciarTrazo(t.clientX, t.clientY);
  }, { passive: false });

  wrapper.addEventListener("touchmove", (e) => {
    e.preventDefault();
    const t = e.touches[0];
    moverTrazo(t.clientX, t.clientY);
  }, { passive: false });

  wrapper.addEventListener("touchend", finalizarTrazo);

  // Eventos de mouse (PC)
  wrapper.addEventListener("mousedown", (e) => iniciarTrazo(e.clientX, e.clientY));
  window.addEventListener("mousemove", (e) => moverTrazo(e.clientX, e.clientY));
  window.addEventListener("mouseup", finalizarTrazo);
}

function agregarPuntoPatron(idx) {
  puntosSeleccionados.push(idx);
  const dot = document.querySelector(`.pattern-dot[data-index="${idx}"]`);
  if (dot) dot.classList.add("active");
  if (navigator.vibrate) navigator.vibrate(15);
  dibujarLineasPatron();
}

function dibujarLineasPatron(esError = false) {
  const svg = document.getElementById("pattern-svg");
  const wrapperRect = document.getElementById("pattern-wrapper").getBoundingClientRect();
  svg.innerHTML = "";

  const color = esError ? "#ef4444" : "#2563eb";
  for (let i = 0; i < puntosSeleccionados.length - 1; i++) {
    const d1 = document.querySelector(`.pattern-dot[data-index="${puntosSeleccionados[i]}"]`).getBoundingClientRect();
    const d2 = document.querySelector(`.pattern-dot[data-index="${puntosSeleccionados[i + 1]}"]`).getBoundingClientRect();

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", d1.left + d1.width / 2 - wrapperRect.left);
    line.setAttribute("y1", d1.top + d1.height / 2 - wrapperRect.top);
    line.setAttribute("x2", d2.left + d2.width / 2 - wrapperRect.left);
    line.setAttribute("y2", d2.top + d2.height / 2 - wrapperRect.top);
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

function mostrarErrorPatron(mensaje) {
  document.getElementById("lock-error").textContent = mensaje;
  document.querySelectorAll(".pattern-dot.active").forEach((d) => d.classList.add("error"));
  dibujarLineasPatron(true);
  setTimeout(limpiarPatronVisual, 700);
}

function evaluarPatron(patronStr) {
  const err = document.getElementById("lock-error");
  const title = document.getElementById("lock-title");
  const subtitle = document.getElementById("lock-subtitle");

  if (modoBloqueo === "setup1") {
    if (puntosSeleccionados.length < 4) {
      mostrarErrorPatron("Une al menos 4 puntos");
      return;
    }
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
    mostrarToast("✅ Patrón guardado. Puedes activar Face ID en Ajustes");
    return;
  }

  // Modo unlock
  if (patronStr === seguridad.patron) {
    document.getElementById("lock-screen").classList.add("hidden");
    limpiarPatronVisual();
  } else {
    mostrarErrorPatron("Patrón incorrecto");
  }
}

// --- FACE ID / TOUCH ID / HUELLA (WebAuthn API) ---
async function activarFaceID() {
  if (!window.PublicKeyCredential) {
    mostrarToast("Tu navegador no soporta Face ID / Huella");
    return;
  }

  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const userId = crypto.getRandomValues(new Uint8Array(16));

    const cred = await navigator.credentials.create({
      publicKey: {
        challenge,
        rp: { name: "App Finanzas", id: window.location.hostname },
        user: { id: userId, name: "usuario@finanzas", displayName: "Usuario Finanzas" },
        pubKeyCredParams: [
          { alg: -7, type: "public-key" },
          { alg: -257, type: "public-key" }
        ],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "required"
        },
        timeout: 60000
      }
    });

    seguridad.activo = true;
    seguridad.faceIdCred = bufferToBase64(cred.rawId);
    localStorage.setItem("fin_seguridad_preguntado", "1");
    guardarStorage();
    actualizarTextoSeguridad();
    mostrarToast("✅ Face ID / Huella activado correctamente");
  } catch (err) {
    console.error(err);
    mostrarToast("No se pudo activar Face ID (asegúrate de abrir desde Safari/Chrome en HTTPS)");
  }
}

async function desbloquearConFaceID() {
  if (!seguridad.faceIdCred) return;
  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    await navigator.credentials.get({
      publicKey: {
        challenge,
        rpId: window.location.hostname,
        allowCredentials: [{
          id: base64ToBuffer(seguridad.faceIdCred),
          type: "public-key",
          transports: ["internal"]
        }],
        userVerification: "required",
        timeout: 60000
      }
    });

    document.getElementById("lock-screen").classList.add("hidden");
    mostrarToast("🔓 Desbloqueado con biometría");
  } catch (err) {
    document.getElementById("lock-error").textContent = "Biometría cancelada o fallida. Usa tu patrón.";
  }
}

function actualizarTextoSeguridad() {
  const el = document.getElementById("estado-seguridad-texto");
  if (!seguridad.activo) {
    el.textContent = "Estado actual: Sin bloqueo activo.";
    return;
  }
  const metodos = [];
  if (seguridad.patron) metodos.push("Patrón táctil");
  if (seguridad.faceIdCred) metodos.push("Face ID / Huella");
  el.textContent = `Estado actual: Protegido con ${metodos.join(" + ")}.`;
}

// --- MOTOR DE RECONOCIMIENTO AUTOMÁTICO ---
function clasificarTexto(texto, tipoForzado = null) {
  const norm = normalizarTexto(texto);
  let tipo = tipoForzado;
  if (!tipo) {
    const esIngreso = PALABRAS_INGRESO.some((p) => norm.includes(normalizarTexto(p)));
    tipo = esIngreso ? "ingreso" : "gasto";
  }

  for (const [palabra, partida] of Object.entries(reglasUsuario)) {
    if (norm.includes(normalizarTexto(palabra))) {
      const esPartidaIngreso = PARTIDAS_INGRESO.includes(partida);
      return { tipo: tipoForzado || (esPartidaIngreso ? "ingreso" : "gasto"), partida };
    }
  }

  const partidasValidas = tipo === "ingreso" ? PARTIDAS_INGRESO : PARTIDAS_GASTO;
  for (const partida of partidasValidas) {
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

  const { tipo, partida } = clasificarTexto(frase);
  let desc = frase
    .replace(matchMonto[0], "")
    .replace(/\b(gaste|gasté|pague|pagué|compre|compré|me pagaron|recibi|recibí|pesos|clp|en)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!desc) desc = partida;
  desc = desc.charAt(0).toUpperCase() + desc.slice(1);
  return { tipo, partida, monto, desc };
}

// --- INICIALIZACIÓN ---
document.addEventListener("DOMContentLoaded", () => {
  const hoy = new Date();
  document.getElementById("filtro-mes").value = hoy.toISOString().slice(0, 7);
  document.getElementById("mov-fecha").value = hoy.toISOString().slice(0, 10);
  document.getElementById("wa-numero").value = configWA.numero || "";

  const selectAnio = document.getElementById("filtro-anio");
  const anioActual = hoy.getFullYear();
  for (let y = anioActual + 1; y >= anioActual - 4; y--) {
    const opt = document.createElement("option");
    opt.value = y;
    opt.textContent = y;
    if (y === anioActual) opt.selected = true;
    selectAnio.appendChild(opt);
  }

  document.getElementById("regla-partida").innerHTML = [...PARTIDAS_GASTO, ...PARTIDAS_INGRESO]
    .map((p) => `<option value="${p}">${p}</option>`).join("");

  actualizarSelectPartidas();
  renderInputsPresupuesto();
  renderReglasUsuario();
  actualizarTextoSeguridad();
  configurarEventos();
  configurarEventosPatron();
  actualizarTodo();
  iniciarPantallaBloqueo(false);
});

// --- EVENTOS GENERALES ---
function configurarEventos() {
  // Seguridad
  document.getElementById("btn-faceid-unlock").addEventListener("click", desbloquearConFaceID);
  document.getElementById("btn-activar-faceid").addEventListener("click", activarFaceID);
  document.getElementById("btn-cambiar-patron").addEventListener("click", () => iniciarPantallaBloqueo(true));
  document.getElementById("btn-bloquear-ahora").addEventListener("click", () => {
    if (!seguridad.activo) {
      iniciarPantallaBloqueo(true);
    } else {
      iniciarPantallaBloqueo(false);
    }
  });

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

  // Registro inteligente
  const smartInput = document.getElementById("smart-input");
  const smartPreview = document.getElementById("smart-preview");

  smartInput.addEventListener("input", () => {
    const res = analizarFraseRapida(smartInput.value);
    if (!res) return smartPreview.classList.add("hidden");
    smartPreview.classList.remove("hidden");
    smartPreview.innerHTML = `
      <span class="badge badge-${res.tipo}">${res.tipo.toUpperCase()}</span>
      <span class="badge badge-partida">📂 ${res.partida}</span>
      <strong>${formatoMoneda(res.monto)}</strong>
      <span>(${res.desc})</span>
    `;
  });

  document.getElementById("form-smart").addEventListener("submit", (e) => {
    e.preventDefault();
    const res = analizarFraseRapida(smartInput.value);
    if (!res) return mostrarToast("Incluye un monto numérico. Ej: 'Supermercado 25000'");

    const mesSel = document.getElementById("filtro-mes").value;
    const hoy = new Date().toISOString().slice(0, 10);
    movimientos.push({
      id: Date.now(),
      tipo: res.tipo,
      partida: res.partida,
      fecha: hoy.startsWith(mesSel) ? hoy : `${mesSel}-01`,
      monto: res.monto,
      desc: res.desc
    });

    guardarStorage();
    smartInput.value = "";
    smartPreview.classList.add("hidden");
    actualizarTodo();
    notificarSiHayAlertaPartida(res.partida);
  });

  // Auto-sugerencia manual
  document.getElementById("mov-desc").addEventListener("input", (e) => {
    if (e.target.value.trim().length < 3) return;
    const { tipo, partida } = clasificarTexto(e.target.value);
    document.getElementById("mov-tipo").value = tipo;
    actualizarSelectPartidas();
    document.getElementById("mov-partida").value = partida;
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

  // Manual
  document.getElementById("mov-tipo").addEventListener("change", actualizarSelectPartidas);
  document.getElementById("form-movimiento").addEventListener("submit", (e) => {
    e.preventDefault();
    const partida = document.getElementById("mov-partida").value;
    movimientos.push({
      id: Date.now(),
      tipo: document.getElementById("mov-tipo").value,
      partida,
      fecha: document.getElementById("mov-fecha").value,
      monto: parseFloat(document.getElementById("mov-monto").value),
      desc: document.getElementById("mov-desc").value.trim()
    });
    guardarStorage();
    e.target.reset();
    document.getElementById("mov-fecha").value = new Date().toISOString().slice(0, 10);
    actualizarSelectPartidas();
    actualizarTodo();
    notificarSiHayAlertaPartida(partida);
  });

  // Presupuestos
  document.getElementById("form-presupuestos").addEventListener("submit", (e) => {
    e.preventDefault();
    presupuestos.global = parseFloat(document.getElementById("pres-global").value) || 0;
    presupuestos.umbral = parseInt(document.getElementById("pres-umbral").value) || 80;
    PARTIDAS_GASTO.forEach((p) => {
      presupuestos.partidas[p] = parseFloat(document.getElementById(`pres-${p}`).value) || 0;
    });
    guardarStorage();
    actualizarTodo();
    mostrarToast("Presupuestos guardados");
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
    mostrarToast(`Regla: "${palabra}" → ${partida}`);
  });

  // Excel
  const inputExcel = document.getElementById("input-excel");
  const dropzone = document.getElementById("dropzone");
  inputExcel.addEventListener("change", (e) => {
    if (e.target.files[0]) procesarArchivoExcel(e.target.files[0]);
    inputExcel.value = "";
  });
  dropzone.addEventListener("dragover", (e) => e.preventDefault());
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    if (e.dataTransfer.files[0]) procesarArchivoExcel(e.dataTransfer.files[0]);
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
      presupuestos = { global: 0, umbral: 80, partidas: {} };
      guardarStorage();
      renderInputsPresupuesto();
      actualizarTodo();
      mostrarToast("Datos eliminados");
    }
  });
}

// --- EXCEL ---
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
  if (typeof val === "number") return val;
  if (!val) return 0;
  let s = String(val).replace(/[^\d.,-]/g, "");
  s = /^-?\d{1,3}(\.\d{3})+$/.test(s) ? s.replace(/\./g, "") : s.replace(",", ".");
  return parseFloat(s) || 0;
}

function procesarArchivoExcel(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: "array" });
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
      if (!rows.length) return mostrarToast("Archivo vacío");

      const headers = Object.keys(rows[0]);
      const buscarCol = (pals) => headers.find((h) => pals.some((p) => normalizarTexto(h).includes(p)));

      const colFecha = buscarCol(["fecha", "date", "dia"]);
      const colDesc = buscarCol(["descripcion", "detalle", "concepto", "comercio", "glosa", "movimiento", "nombre"]);
      const colMonto = buscarCol(["monto", "importe", "valor", "total", "precio"]);
      const colCargo = buscarCol(["cargo", "gasto", "egreso", "debito"]);
      const colAbono = buscarCol(["abono", "ingreso", "credito"]);
      const colTipo = buscarCol(["tipo"]);

      excelTemporal = [];
      rows.forEach((row, idx) => {
        const desc = String(row[colDesc] || Object.values(row)[1] || "Movimiento Excel").trim();
        let monto = 0;
        let tipoDet = null;

        if (colCargo && parseMontoExcel(row[colCargo]) !== 0) {
          monto = Math.abs(parseMontoExcel(row[colCargo]));
          tipoDet = "gasto";
        } else if (colAbono && parseMontoExcel(row[colAbono]) !== 0) {
          monto = Math.abs(parseMontoExcel(row[colAbono]));
          tipoDet = "ingreso";
        } else if (colMonto) {
          const raw = parseMontoExcel(row[colMonto]);
          if (raw < 0) tipoDet = "gasto";
          monto = Math.abs(raw);
        }

        if (colTipo && row[colTipo]) {
          const t = normalizarTexto(row[colTipo]);
          if (t.includes("ingr") || t.includes("abon")) tipoDet = "ingreso";
          if (t.includes("gast") || t.includes("egre") || t.includes("carg")) tipoDet = "gasto";
        }

        if (monto <= 0) return;
        const { tipo, partida } = clasificarTexto(desc, tipoDet);
        excelTemporal.push({ idx, incluir: true, fecha: parseFechaExcel(colFecha ? row[colFecha] : null), tipo, desc, monto, partida });
      });

      if (!excelTemporal.length) return mostrarToast("No se encontraron montos válidos");
      renderPreviewExcel(file.name);
    } catch (err) {
      mostrarToast("Error al leer el archivo");
    }
  };
  reader.readAsArrayBuffer(file);
}

function renderPreviewExcel(nombre) {
  document.getElementById("excel-resumen").textContent = `"${nombre}": ${excelTemporal.length} movimientos detectados.`;
  document.getElementById("tabla-excel-preview").innerHTML = excelTemporal.map((item, i) => {
    const opts = (item.tipo === "ingreso" ? PARTIDAS_INGRESO : PARTIDAS_GASTO)
      .map((p) => `<option value="${p}" ${p === item.partida ? "selected" : ""}>${p}</option>`).join("");
    return `
      <tr>
        <td><input type="checkbox" checked onchange="excelTemporal[${i}].incluir = this.checked"></td>
        <td>${item.fecha}</td>
        <td><span class="badge badge-${item.tipo}">${item.tipo.toUpperCase()}</span></td>
        <td>${item.desc}</td>
        <td><strong>${formatoMoneda(item.monto)}</strong></td>
        <td><select onchange="excelTemporal[${i}].partida = this.value">${opts}</select></td>
      </tr>
    `;
  }).join("");
  document.getElementById("excel-preview-card").classList.remove("hidden");
}

function confirmarImportacionExcel() {
  const sel = excelTemporal.filter((x) => x.incluir);
  if (!sel.length) return mostrarToast("Selecciona al menos uno");
  sel.forEach((item, i) => movimientos.push({ id: Date.now() + i, tipo: item.tipo, partida: item.partida, fecha: item.fecha, monto: item.monto, desc: item.desc }));
  guardarStorage();
  excelTemporal = [];
  document.getElementById("excel-preview-card").classList.add("hidden");
  actualizarTodo();
  mostrarToast(`✅ ${sel.length} movimientos importados`);
}

function descargarExcelPrueba() {
  const mes = document.getElementById("filtro-mes").value;
  const datos = [
    ["Fecha", "Descripción", "Monto", "Tipo"],
    [`${mes}-01`, "Sueldo mensual", 1300000, "Ingreso"],
    [`${mes}-03`, "Supermercado Jumbo", 145000, "Gasto"],
    [`${mes}-05`, "Luz Enel", 42000, "Gasto"],
    [`${mes}-07`, "Uber centro", 6500, "Gasto"],
    [`${mes}-09`, "Farmacia Cruz Verde", 28900, "Gasto"],
    [`${mes}-14`, "Bencina Copec", 48000, "Gasto"]
  ];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(datos), "Gastos");
  XLSX.writeFile(wb, `ejemplo_gastos_${mes}.xlsx`);
}

// --- ALERTA INMEDIATA Y RENDER ---
function notificarSiHayAlertaPartida(partida) {
  const filtrados = obtenerMovimientosFiltrados();
  const lim = (presupuestos.partidas[partida] || 0) * obtenerMultiplicadorPeriodo();
  const umbral = presupuestos.umbral || 80;
  if (lim > 0) {
    const gastado = filtrados.filter((m) => m.tipo === "gasto" && m.partida === partida).reduce((s, m) => s + m.monto, 0);
    const pct = Math.round((gastado / lim) * 100);
    if (pct >= 100) return mostrarToast(`🚨 ¡Excediste el presupuesto de ${partida} (${pct}%)!`);
    if (pct >= umbral) return mostrarToast(`⚠️ Estás al ${pct}% de tu presupuesto en ${partida}`);
  }
  mostrarToast(`✅ Registrado en "${partida}"`);
}

function guardarStorage() {
  localStorage.setItem("fin_movimientos", JSON.stringify(movimientos));
  localStorage.setItem("fin_presupuestos", JSON.stringify(presupuestos));
  localStorage.setItem("fin_reglas", JSON.stringify(reglasUsuario));
  localStorage.setItem("fin_wa", JSON.stringify(configWA));
  localStorage.setItem("fin_seguridad", JSON.stringify(seguridad));
}

function actualizarSelectPartidas() {
  const lista = document.getElementById("mov-tipo").value === "gasto" ? PARTIDAS_GASTO : PARTIDAS_INGRESO;
  document.getElementById("mov-partida").innerHTML = lista.map((p) => `<option value="${p}">${p}</option>`).join("");
}

function renderInputsPresupuesto() {
  document.getElementById("pres-global").value = presupuestos.global || "";
  document.getElementById("pres-umbral").value = presupuestos.umbral || 80;
  document.getElementById("lista-inputs-presupuesto").innerHTML = PARTIDAS_GASTO.map((p) => `
    <div class="form-field">
      <label for="pres-${p}">${p} ($)</label>
      <input type="number" id="pres-${p}" min="0" value="${presupuestos.partidas[p] || ""}" placeholder="Sin límite">
    </div>
  `).join("");
}

function renderReglasUsuario() {
  const entries = Object.entries(reglasUsuario);
  document.getElementById("lista-reglas").innerHTML = entries.length
    ? entries.map(([pal, part]) => `<span class="regla-chip"><strong>"${pal}"</strong> → ${part}<button onclick="eliminarRegla('${pal.replace(/'/g, "")}')">✕</button></span>`).join("")
    : `<p class="helper-text">Ya incluye +100 comercios integrados.</p>`;
}

window.eliminarRegla = (pal) => { delete reglasUsuario[pal]; guardarStorage(); renderReglasUsuario(); };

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

function obtenerAlertasActivas(filtrados, gas, mult) {
  const alertas = [];
  const umbral = presupuestos.umbral || 80;
  const limG = (presupuestos.global || 0) * mult;
  if (limG > 0) {
    const pct = Math.round((gas / limG) * 100);
    if (pct >= 100) alertas.push({ nivel: "danger", texto: `🚨 Global excedido: ${pct}% (${formatoMoneda(gas)} / ${formatoMoneda(limG)})` });
    else if (pct >= umbral) alertas.push({ nivel: "warning", texto: `⚠️ Global al límite: ${pct}% (${formatoMoneda(gas)} / ${formatoMoneda(limG)})` });
  }
  PARTIDAS_GASTO.forEach((p) => {
    const lim = (presupuestos.partidas[p] || 0) * mult;
    if (lim > 0) {
      const g = filtrados.filter((m) => m.tipo === "gasto" && m.partida === p).reduce((s, m) => s + m.monto, 0);
      const pct = Math.round((g / lim) * 100);
      if (pct >= 100) alertas.push({ nivel: "danger", texto: `🚨 ${p} excedida: ${pct}% (${formatoMoneda(g)} / ${formatoMoneda(lim)})` });
      else if (pct >= umbral) alertas.push({ nivel: "warning", texto: `⚠️ ${p} en alerta: ${pct}% (${formatoMoneda(g)} / ${formatoMoneda(lim)})` });
    }
  });
  return alertas;
}

function renderAlertas(filtrados, gas, mult) {
  const box = document.getElementById("alertas-container");
  const alertas = obtenerAlertasActivas(filtrados, gas, mult);
  if (!alertas.length) return box.classList.add("hidden");
  box.classList.remove("hidden");
  box.innerHTML = alertas.map((a) => `
    <div class="alerta-item alerta-${a.nivel}">
      <span>${a.texto}</span>
      <button class="btn btn-whatsapp btn-sm" onclick="enviarMensajeDirectoWA('${a.texto.replace(/'/g, "")}')">📲 WhatsApp</button>
    </div>
  `).join("");
}

function renderTablaMovimientos(filtrados) {
  const tbody = document.getElementById("tabla-movimientos");
  if (!filtrados.length) return (tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;">Sin movimientos.</td></tr>`);
  tbody.innerHTML = [...filtrados].sort((a, b) => b.fecha.localeCompare(a.fecha)).map((m) => `
    <tr>
      <td>${m.fecha.slice(5)}</td>
      <td><span class="badge badge-${m.tipo}">${m.tipo === "gasto" ? "G" : "I"}</span></td>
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
  mostrarToast("Eliminado");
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
    return `<tr><td><strong>${f.partida}</strong></td><td><span class="badge badge-${f.tipo}">${f.tipo === "gasto" ? "Gasto" : "Ing."}</span></td><td>${f.count}</td><td>${formatoMoneda(f.total)}</td><td>${base > 0 ? ((f.total / base) * 100).toFixed(0) : 0}%</td></tr>`;
  }).join("");
}

function renderBarrasPresupuesto(filtrados, mult) {
  const container = document.getElementById("barras-presupuesto");
  const umbral = presupuestos.umbral || 80;
  const items = PARTIDAS_GASTO.filter((p) => (presupuestos.partidas[p] || 0) > 0);
  if (!items.length) return (container.innerHTML = `<p class="helper-text">Configura límites arriba.</p>`);

  container.innerHTML = items.map((p) => {
    const lim = presupuestos.partidas[p] * mult;
    const g = filtrados.filter((m) => m.tipo === "gasto" && m.partida === p).reduce((s, m) => s + m.monto, 0);
    const pct = Math.round((g / lim) * 100);
    const color = pct >= 100 ? "#ef4444" : pct >= umbral ? "#f59e0b" : "#10b981";
    return `<div><div class="bar-item-header"><strong>${p}</strong><span>${formatoMoneda(g)} / ${formatoMoneda(lim)} (${pct}%)</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.min(pct, 100)}%;background:${color};"></div></div></div>`;
  }).join("");
}

function renderGraficos(filtrados, ing, gas) {
  const gastosPorPartida = {};
  filtrados.filter((m) => m.tipo === "gasto").forEach((m) => (gastosPorPartida[m.partida] = (gastosPorPartida[m.partida] || 0) + m.monto));

  if (chartPartidas) chartPartidas.destroy();
  chartPartidas = new Chart(document.getElementById("chart-partidas").getContext("2d"), {
    type: "doughnut",
    data: { labels: Object.keys(gastosPorPartida), datasets: [{ data: Object.values(gastosPorPartida), backgroundColor: ["#2563eb", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899", "#14b8a6", "#64748b", "#0ea5e9"] }] },
    options: { responsive: true, maintainAspectRatio: false }
  });

  if (chartComparativa) chartComparativa.destroy();
  chartComparativa = new Chart(document.getElementById("chart-comparativa").getContext("2d"), {
    type: "bar",
    data: { labels: ["Ingresos", "Gastos"], datasets: [{ data: [ing, gas], backgroundColor: ["#10b981", "#ef4444"], borderRadius: 8 }] },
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
  let msg = `📊 *INFORME* (${document.getElementById("periodo-label").textContent})\n✅ Ingresos: ${formatoMoneda(ing)}\n❌ Gastos: ${formatoMoneda(gas)}\n💰 Balance: ${formatoMoneda(ing - gas)}\n\n*Por Partida:*\n`;
  const mapa = {};
  f.filter((m) => m.tipo === "gasto").forEach((m) => (mapa[m.partida] = (mapa[m.partida] || 0) + m.monto));
  Object.entries(mapa).forEach(([k, v]) => (msg += `• ${k}: ${formatoMoneda(v)}\n`));
  enviarMensajeDirectoWA(msg);
}

function enviarAlertasWhatsApp() {
  const f = obtenerMovimientosFiltrados();
  const alertas = obtenerAlertasActivas(f, f.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0), obtenerMultiplicadorPeriodo());
  if (!alertas.length) return mostrarToast("No tienes alertas activas");
  enviarMensajeDirectoWA("🚨 *ALERTAS DE PRESUPUESTO*\n\n" + alertas.map((a) => a.texto).join("\n"));
}

function cargarDatosEjemplo() {
  const mes = document.getElementById("filtro-mes").value;
  movimientos = [
    { id: 1, tipo: "ingreso", partida: "Salario", fecha: `${mes}-01`, monto: 1250000, desc: "Sueldo mensual" },
    { id: 2, tipo: "gasto", partida: "Vivienda", fecha: `${mes}-02`, monto: 450000, desc: "Arriendo" },
    { id: 3, tipo: "gasto", partida: "Alimentación", fecha: `${mes}-05`, monto: 175000, desc: "Supermercado Lider" },
    { id: 4, tipo: "gasto", partida: "Servicios Básicos", fecha: `${mes}-08`, monto: 82000, desc: "Luz Enel y agua" },
    { id: 5, tipo: "gasto", partida: "Transporte", fecha: `${mes}-12`, monto: 78000, desc: "Bencina Copec" },
    { id: 6, tipo: "gasto", partida: "Entretenimiento", fecha: `${mes}-15`, monto: 110000, desc: "Salidas" }
  ];
  presupuestos = { global: 1000000, umbral: 80, partidas: { "Alimentación": 200000, "Vivienda": 450000, "Transporte": 90000, "Servicios Básicos": 100000, "Entretenimiento": 100000 } };
  guardarStorage();
  renderInputsPresupuesto();
  actualizarTodo();
  mostrarToast("Ejemplo cargado");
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

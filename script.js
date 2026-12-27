// --- PARTIDAS Y DICCIONARIO DE RECONOCIMIENTO AUTOMÁTICO ---
const PARTIDAS_GASTO = [
  "Alimentación",
  "Vivienda",
  "Transporte",
  "Servicios Básicos",
  "Salud",
  "Entretenimiento",
  "Educación",
  "Compras y Ropa",
  "Otros Gastos"
];

const PARTIDAS_INGRESO = [
  "Salario",
  "Freelance",
  "Inversiones",
  "Ventas",
  "Otros Ingresos"
];

// Palabras clave base para clasificar automáticamente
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

let excelTemporal = [];
let chartPartidas = null;
let chartComparativa = null;

// --- UTILIDADES ---
const formatoMoneda = (valor) => "$" + Math.round(valor).toLocaleString("es-CL");

const normalizarTexto = (txt) =>
  String(txt || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const mostrarToast = (msg) => {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3500);
};

// --- MOTOR DE RECONOCIMIENTO AUTOMÁTICO ---
function clasificarTexto(texto, tipoForzado = null) {
  const norm = normalizarTexto(texto);

  // 1. Detectar si es ingreso o gasto
  let tipo = tipoForzado;
  if (!tipo) {
    const esIngreso = PALABRAS_INGRESO.some((p) => norm.includes(normalizarTexto(p)));
    tipo = esIngreso ? "ingreso" : "gasto";
  }

  // 2. Revisar primero las reglas personalizadas del usuario
  for (const [palabra, partida] of Object.entries(reglasUsuario)) {
    if (norm.includes(normalizarTexto(palabra))) {
      const esPartidaIngreso = PARTIDAS_INGRESO.includes(partida);
      return { tipo: tipoForzado || (esPartidaIngreso ? "ingreso" : "gasto"), partida };
    }
  }

  // 3. Revisar diccionario base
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
  // Buscar monto (soporta $25.000, 25000, 1.200.000, 4500.50)
  const matchMonto = frase.match(/\$?\s*(\d{1,3}(?:\.\d{3})+|\d+(?:[.,]\d{1,2})?)/);
  if (!matchMonto) return null;

  let rawNum = matchMonto[1];
  // Si tiene puntos de miles (ej: 25.000), quitarlos
  if (/^\d{1,3}(\.\d{3})+$/.test(rawNum)) {
    rawNum = rawNum.replace(/\./g, "");
  } else {
    rawNum = rawNum.replace(",", ".");
  }

  const monto = parseFloat(rawNum);
  if (!monto || monto <= 0) return null;

  const { tipo, partida } = clasificarTexto(frase);

  // Limpiar un poco la descripción quitando el monto y palabras de relleno iniciales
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
  const mesActual = hoy.toISOString().slice(0, 7);
  const fechaActual = hoy.toISOString().slice(0, 10);

  document.getElementById("filtro-mes").value = mesActual;
  document.getElementById("mov-fecha").value = fechaActual;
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

  // Poblar select de partidas en pestaña Reglas
  const selRegla = document.getElementById("regla-partida");
  selRegla.innerHTML = [...PARTIDAS_GASTO, ...PARTIDAS_INGRESO]
    .map((p) => `<option value="${p}">${p}</option>`)
    .join("");

  actualizarSelectPartidas();
  renderInputsPresupuesto();
  renderReglasUsuario();
  configurarEventos();
  actualizarTodo();
});

// --- CONFIGURACIÓN DE EVENTOS ---
function configurarEventos() {
  // Pestañas
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Registro rápido inteligente (vista previa en vivo)
  const smartInput = document.getElementById("smart-input");
  const smartPreview = document.getElementById("smart-preview");

  smartInput.addEventListener("input", () => {
    const res = analizarFraseRapida(smartInput.value);
    if (!res) {
      smartPreview.classList.add("hidden");
      return;
    }
    smartPreview.classList.remove("hidden");
    smartPreview.innerHTML = `
      <span>Detectado:</span>
      <span class="badge badge-${res.tipo}">${res.tipo.toUpperCase()}</span>
      <span class="badge badge-partida">📂 ${res.partida}</span>
      <strong>${formatoMoneda(res.monto)}</strong>
      <span>(${res.desc})</span>
    `;
  });

  document.getElementById("form-smart").addEventListener("submit", (e) => {
    e.preventDefault();
    const res = analizarFraseRapida(smartInput.value);
    if (!res) {
      mostrarToast("Incluye un monto numérico. Ej: 'Supermercado 25000'");
      return;
    }

    const mesSeleccionado = document.getElementById("filtro-mes").value;
    const hoy = new Date().toISOString().slice(0, 10);
    const fecha = hoy.startsWith(mesSeleccionado) ? hoy : `${mesSeleccionado}-01`;

    movimientos.push({
      id: Date.now(),
      tipo: res.tipo,
      partida: res.partida,
      fecha,
      monto: res.monto,
      desc: res.desc
    });

    guardarStorage();
    smartInput.value = "";
    smartPreview.classList.add("hidden");
    actualizarTodo();
    notificarSiHayAlertaPartida(res.partida);
  });

  // Auto-sugerir partida en formulario manual
  document.getElementById("mov-desc").addEventListener("input", (e) => {
    const txt = e.target.value.trim();
    if (txt.length < 3) return;
    const { tipo, partida } = clasificarTexto(txt);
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

  // Formulario manual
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
    mostrarToast("Presupuestos y umbral de alerta guardados");
  });

  // Reglas personalizadas
  document.getElementById("form-regla").addEventListener("submit", (e) => {
    e.preventDefault();
    const palabra = document.getElementById("regla-palabra").value.trim().toLowerCase();
    const partida = document.getElementById("regla-partida").value;
    if (!palabra) return;
    reglasUsuario[palabra] = partida;
    guardarStorage();
    e.target.reset();
    renderReglasUsuario();
    mostrarToast(`Regla guardada: "${palabra}" → ${partida}`);
  });

  // Importador de Excel (click y arrastrar)
  const inputExcel = document.getElementById("input-excel");
  const dropzone = document.getElementById("dropzone");

  inputExcel.addEventListener("change", (e) => {
    if (e.target.files[0]) procesarArchivoExcel(e.target.files[0]);
    inputExcel.value = "";
  });

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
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
    mostrarToast("Número de WhatsApp guardado");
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

// --- LÓGICA DE IMPORTACIÓN DE EXCEL (SheetJS) ---
function parseFechaExcel(val) {
  const hoy = new Date().toISOString().slice(0, 10);
  if (!val) return hoy;

  // Número serial de fecha en Excel
  if (typeof val === "number" && val > 20000) {
    const fecha = new Date(Math.round((val - 25569) * 86400 * 1000));
    return fecha.toISOString().slice(0, 10);
  }

  const str = String(val).trim();
  // Formato YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
  // Formato DD/MM/YYYY o DD-MM-YYYY
  const m = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
  if (m) {
    const d = m[1].padStart(2, "0");
    const mo = m[2].padStart(2, "0");
    const y = m[3].length === 2 ? "20" + m[3] : m[3];
    return `${y}-${mo}-${d}`;
  }
  return hoy;
}

function parseMontoExcel(val) {
  if (typeof val === "number") return val;
  if (!val) return 0;
  let s = String(val).replace(/[^\d.,-]/g, "");
  // Si tiene formato 25.000 (miles con punto)
  if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, "");
  } else {
    s = s.replace(",", ".");
  }
  return parseFloat(s) || 0;
}

function procesarArchivoExcel(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" });

      if (rows.length === 0) {
        mostrarToast("El archivo Excel está vacío");
        return;
      }

      const headers = Object.keys(rows[0]);
      const buscarCol = (palabras) =>
        headers.find((h) => palabras.some((p) => normalizarTexto(h).includes(p)));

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
        let tipoDetectado = null;

        if (colCargo && parseMontoExcel(row[colCargo]) !== 0) {
          monto = Math.abs(parseMontoExcel(row[colCargo]));
          tipoDetectado = "gasto";
        } else if (colAbono && parseMontoExcel(row[colAbono]) !== 0) {
          monto = Math.abs(parseMontoExcel(row[colAbono]));
          tipoDetectado = "ingreso";
        } else if (colMonto) {
          const raw = parseMontoExcel(row[colMonto]);
          if (raw < 0) tipoDetectado = "gasto";
          monto = Math.abs(raw);
        }

        if (colTipo && row[colTipo]) {
          const t = normalizarTexto(row[colTipo]);
          if (t.includes("ingr") || t.includes("abon")) tipoDetectado = "ingreso";
          if (t.includes("gast") || t.includes("egre") || t.includes("carg")) tipoDetectado = "gasto";
        }

        if (monto <= 0) return;

        const fecha = parseFechaExcel(colFecha ? row[colFecha] : null);
        const { tipo, partida } = clasificarTexto(desc, tipoDetectado);

        excelTemporal.push({
          idx,
          incluir: true,
          fecha,
          tipo,
          desc,
          monto,
          partida
        });
      });

      if (excelTemporal.length === 0) {
        mostrarToast("No se reconocieron montos válidos en el archivo");
        return;
      }

      renderPreviewExcel(file.name);
    } catch (err) {
      mostrarToast("Error al leer el archivo Excel");
      console.error(err);
    }
  };
  reader.readAsArrayBuffer(file);
}

function renderPreviewExcel(nombreArchivo) {
  const card = document.getElementById("excel-preview-card");
  const tbody = document.getElementById("tabla-excel-preview");
  document.getElementById("excel-resumen").textContent =
    `Archivo "${nombreArchivo}": ${excelTemporal.length} movimientos reconocidos y clasificados automáticamente.`;

  tbody.innerHTML = excelTemporal.map((item, i) => {
    const opciones = (item.tipo === "ingreso" ? PARTIDAS_INGRESO : PARTIDAS_GASTO)
      .map((p) => `<option value="${p}" ${p === item.partida ? "selected" : ""}>${p}</option>`)
      .join("");

    return `
      <tr>
        <td><input type="checkbox" checked onchange="excelTemporal[${i}].incluir = this.checked"></td>
        <td>${item.fecha}</td>
        <td><span class="badge badge-${item.tipo}">${item.tipo.toUpperCase()}</span></td>
        <td>${item.desc}</td>
        <td><strong>${formatoMoneda(item.monto)}</strong></td>
        <td>
          <select onchange="excelTemporal[${i}].partida = this.value">${opciones}</select>
        </td>
      </tr>
    `;
  }).join("");

  card.classList.remove("hidden");
}

function confirmarImportacionExcel() {
  const seleccionados = excelTemporal.filter((x) => x.incluir);
  if (seleccionados.length === 0) {
    mostrarToast("Selecciona al menos un movimiento");
    return;
  }

  seleccionados.forEach((item, i) => {
    movimientos.push({
      id: Date.now() + i,
      tipo: item.tipo,
      partida: item.partida,
      fecha: item.fecha,
      monto: item.monto,
      desc: item.desc
    });
  });

  guardarStorage();
  excelTemporal = [];
  document.getElementById("excel-preview-card").classList.add("hidden");
  actualizarTodo();
  mostrarToast(`✅ ${seleccionados.length} movimientos importados del Excel`);
}

function descargarExcelPrueba() {
  const mes = document.getElementById("filtro-mes").value;
  const datos = [
    ["Fecha", "Descripción", "Monto", "Tipo"],
    [`${mes}-01`, "Sueldo mensual empresa", 1300000, "Ingreso"],
    [`${mes}-03`, "Supermercado Jumbo compras", 145000, "Gasto"],
    [`${mes}-05`, "Pago boleta luz Enel", 42000, "Gasto"],
    [`${mes}-07`, "Uber viaje al trabajo", 6500, "Gasto"],
    [`${mes}-09`, "Farmacia Cruz Verde remedios", 28900, "Gasto"],
    [`${mes}-12`, "Suscripción Netflix", 10700, "Gasto"],
    [`${mes}-14`, "Bencina Copec", 48000, "Gasto"],
    [`${mes}-16`, "Almuerzo restaurant centro", 24000, "Gasto"]
  ];

  const ws = XLSX.utils.aoa_to_sheet(datos);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Gastos");
  XLSX.writeFile(wb, `ejemplo_gastos_${mes}.xlsx`);
}

// --- ALERTA INMEDIATA AL REGISTRAR ---
function notificarSiHayAlertaPartida(partida) {
  const filtrados = obtenerMovimientosFiltrados();
  const mult = obtenerMultiplicadorPeriodo();
  const lim = (presupuestos.partidas[partida] || 0) * mult;
  const umbral = presupuestos.umbral || 80;

  if (lim > 0) {
    const gastado = filtrados.filter((m) => m.tipo === "gasto" && m.partida === partida).reduce((s, m) => s + m.monto, 0);
    const pct = Math.round((gastado / lim) * 100);
    if (pct >= 100) {
      mostrarToast(`🚨 ¡ALERTA! Excediste el presupuesto de ${partida} (${pct}%)`);
      return;
    } else if (pct >= umbral) {
      mostrarToast(`⚠️ ¡Cuidado! Estás al ${pct}% de tu presupuesto en ${partida}`);
      return;
    }
  }
  mostrarToast(`✅ Registrado en "${partida}"`);
}

// --- RENDERIZADO Y CÁLCULOS ---
function guardarStorage() {
  localStorage.setItem("fin_movimientos", JSON.stringify(movimientos));
  localStorage.setItem("fin_presupuestos", JSON.stringify(presupuestos));
  localStorage.setItem("fin_reglas", JSON.stringify(reglasUsuario));
  localStorage.setItem("fin_wa", JSON.stringify(configWA));
}

function actualizarSelectPartidas() {
  const tipo = document.getElementById("mov-tipo").value;
  const lista = tipo === "gasto" ? PARTIDAS_GASTO : PARTIDAS_INGRESO;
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
  const container = document.getElementById("lista-reglas");
  const entries = Object.entries(reglasUsuario);
  if (entries.length === 0) {
    container.innerHTML = `<p class="helper-text">Aún no agregas reglas personalizadas (la app ya incluye +100 palabras clave integradas).</p>`;
    return;
  }
  container.innerHTML = entries.map(([pal, part]) => `
    <span class="regla-chip">
      <strong>"${pal}"</strong> → ${part}
      <button onclick="eliminarRegla('${pal.replace(/'/g, "")}')">✕</button>
    </span>
  `).join("");
}

window.eliminarRegla = (palabra) => {
  delete reglasUsuario[palabra];
  guardarStorage();
  renderReglasUsuario();
};

function obtenerMovimientosFiltrados() {
  const tipo = document.getElementById("filtro-tipo").value;
  const mes = document.getElementById("filtro-mes").value;
  const anio = document.getElementById("filtro-anio").value;

  document.getElementById("periodo-label").textContent =
    tipo === "mes" ? `Mostrando: ${mes}` : `Mostrando Año: ${anio}`;

  return movimientos.filter((m) => (tipo === "mes" ? m.fecha.startsWith(mes) : m.fecha.startsWith(anio)));
}

function obtenerMultiplicadorPeriodo() {
  return document.getElementById("filtro-tipo").value === "anio" ? 12 : 1;
}

function actualizarTodo() {
  const filtrados = obtenerMovimientosFiltrados();
  const mult = obtenerMultiplicadorPeriodo();

  const totalIngresos = filtrados.filter((m) => m.tipo === "ingreso").reduce((s, m) => s + m.monto, 0);
  const totalGastos = filtrados.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);

  document.getElementById("kpi-ingresos").textContent = formatoMoneda(totalIngresos);
  document.getElementById("kpi-gastos").textContent = formatoMoneda(totalGastos);
  document.getElementById("kpi-balance").textContent = formatoMoneda(totalIngresos - totalGastos);

  const limiteGlobal = (presupuestos.global || 0) * mult;
  if (limiteGlobal > 0) {
    const pct = Math.round((totalGastos / limiteGlobal) * 100);
    document.getElementById("kpi-presupuesto").textContent = `${pct}%`;
    document.getElementById("kpi-presupuesto-detalle").textContent = `de ${formatoMoneda(limiteGlobal)}`;
  } else {
    document.getElementById("kpi-presupuesto").textContent = "N/A";
    document.getElementById("kpi-presupuesto-detalle").textContent = "Sin límite global";
  }

  renderAlertas(filtrados, totalGastos, mult);
  renderTablaMovimientos(filtrados);
  renderTablaPartidas(filtrados, totalIngresos, totalGastos);
  renderBarrasPresupuesto(filtrados, mult);
  renderGraficos(filtrados, totalIngresos, totalGastos);
}

function obtenerAlertasActivas(filtrados, totalGastos, mult) {
  const alertas = [];
  const umbral = presupuestos.umbral || 80;

  const limGlobal = (presupuestos.global || 0) * mult;
  if (limGlobal > 0) {
    const pct = Math.round((totalGastos / limGlobal) * 100);
    if (pct >= 100) {
      alertas.push({ nivel: "danger", texto: `🚨 Presupuesto GLOBAL excedido: ${pct}% (${formatoMoneda(totalGastos)} / ${formatoMoneda(limGlobal)})` });
    } else if (pct >= umbral) {
      alertas.push({ nivel: "warning", texto: `⚠️ Presupuesto GLOBAL cerca del límite: ${pct}% (${formatoMoneda(totalGastos)} / ${formatoMoneda(limGlobal)})` });
    }
  }

  PARTIDAS_GASTO.forEach((p) => {
    const lim = (presupuestos.partidas[p] || 0) * mult;
    if (lim > 0) {
      const gastado = filtrados.filter((m) => m.tipo === "gasto" && m.partida === p).reduce((s, m) => s + m.monto, 0);
      const pct = Math.round((gastado / lim) * 100);
      if (pct >= 100) {
        alertas.push({ nivel: "danger", texto: `🚨 Partida "${p}" excedida: ${pct}% (${formatoMoneda(gastado)} / ${formatoMoneda(lim)})` });
      } else if (pct >= umbral) {
        alertas.push({ nivel: "warning", texto: `⚠️ Partida "${p}" acercándose al límite: ${pct}% (${formatoMoneda(gastado)} / ${formatoMoneda(lim)})` });
      }
    }
  });

  return alertas;
}

function renderAlertas(filtrados, totalGastos, mult) {
  const box = document.getElementById("alertas-container");
  const alertas = obtenerAlertasActivas(filtrados, totalGastos, mult);
  if (alertas.length === 0) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  box.classList.remove("hidden");
  box.innerHTML = alertas.map((a) => `
    <div class="alerta-item alerta-${a.nivel}">
      <span>${a.texto}</span>
      <button class="btn btn-whatsapp btn-sm" onclick="enviarMensajeDirectoWA('${a.texto.replace(/'/g, "")}')">📲 Avisar por WhatsApp</button>
    </div>
  `).join("");
}

function renderTablaMovimientos(filtrados) {
  const tbody = document.getElementById("tabla-movimientos");
  if (filtrados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;">No hay movimientos en este periodo.</td></tr>`;
    return;
  }
  const ordenados = [...filtrados].sort((a, b) => b.fecha.localeCompare(a.fecha));
  tbody.innerHTML = ordenados.map((m) => `
    <tr>
      <td>${m.fecha}</td>
      <td><span class="badge badge-${m.tipo}">${m.tipo.toUpperCase()}</span></td>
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

function renderTablaPartidas(filtrados, totalIngresos, totalGastos) {
  const tbody = document.getElementById("tabla-partidas");
  const mapa = {};
  filtrados.forEach((m) => {
    const key = `${m.tipo}-${m.partida}`;
    if (!mapa[key]) mapa[key] = { partida: m.partida, tipo: m.tipo, count: 0, total: 0 };
    mapa[key].count++;
    mapa[key].total += m.monto;
  });

  const filas = Object.values(mapa).sort((a, b) => b.total - a.total);
  if (filas.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#64748b;">Sin datos para mostrar.</td></tr>`;
    return;
  }
  tbody.innerHTML = filas.map((f) => {
    const base = f.tipo === "ingreso" ? totalIngresos : totalGastos;
    const pct = base > 0 ? ((f.total / base) * 100).toFixed(1) : 0;
    return `
      <tr>
        <td><strong>${f.partida}</strong></td>
        <td><span class="badge badge-${f.tipo}">${f.tipo.toUpperCase()}</span></td>
        <td>${f.count}</td>
        <td>${formatoMoneda(f.total)}</td>
        <td>${pct}%</td>
      </tr>
    `;
  }).join("");
}

function renderBarrasPresupuesto(filtrados, mult) {
  const container = document.getElementById("barras-presupuesto");
  const umbral = presupuestos.umbral || 80;
  const items = PARTIDAS_GASTO.filter((p) => (presupuestos.partidas[p] || 0) > 0);

  if (items.length === 0) {
    container.innerHTML = `<p class="helper-text">Configura límites arriba para ver el progreso aquí.</p>`;
    return;
  }

  container.innerHTML = items.map((p) => {
    const lim = presupuestos.partidas[p] * mult;
    const gastado = filtrados.filter((m) => m.tipo === "gasto" && m.partida === p).reduce((s, m) => s + m.monto, 0);
    const pct = Math.round((gastado / lim) * 100);
    const color = pct >= 100 ? "#ef4444" : pct >= umbral ? "#f59e0b" : "#10b981";

    return `
      <div>
        <div class="bar-item-header">
          <strong>${p}</strong>
          <span>${formatoMoneda(gastado)} / ${formatoMoneda(lim)} (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${Math.min(pct, 100)}%; background:${color};"></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderGraficos(filtrados, totalIngresos, totalGastos) {
  const gastosPorPartida = {};
  filtrados.filter((m) => m.tipo === "gasto").forEach((m) => {
    gastosPorPartida[m.partida] = (gastosPorPartida[m.partida] || 0) + m.monto;
  });

  const ctx1 = document.getElementById("chart-partidas").getContext("2d");
  if (chartPartidas) chartPartidas.destroy();
  chartPartidas = new Chart(ctx1, {
    type: "doughnut",
    data: {
      labels: Object.keys(gastosPorPartida),
      datasets: [{
        data: Object.values(gastosPorPartida),
        backgroundColor: ["#2563eb", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899", "#14b8a6", "#64748b", "#0ea5e9"]
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });

  const ctx2 = document.getElementById("chart-comparativa").getContext("2d");
  if (chartComparativa) chartComparativa.destroy();
  chartComparativa = new Chart(ctx2, {
    type: "bar",
    data: {
      labels: ["Ingresos", "Gastos"],
      datasets: [{
        label: "Monto ($)",
        data: [totalIngresos, totalGastos],
        backgroundColor: ["#10b981", "#ef4444"],
        borderRadius: 8
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });
}

// --- WHATSAPP ---
window.enviarMensajeDirectoWA = (mensaje) => {
  const num = configWA.numero;
  const url = num
    ? `https://wa.me/${num}?text=${encodeURIComponent(mensaje)}`
    : `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
};

function enviarInformeWhatsApp() {
  const filtrados = obtenerMovimientosFiltrados();
  const periodo = document.getElementById("periodo-label").textContent;
  const ing = filtrados.filter((m) => m.tipo === "ingreso").reduce((s, m) => s + m.monto, 0);
  const gas = filtrados.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);

  let msg = `📊 *INFORME FINANCIERO* (${periodo})\n\n`;
  msg += `✅ Ingresos: ${formatoMoneda(ing)}\n`;
  msg += `❌ Gastos: ${formatoMoneda(gas)}\n`;
  msg += `💰 Balance: ${formatoMoneda(ing - gas)}\n\n`;
  msg += `*Gastos por Partida:*\n`;

  const mapa = {};
  filtrados.filter((m) => m.tipo === "gasto").forEach((m) => {
    mapa[m.partida] = (mapa[m.partida] || 0) + m.monto;
  });
  Object.entries(mapa).forEach(([k, v]) => (msg += `• ${k}: ${formatoMoneda(v)}\n`));

  enviarMensajeDirectoWA(msg);
}

function enviarAlertasWhatsApp() {
  const filtrados = obtenerMovimientosFiltrados();
  const mult = obtenerMultiplicadorPeriodo();
  const totalGastos = filtrados.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
  const alertas = obtenerAlertasActivas(filtrados, totalGastos, mult);

  if (alertas.length === 0) {
    mostrarToast("No tienes alertas activas en este periodo");
    return;
  }

  let msg = `🚨 *ALERTAS DE PRESUPUESTO*\n\n`;
  alertas.forEach((a) => (msg += `${a.texto}\n`));
  enviarMensajeDirectoWA(msg);
}

// --- DEMO Y CSV ---
function cargarDatosEjemplo() {
  const mes = document.getElementById("filtro-mes").value;
  movimientos = [
    { id: 1, tipo: "ingreso", partida: "Salario", fecha: `${mes}-01`, monto: 1250000, desc: "Sueldo mensual" },
    { id: 2, tipo: "gasto", partida: "Vivienda", fecha: `${mes}-02`, monto: 450000, desc: "Arriendo" },
    { id: 3, tipo: "gasto", partida: "Alimentación", fecha: `${mes}-05`, monto: 175000, desc: "Supermercado Lider" },
    { id: 4, tipo: "gasto", partida: "Servicios Básicos", fecha: `${mes}-08`, monto: 82000, desc: "Luz Enel y agua" },
    { id: 5, tipo: "gasto", partida: "Transporte", fecha: `${mes}-12`, monto: 78000, desc: "Bencina Copec y Uber" },
    { id: 6, tipo: "gasto", partida: "Entretenimiento", fecha: `${mes}-15`, monto: 110000, desc: "Cine y salidas" }
  ];

  presupuestos = {
    global: 1000000,
    umbral: 80,
    partidas: {
      "Alimentación": 200000,
      "Vivienda": 450000,
      "Transporte": 90000,
      "Servicios Básicos": 100000,
      "Entretenimiento": 100000
    }
  };

  guardarStorage();
  renderInputsPresupuesto();
  actualizarTodo();
  mostrarToast("Datos de ejemplo cargados");
}

function exportarCSV() {
  const filtrados = obtenerMovimientosFiltrados();
  if (filtrados.length === 0) {
    mostrarToast("No hay datos para exportar");
    return;
  }
  let csv = "Fecha,Tipo,Partida,Descripcion,Monto\n";
  filtrados.forEach((m) => (csv += `${m.fecha},${m.tipo},"${m.partida}","${m.desc}",${m.monto}\n`));
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "informe_finanzas.csv";
  link.click();
}
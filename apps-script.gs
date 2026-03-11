// ═══════════════════════════════════════════════════════════
// GOOGLE APPS SCRIPT — Red Salud Delicias
// Guarda registros de especialistas en Google Sheets
//
// INSTRUCCIONES:
// 1. Ve a script.google.com → Nuevo proyecto
// 2. Pega este código
// 3. Despliega → Nueva implementación → App web
//    - Ejecutar como: "Yo"
//    - Quién tiene acceso: "Cualquier usuario"
// 4. Copia la URL generada y pégala en index.html (SHEETS_URL)
// ═══════════════════════════════════════════════════════════

const SPREADSHEET_ID = "TU_SPREADSHEET_ID_AQUI"; // ← ID de tu Google Sheet
const HOJA_NOMBRE    = "Especialistas";

function doPost(e) {
  try {
    const datos = JSON.parse(e.postData.contents);
    guardarRegistro(datos);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  // Para verificar que el script funciona
  return ContentService
    .createTextOutput("✅ Red Salud Delicias — Apps Script activo")
    .setMimeType(ContentService.MimeType.TEXT);
}

function guardarRegistro(datos) {
  const ss   = SpreadsheetApp.openById(SPREADSHEET_ID);
  let hoja   = ss.getSheetByName(HOJA_NOMBRE);

  // Crear hoja si no existe
  if (!hoja) {
    hoja = ss.insertSheet(HOJA_NOMBRE);
    // Encabezados
    hoja.appendRow([
      "Timestamp", "Nombre", "Especialidad", "Ubicación",
      "Teléfono", "Modalidad", "Honorarios", "Enfoque", "Registrado Por"
    ]);
    // Formato encabezado
    const rango = hoja.getRange(1, 1, 1, 9);
    rango.setBackground("#6b1228");
    rango.setFontColor("#ffffff");
    rango.setFontWeight("bold");
    hoja.setFrozenRows(1);
  }

  hoja.appendRow([
    datos.timestamp    || new Date().toISOString(),
    datos.nombre       || "",
    datos.especialidad || "",
    datos.ubicacion    || "",
    datos.telefono     || "",
    datos.modalidad    || "",
    datos.honorarios   || "",
    datos.enfoque      || "",
    datos.registradoPor|| "visitante"
  ]);

  // Auto-ajustar columnas
  hoja.autoResizeColumns(1, 9);
}

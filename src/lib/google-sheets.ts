import { google } from "googleapis";
import { CURSOS_CONFIG } from "./config";

function getAuth() {
  const email = process.env.GOOGLE_CLIENT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!email || !key) {
    throw new Error("Faltan las credenciales de Google (GOOGLE_CLIENT_EMAIL o GOOGLE_PRIVATE_KEY)");
  }

  return new google.auth.JWT({
    email,
    key,
    scopes: [
      "https://www.googleapis.com/auth/spreadsheets",
    ],
  });
}

// Leer datos de una pestaña, saltando filas vacias al inicio
export async function getSheetData(sheetId: string, tabName: string) {
  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  try {
    // Leer un rango amplio para capturar toda la pestaña
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: `${tabName}!A1:ZZZ1000`,
    });

    const values = response.data.values;
    if (!values || values.length === 0) {
      return { headers: [], rows: [], totalRows: 0 };
    }

    // Encontrar la primera fila con datos (saltar filas vacias al inicio)
    let headerRowIndex = 0;
    for (let i = 0; i < values.length; i++) {
      const rowHasData = values[i].some((cell: string) => cell && cell.toString().trim() !== "");
      if (rowHasData) {
        headerRowIndex = i;
        break;
      }
    }

    const headers = values[headerRowIndex].map((h: string) => (h || "").toString().trim());

    // Si la primera columna no tiene nombre, buscar la fila que tiene "Estudiantes" o similar
    const studentColIdx = headers.findIndex((h) =>
      h.toLowerCase().includes("estudiante") || h.toLowerCase().includes("alumno") || h.toLowerCase().includes("nombre")
    );

    // Si no encontramos columna de estudiantes en la primera fila con datos,
    // buscar en las primeras 10 filas
    if (studentColIdx === -1) {
      for (let i = headerRowIndex + 1; i < Math.min(headerRowIndex + 10, values.length); i++) {
        const rowHasStudentCol = values[i].some((cell: string) =>
          cell && (cell.toString().toLowerCase().includes("estudiante") ||
                   cell.toString().toLowerCase().includes("alumno"))
        );
        if (rowHasStudentCol) {
          // Usar esta fila como headers en su lugar
          headerRowIndex = i;
          const newHeaders = values[headerRowIndex].map((h: string) => (h || "").toString().trim());
          // Re-process with new headers
          const newRows = [];
          for (let r = headerRowIndex + 1; r < values.length; r++) {
            const row = values[r];
            if (!row || row.every((c: string) => !c || c.toString().trim() === "")) continue;
            const obj: Record<string, string> = {};
            newHeaders.forEach((header: string, idx: number) => {
              obj[header] = row[idx] !== undefined ? String(row[idx]).trim() : "";
            });
            newRows.push(obj);
          }
          return { headers: newHeaders, rows: newRows, totalRows: values.length, headerRowOffset: headerRowIndex + 1 };
        }
      }
    }

    // Filtrar filas vacias y procesar datos
    const rows = [];
    for (let r = headerRowIndex + 1; r < values.length; r++) {
      const row = values[r];
      if (!row || row.length === 0) continue;
      // Saltar filas completamente vacias
      const isRowEmpty = row.every((cell: string) => !cell || cell.toString().trim() === "");
      if (isRowEmpty) continue;

      const obj: Record<string, string> = {};
      headers.forEach((header: string, idx: number) => {
        obj[header] = row[idx] !== undefined ? String(row[idx]).trim() : "";
      });
      rows.push(obj);
    }

    return { headers, rows, totalRows: values.length, headerRowOffset: headerRowIndex + 1 };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error desconocido";
    console.error(`Error leyendo ${tabName} de ${sheetId}:`, message);
    return { headers: [], rows: [], totalRows: 0, error: message };
  }
}

// Escribir un valor en una celda especifica
export async function updateCell(sheetId: string, tabName: string, cellRef: string, value: string) {
  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  try {
    await sheets.spreadsheets.values.update({
      spreadsheetId: sheetId,
      range: `${tabName}!${cellRef}`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[value]],
      },
    });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error desconocido";
    console.error(`Error escribiendo en ${tabName}!${cellRef}:`, message);
    return { success: false, error: message };
  }
}

// Obtener los nombres de las pestañas
export async function getTabNames(sheetId: string) {
  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  try {
    const response = await sheets.spreadsheets.get({
      spreadsheetId: sheetId,
    });

    const sheets_list = response.data.sheets;
    if (!sheets_list) return [];

    return sheets_list.map((sheet) => sheet.properties?.title || "").filter(Boolean);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error desconocido";
    console.error(`Error obteniendo pestañas de ${sheetId}:`, message);
    return [];
  }
}

// Obtener info de un curso
export async function getCursoInfo(cursoId: string) {
  const config = CURSOS_CONFIG.find((c) => c.id === cursoId);
  if (!config) return null;

  const tabNames = await getTabNames(config.sheetId);

  return {
    ...config,
    tabNames,
  };
}

// Obtener todos los cursos
export async function getAllCursos() {
  const cursos = [];

  for (const config of CURSOS_CONFIG) {
    try {
      const tabNames = await getTabNames(config.sheetId);
      cursos.push({
        ...config,
        tabNames,
      });
    } catch {
      cursos.push({
        ...config,
        tabNames: [],
        error: "No se pudieron obtener las pestañas",
      });
    }
  }

  return cursos;
}

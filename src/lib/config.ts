// Configuracion de cursos con sus IDs de Google Sheets
export interface CursoConfig {
  id: string;
  nombre: string;
  sheetId: string;
  anio: string;
  division: string;
}

export const CURSOS_CONFIG: CursoConfig[] = [
  {
    id: "3E",
    nombre: "3° E",
    anio: "3er Año",
    division: "3° E",
    sheetId: "1Ivrj-q8ptnGvV9AFN0dwBue3s8Y-DH2Gvj3HC3cVOtg",
  },
  {
    id: "4B",
    nombre: "4° B",
    anio: "4to Año",
    division: "4° B",
    sheetId: "1WYjR_s2GI_2_puJxWu8B_U2I2DYJZ3ickTHAWqv7aTM",
  },
  {
    id: "4D",
    nombre: "4° D",
    anio: "4to Año",
    division: "4° D",
    sheetId: "1JJaz48aqmvOHLMNQFD3x21r_bLtdKkc5mt7wgabAVO0",
  },
  {
    id: "4E",
    nombre: "4° E",
    anio: "4to Año",
    division: "4° E",
    sheetId: "1NNXhvMl78q8zZhxT-fRASEAGJXLKGNa90MZAe74g2jM",
  },
  {
    id: "5C",
    nombre: "5° C",
    anio: "5to Año",
    division: "5° C",
    sheetId: "1ATKXIWBdSeWGLYauQvdlYm3BXExwkc5Gv5ptsTqepCo",
  },
  {
    id: "5E",
    nombre: "5° E",
    anio: "5to Año",
    division: "5° E",
    sheetId: "1kbahW3h_RZG3bss7MSixVPO1T09lE_wXXlIxYqwzaGM",
  },
  {
    id: "6C",
    nombre: "6° C",
    anio: "6to Año",
    division: "6° C",
    sheetId: "106Hm636-2LdfYch-1mG4v6IhkgQYPZbrSdgmEWjgZwY",
  },
  {
    id: "6D",
    nombre: "6° D",
    anio: "6to Año",
    division: "6° D",
    sheetId: "1S_glI4LhanOlswae92PlGtVCIbSvNMAcyIRAOIde1GA",
  },
];

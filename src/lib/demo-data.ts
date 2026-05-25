// Datos demo para el Panel Docente - Refleja la estructura de planillas de seguimiento

export interface Student {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
}

export interface ConsolidadoRow {
  id: number;
  estudiante: string;
  curso: string;
  asistenciaPct: number;
  evalCualitativa: string;
  promedioEval: number;
  estado: "Satisfactorio" | "Regular" | "En riesgo" | "Muy satisfactorio";
  observaciones: string;
}

export interface AsistenciaRow {
  id: number;
  estudiante: string;
  [key: string]: string | number; // fechas dinámicas
  totalPresente: number;
  totalAusente: number;
  totalTarde: number;
  pctAsistencia: number;
}

export interface EvolucionRow {
  id: number;
  estudiante: string;
  compromiso: string;
  participacion: string;
  trabajoEnEquipo: string;
  respetoNormas: string;
  autonomia: string;
  observaciones: string;
}

export interface PreguntaRow {
  id: number;
  fecha: string;
  pregunta: string;
  tema: string;
  estudiantes: {
    nombre: string;
    instalo: boolean;
    evaluacion: "Muy bien" | "Bien" | "Regular" | "Mal" | "No participó";
  }[];
}

export interface EvalGrupalRow {
  id: number;
  instancia: string;
  tipo: "Grupal" | "Individual";
  tema: string;
  integrantes: string;
  nota: number;
  observaciones: string;
}

export interface EvalIndividualRow {
  id: number;
  estudiante: string;
  nota: number;
  escalaConceptual: string;
  fecha: string;
  tema: string;
  observaciones: string;
}

export interface CursoData {
  id: number;
  nombre: string;
  anio: string;
  division: string;
  turno: string;
  estudiantesCount: number;
  consolidado: ConsolidadoRow[];
  asistencia: AsistenciaRow[];
  evolucion: EvolucionRow[];
  preguntas: PreguntaRow[];
  evalGrupal: EvalGrupalRow[];
  evalIndividual1: EvalIndividualRow[];
  evalIndividual2: EvalIndividualRow[];
  evalIndividual3: EvalIndividualRow[];
  evalIndividual4: EvalIndividualRow[];
}

// Nombres de estudiantes argentinos realistas
const estudiantes = [
  { id: 1, nombre: "Mateo", apellido: "González", dni: "45.123.456" },
  { id: 2, nombre: "Valentina", apellido: "Rodríguez", dni: "46.234.567" },
  { id: 3, nombre: "Santiago", apellido: "Fernández", dni: "44.345.678" },
  { id: 4, nombre: "Camila", apellido: "López", dni: "47.456.789" },
  { id: 5, nombre: "Benjamín", apellido: "Martínez", dni: "43.567.890" },
  { id: 6, nombre: "Florencia", apellido: "García", dni: "48.678.901" },
  { id: 7, nombre: "Thiago", apellido: "Pérez", dni: "42.789.012" },
  { id: 8, nombre: "Agustina", apellido: "Romero", dni: "49.890.123" },
  { id: 9, nombre: "Tomás", apellido: "Alvarez", dni: "41.901.234" },
  { id: 10, nombre: "Micaela", apellido: "Gómez", dni: "50.012.345" },
  { id: 11, nombre: "Joaquín", apellido: "Díaz", dni: "40.123.456" },
  { id: 12, nombre: "Sofía", apellido: "Torres", dni: "51.234.567" },
  { id: 13, nombre: "Facundo", apellido: "Suárez", dni: "39.345.678" },
  { id: 14, nombre: "Luciana", apellido: "Ruiz", dni: "52.456.789" },
  { id: 15, nombre: "Nicolás", apellido: "Morales", dni: "38.567.890" },
  { id: 16, nombre: "Martina", apellido: "Rizzo", dni: "53.678.901" },
  { id: 17, nombre: "Bautista", apellido: "Herrera", dni: "37.789.012" },
  { id: 18, nombre: "Josefina", apellido: "Acosta", dni: "54.890.123" },
  { id: 19, nombre: "Lautaro", apellido: "Medina", dni: "36.901.234" },
  { id: 20, nombre: "Catalina", apellido: "Sosa", dni: "55.012.345" },
];

const estados: Array<"Satisfactorio" | "Regular" | "En riesgo" | "Muy satisfactorio"> = [
  "Muy satisfactorio",
  "Satisfactorio",
  "Satisfactorio",
  "Satisfactorio",
  "Regular",
  "Satisfactorio",
  "En riesgo",
  "Satisfactorio",
  "Muy satisfactorio",
  "Satisfactorio",
  "Regular",
  "Satisfactorio",
  "Muy satisfactorio",
  "Satisfactorio",
  "En riesgo",
  "Satisfactorio",
  "Satisfactorio",
  "Regular",
  "Muy satisfactorio",
  "Satisfactorio",
];

const compromisos = ["Alto", "Alto", "Medio", "Alto", "Bajo", "Medio", "Alto", "Medio", "Alto", "Bajo", "Alto", "Medio", "Alto", "Alto", "Bajo", "Medio", "Alto", "Medio", "Alto", "Alto"];
const participaciones = ["Frecuente", "Frecuente", "Ocasional", "Frecuente", "Poca", "Frecuente", "Ocasional", "Frecuente", "Muy frecuente", "Ocasional", "Frecuente", "Poca", "Muy frecuente", "Frecuente", "Poca", "Ocasional", "Frecuente", "Ocasional", "Muy frecuente", "Frecuente"];
const trabajos = ["Excelente", "Bueno", "Bueno", "Excelente", "Regular", "Bueno", "Regular", "Excelente", "Excelente", "Bueno", "Regular", "Bueno", "Excelente", "Bueno", "Deficiente", "Bueno", "Excelente", "Bueno", "Excelente", "Bueno"];
const respetos = ["Siempre", "Siempre", "Generalmente", "Siempre", "A veces", "Generalmente", "A veces", "Siempre", "Siempre", "Generalmente", "Generalmente", "A veces", "Siempre", "Siempre", "A veces", "Generalmente", "Siempre", "Generalmente", "Siempre", "Siempre"];
const autonomias = ["Alta", "Alta", "Media", "Alta", "Baja", "Media", "Baja", "Alta", "Alta", "Media", "Media", "Baja", "Alta", "Media", "Baja", "Media", "Alta", "Media", "Alta", "Alta"];

const evaluacionesPregunta: Array<"Muy bien" | "Bien" | "Regular" | "Mal" | "No participó"> = ["Muy bien", "Bien", "Regular", "Muy bien", "No participó", "Bien", "Muy bien", "Regular", "Bien", "Mal", "Muy bien", "Bien", "No participó", "Muy bien", "Regular", "Bien", "Muy bien", "Mal", "Bien", "Muy bien"];

const temasPreguntas = [
  "Fracciones equivalentes",
  "Ecuaciones de primer grado",
  "Teorema de Pitágoras",
  "Proporcionalidad directa",
  "Áreas de figuras planas",
  "Sistemas de ecuaciones",
  "Funciones lineales",
  "Polinomios",
  "Factorización",
  "Probabilidad",
];

const escalasConceptuales = ["MB" /*10*/,"MB"/*9*/,"B"/*8*/,"MB"/*10*/,"R"/*6*/,"B"/*7*/,"B"/*8*/,"MB"/*9*/,"MB"/*10*/,"B"/*7*/,"R"/*6*/,"B"/*8*/,"MB"/*10*/,"B"/*7*/,"I"/*4*/,"B"/*8*/,"MB"/*9*/,"R"/*5*/,"MB"/*10*/,"B"/*8*/];
const notasIndividuales = [10, 9, 8, 10, 6, 7, 8, 9, 10, 7, 6, 8, 10, 7, 4, 8, 9, 5, 10, 8];

function generateAsistencia(eIdx: number): { [key: string]: string | number } {
  const fechas: { [key: string]: string | number } = {};
  let presente = 0;
  let ausente = 0;
  let tarde = 0;
  const totalClases = 20;

  for (let i = 1; i <= totalClases; i++) {
    const dia = i <= 5 ? `0${i}` : `${i}`;
    const fechaKey = `2025-03-${dia}`;
    const rand = Math.random();
    if (rand < 0.7) {
      fechas[fechaKey] = "P";
      presente++;
    } else if (rand < 0.9) {
      fechas[fechaKey] = "A";
      ausente++;
    } else {
      fechas[fechaKey] = "T";
      tarde++;
    }
  }
  fechas["totalPresente"] = presente;
  fechas["totalAusente"] = ausente;
  fechas["totalTarde"] = tarde;
  fechas["pctAsistencia"] = Math.round(((presente + tarde * 0.5) / totalClases) * 100);
  return fechas;
}

function generateConsolidado(eIdx: number, cursoNombre: string): ConsolidadoRow {
  const e = estudiantes[eIdx];
  const asistencia = generateAsistencia(eIdx);
  const pctAsist = asistencia.pctAsistencia as number;
  return {
    id: e.id,
    estudiante: `${e.apellido}, ${e.nombre}`,
    curso: cursoNombre,
    asistenciaPct: pctAsist,
    evalCualitativa: compromisos[eIdx] === "Alto" ? "Destacado" : compromisos[eIdx] === "Medio" ? "Adecuado" : "Requiere acompañamiento",
    promedioEval: notasIndividuales[eIdx],
    estado: estados[eIdx],
    observaciones: "",
  };
}

function generateEvolucion(eIdx: number): EvolucionRow {
  const e = estudiantes[eIdx];
  return {
    id: e.id,
    estudiante: `${e.apellido}, ${e.nombre}`,
    compromiso: compromisos[eIdx],
    participacion: participaciones[eIdx],
    trabajoEnEquipo: trabajos[eIdx],
    respetoNormas: respetos[eIdx],
    autonomia: autonomias[eIdx],
    observaciones: "",
  };
}

function generatePreguntas(): PreguntaRow[] {
  return temasPreguntas.map((tema, idx) => {
    const dia = idx + 1;
    const fechaKey = `2025-04-${dia < 10 ? `0${dia}` : dia}`;
    return {
      id: idx + 1,
      fecha: fechaKey,
      pregunta: `Problema ${idx + 1}: ${tema}`,
      tema: tema,
      estudiantes: estudiantes.slice(0, 8).map((e, eIdx) => ({
        nombre: `${e.apellido}, ${e.nombre}`,
        instalo: Math.random() > 0.3,
        evaluacion: evaluacionesPregunta[(eIdx + idx) % evaluacionesPregunta.length],
      })),
    };
  });
}

function generateEvalGrupal(cursoIdx: number): EvalGrupalRow[] {
  const temas = [
    "Proyecto integrador - Geometría",
    "Investigación - Estadística aplicada",
    "Debate - Resolución de problemas",
    "Presentación - Funciones matemáticas",
  ];
  const tipos: Array<"Grupal" | "Individual"> = ["Grupal", "Individual", "Grupal", "Individual"];
  const resultados: EvalGrupalRow[] = [];
  temas.forEach((tema, idx) => {
    const numGrupos = 4;
    for (let g = 1; g <= numGrupos; g++) {
      resultados.push({
        id: idx * numGrupos + g,
        instancia: `Instancia ${idx + 1}`,
        tipo: tipos[idx],
        tema: tema,
        integrantes:
          tipos[idx] === "Grupal"
            ? `${estudiantes[g * 4 - 4]?.apellido ?? "?"}, ${estudiantes[g * 4 - 3]?.apellido ?? "?"}, ${estudiantes[g * 4 - 2]?.apellido ?? "?"}, ${estudiantes[g * 4 - 1]?.apellido ?? "?"}`
            : `${estudiantes[g + cursoIdx * 2]?.apellido ?? "?"}, ${estudiantes[g + cursoIdx * 2 + 1]?.apellido ?? "?"}`,
        nota: Math.floor(Math.random() * 4) + 7,
        observaciones: "",
      });
    }
  });
  return resultados;
}

function generateEvalIndividual(numEval: number, cursoIdx: number): EvalIndividualRow[] {
  const temasEval = [
    "Números enteros y racionales",
    "Álgebra - Expresiones y ecuaciones",
    "Geometría y medida",
    "Funciones y gráficos",
    "Estadística y probabilidad",
    "Proporcionalidad y porcentajes",
    "Potencias y raíces",
    "Polinomios y factorización",
  ];
  return estudiantes.map((e, eIdx) => {
    const variacion = Math.floor(Math.random() * 3) - 1;
    const nota = Math.max(2, Math.min(10, notasIndividuales[eIdx] + variacion));
    let escala = "B";
    if (nota >= 9) escala = "MB";
    else if (nota >= 7) escala = "B";
    else if (nota >= 6) escala = "R";
    else escala = "I";
    return {
      id: e.id,
      estudiante: `${e.apellido}, ${e.nombre}`,
      nota: nota,
      escalaConceptual: escala,
      fecha: `2025-0${numEval + 2}-15`,
      tema: temasEval[(eIdx + numEval) % temasEval.length],
      observaciones: "",
    };
  });
}

// Generar los 8 cursos
const cursosConfig = [
  { nombre: "Matemática", anio: "1er Año", division: "1ra A", turno: "Mañana" },
  { nombre: "Matemática", anio: "1er Año", division: "1ra B", turno: "Mañana" },
  { nombre: "Matemática", anio: "2do Año", division: "2da A", turno: "Mañana" },
  { nombre: "Matemática", anio: "2do Año", division: "2da B", turno: "Tarde" },
  { nombre: "Matemática", anio: "3er Año", division: "3ra A", turno: "Mañana" },
  { nombre: "Matemática", anio: "3er Año", division: "3ra B", turno: "Tarde" },
  { nombre: "Matemática", anio: "4to Año", division: "4ta A", turno: "Mañana" },
  { nombre: "Matemática", anio: "5to Año", division: "5ta A", turno: "Tarde" },
];

export const cursos: CursoData[] = cursosConfig.map((config, cursoIdx) => ({
  id: cursoIdx + 1,
  nombre: config.nombre,
  anio: config.anio,
  division: config.division,
  turno: config.turno,
  estudiantesCount: 20,
  consolidado: estudiantes.map((_, eIdx) => generateConsolidado(eIdx, `${config.anio} ${config.division}`)),
  asistencia: estudiantes.map((e, eIdx) => {
    const asist = generateAsistencia(eIdx);
    return {
      id: e.id,
      estudiante: `${e.apellido}, ${e.nombre}`,
      ...asist,
    } as AsistenciaRow;
  }),
  evolucion: estudiantes.map((_, eIdx) => generateEvolucion(eIdx)),
  preguntas: generatePreguntas(),
  evalGrupal: generateEvalGrupal(cursoIdx),
  evalIndividual1: generateEvalIndividual(1, cursoIdx),
  evalIndividual2: generateEvalIndividual(2, cursoIdx),
  evalIndividual3: generateEvalIndividual(3, cursoIdx),
  evalIndividual4: generateEvalIndividual(4, cursoIdx),
}));

// Columnas por pestaña
export const columnasAsistencia = [
  "2025-03-01", "2025-03-02", "2025-03-03", "2025-03-04", "2025-03-05",
  "2025-03-06", "2025-03-07", "2025-03-08", "2025-03-09", "2025-03-10",
  "2025-03-11", "2025-03-12", "2025-03-13", "2025-03-14", "2025-03-15",
  "2025-03-16", "2025-03-17", "2025-03-18", "2025-03-19", "2025-03-20",
];

export const pestañas = [
  { key: "consolidado", label: "Consolidado", icon: "LayoutDashboard" as const },
  { key: "asistencia", label: "Asistencia", icon: "CalendarCheck" as const },
  { key: "evolucion", label: "Evolución", icon: "TrendingUp" as const },
  { key: "preguntas", label: "Preguntas del Día", icon: "HelpCircle" as const },
  { key: "evalGrupal", label: "Eval. Grupales", icon: "Users" as const },
  { key: "evalIndividual1", label: "Eval. Individual N°1", icon: "ClipboardList" as const },
  { key: "evalIndividual2", label: "Eval. Individual N°2", icon: "ClipboardList" as const },
  { key: "evalIndividual3", label: "Eval. Individual N°3", icon: "ClipboardList" as const },
  { key: "evalIndividual4", label: "Eval. Individual N°4", icon: "ClipboardList" as const },
];

"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import {
  ArrowLeft,
  Search,
  Loader2,
  AlertTriangle,
  RefreshCw,
  Pencil,
  Save,
  X,
} from "lucide-react";

interface CursoFromAPI {
  id: string;
  nombre: string;
  anio: string;
  division: string;
  sheetId: string;
  tabNames: string[];
}

interface SheetData {
  headers: string[];
  rows: Record<string, string>[];
  error?: string;
  totalRows?: number;
  headerRowOffset?: number;
}

interface TabData {
  [tabName: string]: SheetData;
}

interface CourseViewProps {
  curso: CursoFromAPI;
  onBack: () => void;
}

function getAsistenciaColor(val: string): string {
  const v = val.toUpperCase().trim();
  switch (v) {
    case "P":
    case "PRESENTE":
      return "bg-emerald-100 text-emerald-700";
    case "A":
    case "AUSENTE":
      return "bg-red-100 text-red-700";
    case "T":
    case "TARDE":
      return "bg-amber-100 text-amber-700";
    case "AJ":
    case "AUS. JUSTIFICADA":
      return "bg-blue-100 text-blue-700";
    case "TJ":
      return "bg-purple-100 text-purple-700";
    case "C-19":
      return "bg-gray-100 text-gray-600";
    default:
      return "";
  }
}

function getNotaColor(val: string): string {
  const num = parseFloat(val);
  if (isNaN(num)) return "";
  if (num >= 8) return "bg-emerald-100 text-emerald-700 font-bold";
  if (num >= 6) return "bg-amber-100 text-amber-700 font-bold";
  if (num > 0) return "bg-red-100 text-red-700 font-bold";
  return "bg-slate-100 text-slate-400";
}

function isAsistenciaHeader(header: string): boolean {
  const h = header.toLowerCase();
  return h.includes("asistencia") || h.includes("presente") || h.includes("ausente");
}

function isNotaHeader(header: string): boolean {
  const h = header.toLowerCase().trim();
  return (
    h.startsWith("n") && (h.length <= 3 || h.includes("nota")) ||
    h === "cf" ||
    h.includes("recuper") ||
    h.includes("pondera") ||
    h.includes("neto") ||
    h === "individual" ||
    h === "grupal" ||
    h.includes("%")
  );
}

function isDateHeader(header: string): boolean {
  // Matches formats like 2026-03-30, 30/03/2026, etc.
  return /^\d{4}-\d{2}-\d{2}$/.test(header) || /^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(header);
}

function CellValue({ value, header }: { value: string; header: string }) {
  if (!value) return <span className="text-slate-300">—</span>;

  // Attendance values (P, A, AJ, TJ, T, C-19)
  const upperVal = value.toUpperCase().trim();
  if (["P", "A", "AJ", "TJ", "T", "C-19", "PRESENTE", "AUSENTE", "TARDE"].includes(upperVal)) {
    return (
      <span className={`inline-flex items-center justify-center size-7 rounded-md text-xs font-bold ${getAsistenciaColor(upperVal)}`}>
        {upperVal}
      </span>
    );
  }

  // Date columns - attendance values
  if (isDateHeader(header) && ["P", "A", "AJ", "TJ", "T", "C-19"].includes(upperVal)) {
    return (
      <span className={`inline-flex items-center justify-center size-7 rounded-md text-xs font-bold ${getAsistenciaColor(upperVal)}`}>
        {upperVal}
      </span>
    );
  }

  // Numeric grades
  const num = parseFloat(value);
  if (!isNaN(num) && isNotaHeader(header)) {
    return (
      <span className={`inline-flex items-center justify-center size-7 rounded-lg text-xs ${getNotaColor(value)}`}>
        {value}
      </span>
    );
  }

  // NC (No calificado)
  if (upperVal === "NC") {
    return <span className="text-xs text-slate-400 italic">NC</span>;
  }

  // Regular text
  return <span className="text-sm">{value}</span>;
}

function DynamicSheetTab({ sheetId, tabName }: { sheetId: string; tabName: string }) {
  const [data, setData] = useState<SheetData | null>(null);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [paginaCol, setPaginaCol] = useState(0);
  const [editCell, setEditCell] = useState<{ row: number; col: string } | null>(null);
  const [editValue, setEditValue] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchTabData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/sheets?id=${encodeURIComponent(sheetId)}&tab=${encodeURIComponent(tabName)}`);
      if (!res.ok) throw new Error("Error al cargar datos");
      const json = await res.json();
      setData(json);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTabData();
  }, [sheetId, tabName]);

  const MAX_COLS = 12;

  const filteredRows = useMemo(() => {
    if (!data) return [];
    if (!busqueda) return data.rows;
    return data.rows.filter((row) => {
      return Object.values(row).some((val) =>
        val.toLowerCase().includes(busqueda.toLowerCase())
      );
    });
  }, [data, busqueda]);

  // Calcular la referencia de celda de Google Sheets (A1, B2, etc.)
  const getCellRef = (colIdx: number, rowIdx: number): string => {
    // Convertir indice de columna a letra (A, B, C, ..., Z, AA, AB, ...)
    let colLetter = "";
    let c = colIdx;
    while (c >= 0) {
      colLetter = String.fromCharCode(65 + (c % 26)) + colLetter;
      c = Math.floor(c / 26) - 1;
    }
    // headerRowOffset es la fila real en Google Sheets donde estan los headers
    // rowIdx + 1 es el offset desde los headers (data.rows[0] es la primer fila despues de headers)
    const headerOffset = data?.headerRowOffset || 1;
    const row = headerOffset + rowIdx + 1;
    return `${colLetter}${row}`;
  };

  // Iniciar edicion de una celda
  const startEdit = (rowIdx: number, colName: string, value: string) => {
    setEditCell({ row: rowIdx, col: colName });
    setEditValue(value);
  };

  // Guardar edicion
  const saveEdit = async () => {
    if (!editCell || !data) return;
    setSaving(true);
    try {
      const colIdx = data.headers.indexOf(editCell.col);
      if (colIdx === -1) return;

      const cellRef = getCellRef(colIdx, editCell.row);

      const res = await fetch("/api/sheets/write", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sheetId,
          tab: tabName,
          cellRef,
          value: editValue,
        }),
      });

      if (!res.ok) throw new Error("Error al guardar");

      // Actualizar datos localmente
      setData((prev) => {
        if (!prev) return prev;
        const newRows = [...prev.rows];
        newRows[editCell.row] = { ...newRows[editCell.row], [editCell.col]: editValue };
        return { ...prev, rows: newRows };
      });

      setEditCell(null);
    } catch {
      alert("Error al guardar el cambio. Intenta de nuevo.");
    } finally {
      setSaving(false);
    }
  };

  // Cancelar edicion
  const cancelEdit = () => {
    setEditCell(null);
    setEditValue("");
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Loader2 className="size-6 text-emerald-500 animate-spin mb-3" />
        <p className="text-sm text-slate-500">Cargando {tabName}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-l-4 border-l-red-500 border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="size-5 text-red-500 shrink-0" />
            <div>
              <p className="font-medium text-red-700">Error al cargar {tabName}</p>
              <p className="text-sm text-slate-500 mt-1">{error}</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={fetchTabData}>
                <RefreshCw className="size-3" /> Reintentar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.headers.length === 0) {
    return (
      <div className="text-center py-16 text-slate-400">
        <p>No hay datos en la pestaña "{tabName}"</p>
      </div>
    );
  }

  const totalCols = data.headers.length;
  const totalPaginas = Math.ceil(totalCols / MAX_COLS);
  const inicio = paginaCol * MAX_COLS;
  const fin = Math.min(inicio + MAX_COLS, totalCols);
  const headersVisible = data.headers.slice(inicio, fin);
  const studentColIdx = data.headers.findIndex((h) => h.toLowerCase().includes("estudiante"));

  return (
    <div className="space-y-4">
      {/* Search and column pagination */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <Input
            placeholder="Buscar estudiante..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="pl-9"
          />
        </div>
        {totalPaginas > 1 && (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setPaginaCol(Math.max(0, paginaCol - 1))} disabled={paginaCol === 0}>
              ← Anterior
            </Button>
            <span className="text-sm text-slate-600">
              {inicio + 1}-{fin} de {totalCols} columnas
            </span>
            <Button variant="outline" size="sm" onClick={() => setPaginaCol(Math.min(totalPaginas - 1, paginaCol + 1))} disabled={paginaCol >= totalPaginas - 1}>
              Siguiente →
            </Button>
          </div>
        )}
      </div>

      {/* Legend for attendance tabs */}
      {tabName.toLowerCase().includes("asistencia") && (
        <div className="flex flex-wrap gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1"><span className="inline-flex items-center justify-center size-5 rounded bg-emerald-100 text-emerald-700 font-bold">P</span> Presente</span>
          <span className="flex items-center gap-1"><span className="inline-flex items-center justify-center size-5 rounded bg-red-100 text-red-700 font-bold">A</span> Ausente</span>
          <span className="flex items-center gap-1"><span className="inline-flex items-center justify-center size-5 rounded bg-amber-100 text-amber-700 font-bold">T</span> Tarde</span>
          <span className="flex items-center gap-1"><span className="inline-flex items-center justify-center size-5 rounded bg-blue-100 text-blue-700 font-bold">AJ</span> Aus. Justificada</span>
          <span className="flex items-center gap-1"><span className="inline-flex items-center justify-center size-5 rounded bg-purple-100 text-purple-700 font-bold">TJ</span> Trabajo</span>
        </div>
      )}

      {/* Data table */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  {headersVisible.map((header, idx) => {
                    const isStudent = idx === studentColIdx - inicio;
                    return (
                      <TableHead
                        key={`${header}-${idx}`}
                        className={`min-w-[100px] ${isStudent ? "sticky left-0 bg-slate-50 z-10 min-w-[200px]" : ""} ${isDateHeader(header) ? "text-center min-w-[60px]" : ""}`}
                      >
                        <span className={isDateHeader(header) ? "text-[11px]" : ""}>{header}</span>
                      </TableHead>
                    );
                  })}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRows.map((row, rowIdx) => (
                  <TableRow key={rowIdx} className="hover:bg-slate-50">
                    {headersVisible.map((header, colIdx) => {
                      const isStudent = colIdx === (studentColIdx - inicio);
                      const value = row[header] || "";
                      const isEditing = editCell?.row === rowIdx && editCell?.col === header;

                      return (
                        <TableCell
                          key={`${header}-${colIdx}`}
                          className={`whitespace-nowrap ${isStudent ? "sticky left-0 bg-white z-10 font-medium" : ""}`}
                        >
                          {isEditing ? (
                            <div className="flex items-center gap-1">
                              <Input
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                className="h-7 text-xs min-w-[60px]"
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") saveEdit();
                                  if (e.key === "Escape") cancelEdit();
                                }}
                                autoFocus
                                disabled={saving}
                              />
                              <Button size="icon" variant="ghost" className="size-6 shrink-0" onClick={saveEdit} disabled={saving}>
                                <Save className="size-3 text-emerald-600" />
                              </Button>
                              <Button size="icon" variant="ghost" className="size-6 shrink-0" onClick={cancelEdit}>
                                <X className="size-3 text-slate-400" />
                              </Button>
                            </div>
                          ) : (
                            <span
                              className="cursor-pointer hover:ring-1 hover:ring-emerald-300 hover:rounded-md transition-all p-0.5 inline-block min-h-[24px]"
                              onClick={() => !isStudent && startEdit(rowIdx, header, value)}
                              title={!isStudent ? "Clic para editar" : undefined}
                            >
                              <CellValue value={value} header={header} />
                            </span>
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
                {filteredRows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={headersVisible.length} className="text-center py-8 text-slate-400">
                      {busqueda ? "No se encontraron resultados" : "Sin datos"}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      <p className="text-xs text-slate-400 text-right">
        {filteredRows.length} de {data.rows.length} registros · <span className="text-emerald-500">Clic en cualquier celda para editar</span>
      </p>
    </div>
  );
}

// ============= MAIN COURSE VIEW =============
export default function CourseView({ curso, onBack }: CourseViewProps) {
  const [pestañaActiva, setPestañaActiva] = useState(curso.tabNames[0] || "");

  useEffect(() => {
    if (curso.tabNames.length > 0) {
      setPestañaActiva(curso.tabNames[0]);
    }
  }, [curso.tabNames]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={onBack} className="shrink-0">
                <ArrowLeft className="size-5" />
              </Button>
              <div>
                <h1 className="text-lg font-bold text-slate-900">{curso.nombre}</h1>
                <p className="text-sm text-slate-500">
                  {curso.tabNames.length} pestañas · {curso.anio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {curso.tabNames.length > 0 ? (
          <Tabs value={pestañaActiva} onValueChange={setPestañaActiva}>
            {/* Tab navigation - scrollable on mobile */}
            <div className="overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
              <TabsList className="inline-flex w-auto">
                {curso.tabNames.map((tab) => (
                  <TabsTrigger key={tab} value={tab} className="text-xs sm:text-sm whitespace-nowrap">
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {curso.tabNames.map((tab) => (
              <TabsContent key={tab} value={tab} className="mt-4">
                <DynamicSheetTab sheetId={curso.sheetId} tabName={tab} />
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          <div className="text-center py-20 text-slate-400">
            <AlertTriangle className="size-8 mx-auto mb-3" />
            <p>No se encontraron pestañas en esta planilla</p>
            <p className="text-sm mt-1">
              Verifica que el service account tenga permisos de editor en esta planilla.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

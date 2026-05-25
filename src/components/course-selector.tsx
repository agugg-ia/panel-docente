"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface CursoFromAPI {
  id: string;
  nombre: string;
  anio: string;
  division: string;
  sheetId: string;
  tabNames: string[];
  error?: string;
}

interface CourseSelectorProps {
  onSelect: (curso: CursoFromAPI) => void;
}

export default function CourseSelector({ onSelect }: CourseSelectorProps) {
  const [cursos, setCursos] = useState<CursoFromAPI[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCursos = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/cursos");
      if (!res.ok) throw new Error("Error al cargar cursos");
      const data = await res.json();
      setCursos(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCursos();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                <GraduationCap className="size-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Panel Docente</h1>
                <p className="text-sm text-slate-500">Seguimiento academico de cursos</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={fetchCursos} disabled={loading}>
              <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline ml-2">Actualizar</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-lg bg-emerald-50">
                <BookOpen className="size-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{cursos.length}</p>
                <p className="text-xs text-slate-500">Cursos</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-lg bg-teal-50">
                <Users className="size-5 text-teal-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {cursos.filter((c) => !c.error).length}
                </p>
                <p className="text-xs text-slate-500">Conectados</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm col-span-2 sm:col-span-1">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-lg bg-amber-50">
                <AlertTriangle className="size-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {cursos.filter((c) => c.error).length}
                </p>
                <p className="text-xs text-slate-500">Con error</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="size-8 text-emerald-500 animate-spin mb-4" />
            <p className="text-slate-500">Conectando con Google Sheets...</p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <Card className="border-0 shadow-sm border-l-4 border-l-red-500">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="size-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-red-700">Error de conexion</p>
                  <p className="text-sm text-slate-600 mt-1">
                    No se pudieron cargar los cursos. Verifica que las variables de entorno
                    GOOGLE_CLIENT_EMAIL y GOOGLE_PRIVATE_KEY esten configuradas en Vercel.
                  </p>
                  <p className="text-xs text-slate-400 mt-2">Detalle: {error}</p>
                  <Button variant="outline" size="sm" className="mt-3" onClick={fetchCursos}>
                    Reintentar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Course grid */}
        {!loading && !error && (
          <>
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-1">Seleccionar curso</h2>
              <p className="text-sm text-slate-500">Hace clic en un curso para ver y gestionar el seguimiento</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {cursos.map((curso) => {
                const hasError = !!curso.error;
                const tabCount = curso.tabNames.length;
                const colores = [
                  "from-emerald-500 to-teal-600",
                  "from-violet-500 to-purple-600",
                  "from-amber-500 to-orange-600",
                  "from-rose-500 to-pink-600",
                  "from-cyan-500 to-blue-600",
                  "from-lime-500 to-green-600",
                  "from-fuchsia-500 to-pink-600",
                  "from-sky-500 to-indigo-600",
                ];
                const colorIdx = CURSOS_CONFIG.findIndex((c) => c.id === curso.id);
                const color = colores[colorIdx >= 0 ? colorIdx : 0];

                return (
                  <Card
                    key={curso.id}
                    className={`group cursor-pointer border-0 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${hasError ? "opacity-60" : ""}`}
                    onClick={() => !hasError && onSelect(curso)}
                  >
                    <CardHeader className="pb-2 px-5 pt-5">
                      <div className="flex items-start justify-between">
                        <div className={`flex items-center justify-center size-10 rounded-lg bg-gradient-to-br ${color} text-white shadow-sm`}>
                          <BookOpen className="size-5" />
                        </div>
                        {hasError ? (
                          <Badge variant="destructive" className="text-xs">Error</Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">{tabCount} pestañas</Badge>
                        )}
                      </div>
                      <CardTitle className="text-base mt-3 text-slate-900">
                        {curso.nombre}
                      </CardTitle>
                      <p className="text-sm text-slate-500">
                        {curso.anio} · {curso.division}
                      </p>
                    </CardHeader>
                    <CardContent className="px-5 pb-5">
                      {hasError ? (
                        <p className="text-xs text-red-500 flex items-center gap-1">
                          <AlertTriangle className="size-3" />
                          {curso.error}
                        </p>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {curso.tabNames.slice(0, 4).map((tab) => (
                            <Badge key={tab} variant="outline" className="text-[11px] font-normal">
                              {tab}
                            </Badge>
                          ))}
                          {tabCount > 4 && (
                            <Badge variant="outline" className="text-[11px] font-normal text-slate-400">
                              +{tabCount - 4} más
                            </Badge>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

const CURSOS_CONFIG = [
  { id: "3E" }, { id: "4B" }, { id: "4D" }, { id: "4E" },
  { id: "5C" }, { id: "5E" }, { id: "6C" }, { id: "6D" },
];

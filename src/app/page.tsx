"use client";

import React, { useState } from "react";
import CourseSelector from "@/components/course-selector";
import CourseView from "@/components/course-view";

interface CursoFromAPI {
  id: string;
  nombre: string;
  anio: string;
  division: string;
  sheetId: string;
  tabNames: string[];
}

export default function Home() {
  const [cursoSeleccionado, setCursoSeleccionado] = useState<CursoFromAPI | null>(null);

  if (cursoSeleccionado) {
    return (
      <CourseView
        curso={cursoSeleccionado}
        onBack={() => setCursoSeleccionado(null)}
      />
    );
  }

  return <CourseSelector onSelect={setCursoSeleccionado} />;
}

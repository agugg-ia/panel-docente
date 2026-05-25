import { NextResponse } from "next/server";
import { getAllCursos } from "@/lib/google-sheets";

export async function GET() {
  try {
    const cursos = await getAllCursos();
    return NextResponse.json(cursos);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error desconocido";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

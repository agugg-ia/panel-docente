import { NextRequest, NextResponse } from "next/server";
import { updateCell } from "@/lib/google-sheets";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sheetId, tab, cellRef, value } = body;

    if (!sheetId || !tab || !cellRef || value === undefined) {
      return NextResponse.json(
        { error: "Faltan parámetros: sheetId, tab, cellRef, value" },
        { status: 400 }
      );
    }

    const result = await updateCell(sheetId, tab, cellRef, String(value));

    if (result.success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error desconocido";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

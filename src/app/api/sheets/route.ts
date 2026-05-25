import { NextRequest, NextResponse } from "next/server";
import { getSheetData } from "@/lib/google-sheets";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const sheetId = searchParams.get("id");
  const tab = searchParams.get("tab");

  if (!sheetId || !tab) {
    return NextResponse.json(
      { error: "Faltan parámetros: id (sheet ID) y tab (nombre de pestaña)" },
      { status: 400 }
    );
  }

  try {
    const data = await getSheetData(sheetId, tab);
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error desconocido";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

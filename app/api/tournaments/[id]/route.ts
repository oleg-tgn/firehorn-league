import { NextRequest, NextResponse } from "next/server";
import { updateTournament } from "@/features/tournaments/mutations";
import { getTournamentById } from "@/lib/tournaments";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const tournament = await getTournamentById(id);

  if (!tournament) {
    return NextResponse.json(
      { ok: false, error: "Tournament not found." },
      { status: 404 },
    );
  }

  return NextResponse.json({ ok: true, tournament });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await req.json();
  const { status, body: payload } = await updateTournament(id, body);
  return NextResponse.json(payload, { status });
}

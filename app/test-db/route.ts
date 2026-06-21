import { NextResponse } from "next/server";
import { getAllTournaments } from "@/lib/tournaments";

// Temporary connectivity check. Visit /test-db — returns the tournament count
// if the DB is reachable, or the connection error otherwise. Delete once the
// admin is wired up.
export async function GET() {
  try {
    const tournaments = await getAllTournaments();
    return NextResponse.json({ ok: true, count: tournaments.length });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}

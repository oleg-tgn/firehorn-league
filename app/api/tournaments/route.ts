import { NextRequest, NextResponse } from "next/server";
import { createTournament } from "@/features/tournaments/mutations";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { status, body: payload } = await createTournament(body);
  return NextResponse.json(payload, { status });
}

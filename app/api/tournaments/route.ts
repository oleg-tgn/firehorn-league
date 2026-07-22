import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import slugify from "slugify";
import { connectDB } from "@/lib/mongoose";
import { TournamentModel } from "@/models/Tournament";
import { tournamentSchema } from "@/app/admin/create/schema";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = tournamentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten() },
        { status: 422 },
      );
    }

    const { number, title, date, venue, bracket, individualStandings } =
      parsed.data;

    const slug = slugify(title.en, { lower: true, strict: true });

    const individualStandingsArray = individualStandings
      ? individualStandings
          .split("\n")
          .map((w) => w.trim())
          .filter(Boolean)
      : [];

    await connectDB();

    const tournament = await TournamentModel.create({
      slug,
      number,
      title,
      date: date ? new Date(date) : undefined,
      venue,
      bracket,
      individualStandings: individualStandingsArray,
    });

    revalidatePath("/[locale]", "page");
    revalidatePath("/[locale]/tournaments/[id]", "page");

    return NextResponse.json({ ok: true, id: tournament._id }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    // Duplicate key (slug or number already exists)
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      (err as { code: number }).code === 11000
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "A tournament with this number or slug already exists.",
        },
        { status: 409 },
      );
    }
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

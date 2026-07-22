import { revalidatePath } from "next/cache";
import slugify from "slugify";
import { connectDB } from "@/lib/mongoose";
import { TournamentModel } from "@/models/Tournament";
import { tournamentSchema } from "./schema";

type MutationOutcome = { status: number; body: Record<string, unknown> };

function isDuplicateKeyError(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code: number }).code === 11000
  );
}

function toIndividualStandingsArray(individualStandings?: string): string[] {
  return individualStandings
    ? individualStandings
        .split("\n")
        .map((w) => w.trim())
        .filter(Boolean)
    : [];
}

function revalidateTournamentPages() {
  revalidatePath("/[locale]", "page");
  revalidatePath("/[locale]/tournaments/[id]", "page");
}

export async function createTournament(
  input: unknown,
): Promise<MutationOutcome> {
  const parsed = tournamentSchema.safeParse(input);
  if (!parsed.success) {
    return { status: 422, body: { ok: false, errors: parsed.error.flatten() } };
  }

  const { number, title, date, venue, bracket, individualStandings } =
    parsed.data;
  const slug = slugify(title.en, { lower: true, strict: true });

  try {
    await connectDB();

    const tournament = await TournamentModel.create({
      slug,
      number,
      title,
      date: date ? new Date(date) : undefined,
      venue,
      bracket,
      individualStandings: toIndividualStandingsArray(individualStandings),
    });

    revalidateTournamentPages();

    return { status: 201, body: { ok: true, id: tournament._id } };
  } catch (err: unknown) {
    if (isDuplicateKeyError(err)) {
      return {
        status: 409,
        body: {
          ok: false,
          error: "A tournament with this number or slug already exists.",
        },
      };
    }
    const message = err instanceof Error ? err.message : String(err);
    return { status: 500, body: { ok: false, error: message } };
  }
}

export async function updateTournament(
  id: string,
  input: unknown,
): Promise<MutationOutcome> {
  const parsed = tournamentSchema.safeParse(input);
  if (!parsed.success) {
    return { status: 422, body: { ok: false, errors: parsed.error.flatten() } };
  }

  const { number, title, date, venue, bracket, individualStandings } =
    parsed.data;

  try {
    await connectDB();

    const tournament = await TournamentModel.findByIdAndUpdate(
      id,
      {
        number,
        title,
        date: date ? new Date(date) : undefined,
        venue,
        bracket,
        individualStandings: toIndividualStandingsArray(individualStandings),
      },
      { new: true, runValidators: true },
    );

    if (!tournament) {
      return { status: 404, body: { ok: false, error: "Tournament not found." } };
    }

    revalidateTournamentPages();

    return { status: 200, body: { ok: true, id: tournament._id } };
  } catch (err: unknown) {
    if (isDuplicateKeyError(err)) {
      return {
        status: 409,
        body: {
          ok: false,
          error: "A tournament with this number or slug already exists.",
        },
      };
    }
    const message = err instanceof Error ? err.message : String(err);
    return { status: 500, body: { ok: false, error: message } };
  }
}

"use server";

import { revalidatePath } from "next/cache";
import slugify from "slugify";
import { connectDB } from "@/lib/mongoose";
import { requireSession } from "@/lib/session";
import { TournamentModel } from "@/models/Tournament";
import { tournamentSchema, type TournamentFormValues } from "./schema";
import type { TournamentSubmitResult } from "./tournament-form";

const GENERIC_ERROR = "Something went wrong. Please try again.";

function isDuplicateKeyError(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code: number }).code === 11000
  );
}

function revalidateTournamentPages() {
  revalidatePath("/[locale]", "page");
  revalidatePath("/[locale]/tournaments/[id]", "page");
  revalidatePath("/[locale]/players", "page");
}

export async function createTournament(
  input: TournamentFormValues,
): Promise<TournamentSubmitResult> {
  try {
    await requireSession();
  } catch {
    return { ok: false, error: "Unauthorized" };
  }

  const parsed = tournamentSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const {
    number,
    title,
    date,
    format,
    banner,
    venue,
    bracket,
    teams,
    individualStandings,
    videos,
    photos,
    sponsors,
    vkPhotoUrl,
    googlePhotoUrl,
  } = parsed.data;
  const slug = slugify(title.en, { lower: true, strict: true });

  try {
    await connectDB();

    await TournamentModel.create({
      slug,
      number,
      title,
      date: date ? new Date(date) : undefined,
      format,
      banner,
      venue,
      bracket,
      teams,
      individualStandings,
      videos,
      photos,
      sponsors,
      vkPhotoUrl,
      googlePhotoUrl,
    });

    revalidateTournamentPages();

    return { ok: true };
  } catch (err: unknown) {
    if (isDuplicateKeyError(err)) {
      return {
        ok: false,
        error: "A tournament with this number or slug already exists.",
      };
    }
    console.error("createTournament failed", err);
    return { ok: false, error: GENERIC_ERROR };
  }
}

export async function updateTournament(
  id: string,
  input: TournamentFormValues,
): Promise<TournamentSubmitResult> {
  try {
    await requireSession();
  } catch {
    return { ok: false, error: "Unauthorized" };
  }

  const parsed = tournamentSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const {
    number,
    title,
    date,
    format,
    banner,
    venue,
    bracket,
    teams,
    individualStandings,
    videos,
    photos,
    sponsors,
    vkPhotoUrl,
    googlePhotoUrl,
  } = parsed.data;
  const slug = slugify(title.en, { lower: true, strict: true });

  try {
    await connectDB();

    const tournament = await TournamentModel.findByIdAndUpdate(
      id,
      {
        slug,
        number,
        title,
        date: date ? new Date(date) : undefined,
        format,
        banner,
        venue,
        bracket,
        teams,
        individualStandings,
        videos,
        photos,
        sponsors,
        vkPhotoUrl,
        googlePhotoUrl,
      },
      { new: true, runValidators: true },
    );

    if (!tournament) {
      return { ok: false, error: "Tournament not found." };
    }

    revalidateTournamentPages();

    return { ok: true };
  } catch (err: unknown) {
    if (isDuplicateKeyError(err)) {
      return {
        ok: false,
        error: "A tournament with this number or slug already exists.",
      };
    }
    console.error("updateTournament failed", err);
    return { ok: false, error: GENERIC_ERROR };
  }
}

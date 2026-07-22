"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { tournamentsApi } from "@/features/tournaments/api";
import {
  TournamentForm,
  TournamentSubmitResult,
} from "@/features/tournaments/tournament-form";
import { TournamentFormValues } from "@/features/tournaments/schema";
import type { TournamentDTO } from "@/lib/tournaments";

function toFormValues(tournament: TournamentDTO): TournamentFormValues {
  return {
    number: tournament.number,
    title: {
      ru: tournament.title?.ru ?? "",
      en: tournament.title?.en ?? "",
    },
    date: tournament.date ? tournament.date.slice(0, 10) : "",
    venue: {
      name: {
        ru: tournament.venue?.name?.ru ?? "",
        en: tournament.venue?.name?.en ?? "",
      },
      address: {
        ru: tournament.venue?.address?.ru ?? "",
        en: tournament.venue?.address?.en ?? "",
      },
      mapsUrl: tournament.venue?.mapsUrl ?? "",
    },
    bracket: {
      format: tournament.bracket?.format ?? "",
      finalScore: tournament.bracket?.finalScore ?? "",
      notes: tournament.bracket?.notes ?? "",
      challongeId: tournament.bracket?.challongeId ?? "",
    },
    individualStandings: (tournament.individualStandings ?? [])
      .map((entry) =>
        typeof entry === "string" ? entry : (entry.name ?? entry.nick ?? ""),
      )
      .join("\n"),
  };
}

export default function EditTournamentPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [defaultValues, setDefaultValues] =
    useState<TournamentFormValues | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const result = await tournamentsApi.getById(id);
      if (cancelled) return;

      if (!result.ok) {
        setNotFound(true);
        return;
      }

      setDefaultValues(toFormValues(result.tournament));
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function onSubmit(
    data: TournamentFormValues,
  ): Promise<TournamentSubmitResult> {
    const result = await tournamentsApi.update(id, data);
    if (result.ok) {
      router.push("/admin");
      router.refresh();
    }
    return result;
  }

  if (notFound) {
    return (
      <div className="container max-w-xl mx-auto py-10 text-center text-muted-foreground">
        Tournament not found.
      </div>
    );
  }

  if (!defaultValues) {
    return (
      <div className="container max-w-xl mx-auto py-10 text-center text-muted-foreground">
        Loading...
      </div>
    );
  }

  return (
    <div className="container max-w-xl mx-auto py-10">
      <TournamentForm
        title="Edit Tournament"
        description="Update the details for this tournament."
        defaultValues={defaultValues}
        onSubmit={onSubmit}
        submitLabel="Save Changes"
      />
    </div>
  );
}

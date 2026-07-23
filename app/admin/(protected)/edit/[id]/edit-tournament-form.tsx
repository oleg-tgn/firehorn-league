"use client";

import { useRouter } from "next/navigation";

import { updateTournament } from "@/features/tournaments/actions";
import {
  TournamentForm,
  TournamentSubmitResult,
} from "@/features/tournaments/tournament-form";
import type { TournamentFormValues } from "@/features/tournaments/schema";

export function EditTournamentForm({
  id,
  defaultValues,
}: {
  id: string;
  defaultValues: TournamentFormValues;
}) {
  const router = useRouter();

  async function onSubmit(
    data: TournamentFormValues,
  ): Promise<TournamentSubmitResult> {
    const result = await updateTournament(id, data);
    if (result.ok) {
      router.push("/admin");
      router.refresh();
    }
    return result;
  }

  return (
    <TournamentForm
      title="Edit Tournament"
      description="Update the details for this tournament."
      defaultValues={defaultValues}
      onSubmit={onSubmit}
      submitLabel="Save Changes"
    />
  );
}

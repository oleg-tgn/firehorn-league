"use client";

import { useRouter } from "next/navigation";

import { AdminBreadcrumb } from "../_components/admin-breadcrumb";
import { createTournament } from "@/features/tournaments/actions";
import {
  TournamentForm,
  TournamentSubmitResult,
} from "@/features/tournaments/tournament-form";
import {
  emptyTournamentValues,
  TournamentFormValues,
} from "@/features/tournaments/schema";

export default function CreateTournamentPage() {
  const router = useRouter();

  async function onSubmit(
    data: TournamentFormValues,
  ): Promise<TournamentSubmitResult> {
    const result = await createTournament(data);
    if (result.ok) {
      router.push("/admin");
      router.refresh();
    }
    return result;
  }

  return (
    <div className="container max-w-2xl mx-auto py-10">
      <AdminBreadcrumb current="Create Tournament" />
      <TournamentForm
        title="Create Tournament"
        description="Fill in the fields to initialize a new league tournament."
        defaultValues={emptyTournamentValues}
        onSubmit={onSubmit}
        submitLabel="Save Tournament"
      />
    </div>
  );
}

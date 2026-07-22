import axios from "axios";

import type { TournamentFormValues } from "./schema";
import type { TournamentSubmitResult } from "./tournament-form";
import type { TournamentDTO } from "@/lib/tournaments";
import { apiClient } from "@/lib/api-client";

function toErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError<{ error?: string }>(err)) {
    return err.response?.data?.error ?? fallback;
  }
  return fallback;
}

export type TournamentFetchResult =
  | { ok: true; tournament: TournamentDTO }
  | { ok: false; error: string };

export const tournamentsApi = {
  async getById(id: string): Promise<TournamentFetchResult> {
    try {
      const res = await apiClient.get<{ tournament: TournamentDTO }>(
        `/tournaments/${id}`,
      );
      return { ok: true, tournament: res.data.tournament };
    } catch (err) {
      return {
        ok: false,
        error: toErrorMessage(err, "Failed to load tournament."),
      };
    }
  },

  async create(data: TournamentFormValues): Promise<TournamentSubmitResult> {
    try {
      await apiClient.post("/tournaments", data);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: toErrorMessage(err, "Failed to create tournament."),
      };
    }
  },

  async update(
    id: string,
    data: TournamentFormValues,
  ): Promise<TournamentSubmitResult> {
    try {
      await apiClient.patch(`/tournaments/${id}`, data);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: toErrorMessage(err, "Failed to update tournament."),
      };
    }
  },
};

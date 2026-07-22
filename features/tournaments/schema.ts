import * as z from "zod";

export const tournamentSchema = z.object({
  number: z.number({ message: "Enter a valid number" }).int().positive(),
  title: z.object({
    ru: z.string().min(1, "Required"),
    en: z.string().min(1, "Required"),
  }),
  date: z.string().optional(),
  venue: z.object({
    name: z.object({ ru: z.string(), en: z.string() }),
    address: z.object({ ru: z.string(), en: z.string() }),
    mapsUrl: z.string(),
  }),
  bracket: z.object({
    format: z.string().optional(),
    finalScore: z.string().optional(),
    notes: z.string().optional(),
    challongeId: z.string(),
  }),
  individualStandings: z.string().optional(),
});

export type TournamentFormValues = z.infer<typeof tournamentSchema>;

export const emptyTournamentValues: TournamentFormValues = {
  number: NaN,
  title: { ru: "", en: "" },
  date: "",
  venue: {
    name: { ru: "", en: "" },
    address: { ru: "", en: "" },
    mapsUrl: "",
  },
  bracket: {
    format: "",
    finalScore: "",
    notes: "",
    challongeId: "",
  },
  individualStandings: "",
};

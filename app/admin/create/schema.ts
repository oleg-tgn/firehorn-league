import * as z from "zod";

export const simpleTournamentSchema = z.object({
  number: z.string().min(1),
  title: z.object({
    ru: z.string().min(3),
    en: z.string().min(3),
  }),
});

export type SimpleTournamentValues = z.infer<typeof simpleTournamentSchema>;

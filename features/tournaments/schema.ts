import * as z from "zod";

const localizedSchema = z.object({
  ru: z.string(),
  en: z.string(),
});

const playerSchema = z.object({
  firstName: z.string().min(1, "Required"),
  nick: z.string(),
  lastName: z.string(),
  player: z.string().optional(),
});

const teamSchema = z.object({
  name: z.string().min(1, "Required"),
  place: z.number().int().positive().optional(),
  players: z.array(playerSchema),
});

const individualStandingSchema = z.object({
  place: z.number({ message: "Enter a valid number" }).int().positive(),
  firstName: z.string().min(1, "Required"),
  nick: z.string(),
  lastName: z.string(),
  player: z.string().optional(),
});

const videoSchema = z.object({
  title: z.string(),
  youtubeUrl: z.string().min(1, "Required"),
});

const photoSchema = z.object({
  url: z.string().min(1, "Required"),
  caption: z.string(),
});

const sponsorSchema = z.object({
  name: z.string().min(1, "Required"),
  logo: z.string(),
  url: z.string(),
});

export const tournamentSchema = z.object({
  number: z.number({ message: "Enter a valid number" }).int().positive(),
  title: z.object({
    ru: z.string().min(1, "Required"),
    en: z.string().min(1, "Required"),
  }),
  date: z.string().optional(),
  format: z.enum(["team", "individual"], { message: "Select a format" }),
  banner: z.object({
    desktop: z.string(),
    mobile: z.string(),
  }),
  venue: z.object({
    name: localizedSchema,
    address: localizedSchema,
    mapsUrl: z.string(),
  }),
  bracket: z.object({
    format: z.string().optional(),
    finalScore: z.string().optional(),
    notes: z.string().optional(),
    challongeId: z.string(),
  }),
  teams: z.array(teamSchema),
  individualStandings: z.array(individualStandingSchema),
  videos: z.array(videoSchema),
  photos: z.array(photoSchema),
  sponsors: z.array(sponsorSchema),
  vkPhotoUrl: z.string(),
  googlePhotoUrl: z.string(),
});

export type TournamentFormValues = z.infer<typeof tournamentSchema>;

export const emptyTournamentValues: TournamentFormValues = {
  number: NaN,
  title: { ru: "", en: "" },
  date: "",
  format: "team",
  banner: { desktop: "", mobile: "" },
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
  teams: [],
  individualStandings: [],
  videos: [],
  photos: [],
  sponsors: [],
  vkPhotoUrl: "",
  googlePhotoUrl: "",
};

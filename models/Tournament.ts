import {
  Schema,
  model,
  models,
  type Model,
  type InferSchemaType,
} from "mongoose";

// Reusable bilingual string { ru, en }. Stored as a subdocument without its
// own _id.
const LocalizedSchema = new Schema(
  {
    ru: { type: String, default: "" },
    en: { type: String, default: "" },
  },
  { _id: false },
);

// One player inside a team roster.
const PlayerSchema = new Schema(
  {
    name: { type: String, required: true }, // real name
    nick: { type: String, default: "" },
  },
  { _id: false },
);

// A team competing in the tournament.
const TeamSchema = new Schema(
  {
    name: { type: String, required: true },
    place: { type: Number }, // 1 = champion, 2, 3... (optional)
    players: { type: [PlayerSchema], default: [] },
  },
  { _id: false },
);

// A YouTube video (match recording, recap, etc.).
const VideoSchema = new Schema(
  {
    title: { type: String, default: "" },
    youtubeUrl: { type: String, required: true },
  },
  { _id: false },
);

// A gallery photo hosted on Cloudinary.
const PhotoSchema = new Schema(
  {
    publicId: { type: String, required: true }, // Cloudinary public_id
    caption: { type: String, default: "" },
  },
  { _id: false },
);

const SponsorSchema = new Schema(
  {
    name: { type: String, required: true },
    logo: { type: String, default: "" }, // Cloudinary public_id
    url: { type: String, default: "" },
  },
  { _id: false },
);

// Tournament bracket / format details.
const BracketSchema = new Schema(
  {
    format: { type: String, default: "" }, // e.g. "Double elimination, Bo3"
    finalScore: { type: String, default: "" }, // e.g. "2:0"
    notes: { type: String, default: "" },
    challongeId: { type: String, default: "" }, // Challonge embed id
  },
  { _id: false },
);

const VenueSchema = new Schema(
  {
    name: { type: LocalizedSchema, default: () => ({}) },
    address: { type: LocalizedSchema, default: () => ({}) },
    mapsUrl: { type: String, default: "" },
  },
  { _id: false },
);

// Banner images (Cloudinary public_ids), separate for desktop and mobile.
const BannerSchema = new Schema(
  {
    desktop: { type: String, default: "" },
    mobile: { type: String, default: "" },
  },
  { _id: false },
);

const TournamentSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    number: { type: Number, required: true, unique: true }, // also used in URL
    title: { type: LocalizedSchema, required: true },
    date: { type: Date }, // stored as ISO, formatted on the front-end
    banner: { type: BannerSchema, default: () => ({}) },
    venue: { type: VenueSchema, default: () => ({}) },

    // A tournament is either team-based (teams) or has a plain list of
    // winners. Both are optional and independent.
    teams: { type: [TeamSchema], default: [] },
    winners: { type: [String], default: [] },

    bracket: { type: BracketSchema, default: () => ({}) },
    videos: { type: [VideoSchema], default: [] },
    photos: { type: [PhotoSchema], default: [] },
    sponsors: { type: [SponsorSchema], default: [] },
  },
  { timestamps: true }, // adds createdAt / updatedAt
);

export type Tournament = InferSchemaType<typeof TournamentSchema>;

// `models.Tournament ||` guards against redefining the model on hot-reload.
export const TournamentModel: Model<Tournament> =
  (models.Tournament as Model<Tournament>) ||
  model<Tournament>("Tournament", TournamentSchema);

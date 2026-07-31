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

// Shared shape for recording a player's participation in a roster/standing
// entry. `player` optionally links the entry to a stable Player identity so
// results can be aggregated across tournaments; firstName/nick/lastName
// remain the historical "as recorded at this tournament" display text
// regardless of whether it's linked.
const playerFields = {
  firstName: { type: String, required: true },
  nick: { type: String, default: "" },
  lastName: { type: String, default: "" },
  player: { type: Schema.Types.ObjectId, ref: "Player" },
};

// One player inside a team roster.
const PlayerSchema = new Schema(playerFields, { _id: false });

// A team competing in the tournament.
const TeamSchema = new Schema(
  {
    name: { type: String, required: true },
    place: { type: Number }, // 1 = champion, 2, 3... (optional)
    players: { type: [PlayerSchema], default: [] },
  },
  { _id: false },
);

// One entry in an individual-standings tournament (players were shuffled
// into ad-hoc random teams to play, but placement is tracked per person).
const IndividualStandingSchema = new Schema(
  {
    place: { type: Number, required: true },
    ...playerFields,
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
    url: { type: String, required: true }, // Cloudinary secure_url
    caption: { type: String, default: "" },
  },
  { _id: false },
);

const SponsorSchema = new Schema(
  {
    name: { type: String, required: true },
    logo: { type: String, default: "" }, // Cloudinary secure_url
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

// Banner images (Cloudinary secure_urls, or legacy local /public paths),
// separate for desktop and mobile.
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

    // `format` decides which of the two below is populated:
    // - "team": named teams with rosters (and, if known, each team's final
    //   place). A tournament where only the champion team's roster survived
    //   is still "team" format — it just has a single entry in `teams`.
    // - "individual": players competed for their own placement (possibly
    //   playing on random, ad-hoc teams). `individualStandings` is the
    //   ranked list.
    format: { type: String, enum: ["team", "individual"], required: true },
    teams: { type: [TeamSchema], default: [] },
    individualStandings: { type: [IndividualStandingSchema], default: [] },

    bracket: { type: BracketSchema, default: () => ({}) },
    videos: { type: [VideoSchema], default: [] },
    // `photos` holds a hand-picked 6-16 highlight shots (Cloudinary) shown
    // on the page. The full album (dozens/hundreds of photos) lives on
    // VK/Google Photos and is only linked out via the two fields below.
    photos: { type: [PhotoSchema], default: [] },
    sponsors: { type: [SponsorSchema], default: [] },

    vkPhotoUrl: { type: String, default: "" },
    googlePhotoUrl: { type: String, default: "" },
  },
  { timestamps: true }, // adds createdAt / updatedAt
);

export type Tournament = InferSchemaType<typeof TournamentSchema>;

// `models.Tournament ||` guards against redefining the model on hot-reload.
export const TournamentModel: Model<Tournament> =
  (models.Tournament as Model<Tournament>) ||
  model<Tournament>("Tournament", TournamentSchema);

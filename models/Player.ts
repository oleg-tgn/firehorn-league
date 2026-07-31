import {
  Schema,
  model,
  models,
  type Model,
  type InferSchemaType,
} from "mongoose";

// A stable player identity, referenced from embedded roster/standing entries
// on Tournament documents so the same person can be recognized across
// tournaments even if their recorded nick changes from one tournament to the
// next. Linking is done manually by the admin (via search/create), not by
// automated name matching.
const PlayerSchema = new Schema(
  {
    firstName: { type: String, required: true },
    nick: { type: String, default: "" },
    lastName: { type: String, default: "" },
  },
  { timestamps: true },
);

export type Player = InferSchemaType<typeof PlayerSchema>;

// `models.Player ||` guards against redefining the model on hot-reload.
export const PlayerModel: Model<Player> =
  (models.Player as Model<Player>) || model<Player>("Player", PlayerSchema);

import {
  Schema,
  model,
  models,
  type Model,
  type InferSchemaType,
} from "mongoose";

// Records visits that arrive via a legacy-domain redirect (e.g.
// clash-offline.ru, firehorn.ru), tagged with ?utm_source=<slug> on the
// Cloudflare redirect rule. Lets us count real humans separately from the
// bot/scanner noise those domains otherwise attract.
const RedirectVisitSchema = new Schema(
  {
    source: { type: String, required: true },
    locale: { type: String, required: true },
  },
  { timestamps: true },
);

export type RedirectVisit = InferSchemaType<typeof RedirectVisitSchema>;

export const RedirectVisitModel: Model<RedirectVisit> =
  (models.RedirectVisit as Model<RedirectVisit>) ||
  model<RedirectVisit>("RedirectVisit", RedirectVisitSchema);

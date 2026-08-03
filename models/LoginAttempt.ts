import {
  Schema,
  model,
  models,
  type Model,
  type InferSchemaType,
} from "mongoose";

const LoginAttemptSchema = new Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, required: true, default: 1 },
  expiresAt: { type: Date, required: true },
});

// TTL index: Mongo drops the doc once expiresAt is in the past, so windows
// clean themselves up without a separate cron/sweep job.
LoginAttemptSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type LoginAttempt = InferSchemaType<typeof LoginAttemptSchema>;

// `models.LoginAttempt ||` guards against redefining the model on hot-reload.
export const LoginAttemptModel: Model<LoginAttempt> =
  (models.LoginAttempt as Model<LoginAttempt>) ||
  model<LoginAttempt>("LoginAttempt", LoginAttemptSchema);

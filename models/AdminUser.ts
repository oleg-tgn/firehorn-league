import {
  Schema,
  model,
  models,
  type Model,
  type InferSchemaType,
} from "mongoose";

const AdminUserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true },
);

export type AdminUser = InferSchemaType<typeof AdminUserSchema>;

// `models.AdminUser ||` guards against redefining the model on hot-reload.
export const AdminUserModel: Model<AdminUser> =
  (models.AdminUser as Model<AdminUser>) ||
  model<AdminUser>("AdminUser", AdminUserSchema);

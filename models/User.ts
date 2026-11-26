import mongoose, { Schema, Document, Model } from "mongoose";
import type { User } from "@/types";

export type IUser = User;

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro";
}

export interface IUserDocument extends Omit<User, "id">, Document {
  id: string;
  password?: string;
}

const UserSchema = new Schema<IUserDocument>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String },
    avatar: { type: String },
    plan: { type: String, enum: ["free", "pro"], default: "free" },
  },
  {
    timestamps: true,
  }
);

export const UserModel: Model<IUserDocument> =
  mongoose.models.User || mongoose.model<IUserDocument>("User", UserSchema);

import type { SessionUser } from "@/models/User";
import crypto from "crypto";

export const DEFAULT_DEMO_USER: SessionUser = {
  id: "demo-user-1",
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  plan: "pro",
};

export function hashPassword(password: string): string {
  const salt = "hirelens-secure-salt-2026";
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export async function getCurrentUser(): Promise<SessionUser> {
  return DEFAULT_DEMO_USER;
}

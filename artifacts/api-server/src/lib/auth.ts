import { createHash, randomBytes } from "crypto";

export function hashPassword(password: string): string {
  const salt = "wangzhuan_salt_2024";
  return createHash("sha256").update(password + salt).digest("hex");
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export function generateInviteCode(): string {
  return randomBytes(4).toString("hex").toUpperCase();
}

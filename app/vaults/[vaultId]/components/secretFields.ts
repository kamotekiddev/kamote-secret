import { Secret } from "@prisma/client";

export type SecretField = { key: string; value: string };

/** Fields are only readable once a secret is unlocked; locked secrets hold ciphertext. */
export const parseFields = (secret: Secret): SecretField[] | null => {
  if (!secret.isDecrypted) return null;
  try {
    const parsed = JSON.parse(secret.secret || "[]");
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

export const fieldCount = (secret: Secret) => parseFields(secret)?.length ?? null;

const dateFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export const formatDate = (value: Date | string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : dateFormat.format(date);
};

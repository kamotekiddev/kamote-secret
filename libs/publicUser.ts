import { User } from "@prisma/client";

/**
 * What the browser may see of an account. Never return the raw row: `password` and `secretKey`
 * are bcrypt hashes, and the `secretKey` hash is also the AES key that locks every secret.
 */
export const toPublicUser = (user: User) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  image: user.image,
  hasSecretKey: !!user.secretKey,
});

export type PublicUser = ReturnType<typeof toPublicUser>;

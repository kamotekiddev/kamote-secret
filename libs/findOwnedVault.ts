import prismadb from "@/libs/prismadb";

/** The vault with this id, only if it belongs to this user; otherwise null. */
const findOwnedVault = (vaultId: string, userId: string) =>
  prismadb.vault.findFirst({ where: { id: vaultId, userId } });

export default findOwnedVault;

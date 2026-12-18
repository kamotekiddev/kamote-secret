import type { Metadata } from "next";

import getCurrentUser from "@/libs/getCurrentUser";
import findOwnedVault from "@/libs/findOwnedVault";
import SecretDetail from "./components/SecretDetail";

interface Props {
  params: { vaultId: string };
}

/** The tab shows the vault's name; anything else (signed out, not yours) keeps the generic title. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const user = await getCurrentUser();
  const vault = user?.id ? await findOwnedVault(params.vaultId, user.id) : null;
  return vault ? { title: vault.name } : {};
}

const VaultId = () => <SecretDetail />;

export default VaultId;

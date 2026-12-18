import type { Metadata } from "next";
import { ReactNode } from "react";
import { SITE_NAME } from "@/libs/site";
import VaultsShell from "./components/VaultsShell";

/** Private pages: keep them out of search results even if a crawler gets past the sign-in redirect. */
export const metadata: Metadata = {
  // A plain string here would drop the root " · SecuKey Vault" suffix for every page below.
  title: { default: "Your vaults", template: `%s · ${SITE_NAME}` },
  robots: { index: false, follow: false },
};

interface Props {
  children: ReactNode;
}

const Layout = ({ children }: Props) => {
  return <VaultsShell>{children}</VaultsShell>;
};

export default Layout;

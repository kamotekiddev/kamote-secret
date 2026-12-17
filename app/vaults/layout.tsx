import type { Metadata } from "next";
import { ReactNode } from "react";
import VaultsShell from "./components/VaultsShell";

/** Private pages: keep them out of search results even if a crawler gets past the sign-in redirect. */
export const metadata: Metadata = {
  title: "Your vaults",
  robots: { index: false, follow: false },
};

interface Props {
  children: ReactNode;
}

const Layout = ({ children }: Props) => {
  return <VaultsShell>{children}</VaultsShell>;
};

export default Layout;

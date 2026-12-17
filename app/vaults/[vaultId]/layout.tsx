import { ReactNode } from "react";
import VaultPanels from "./components/VaultPanels";

interface Props {
  children: ReactNode;
}

const Layout = ({ children }: Props) => {
  return <VaultPanels>{children}</VaultPanels>;
};

export default Layout;

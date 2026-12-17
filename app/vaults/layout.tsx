import { ReactNode } from "react";
import VaultsShell from "./components/VaultsShell";

interface Props {
  children: ReactNode;
}

const Layout = ({ children }: Props) => {
  return <VaultsShell>{children}</VaultsShell>;
};

export default Layout;

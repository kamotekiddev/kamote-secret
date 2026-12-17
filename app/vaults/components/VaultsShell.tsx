"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Box, Grid } from "@/components/chakra-components";
import Sidenav from "./Sidenav";

/**
 * Persistent panels. Desktop and tablet keep the vault rail; on a phone
 * the rail is its own screen at /vaults and steps aside inside a vault.
 */
const VaultsShell = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const atRoot = pathname === "/vaults";

  return (
    <Grid templateColumns={{ base: "1fr", md: "240px 1fr" }} h="100dvh" overflow="hidden">
      <Box display={{ base: atRoot ? "block" : "none", md: "block" }} minH={0}>
        <Sidenav />
      </Box>
      <Box
        display={{ base: atRoot ? "none" : "block", md: "block" }}
        minH={0}
        minW={0}
        overflow="hidden"
      >
        {children}
      </Box>
    </Grid>
  );
};

export default VaultsShell;

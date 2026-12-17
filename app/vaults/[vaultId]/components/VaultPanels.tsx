"use client";

import { ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Box, Grid } from "@/components/chakra-components";
import SecretList from "./SecretList";

/**
 * Secret list + work panel. On wide screens both stay up; below lg,
 * one panel at a time: the list, or the open secret / new-secret form.
 */
const VaultPanels = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const detailOpen = !!searchParams.get("secret") || pathname.endsWith("/create-secret");

  return (
    <Grid templateColumns={{ base: "1fr", lg: "380px 1fr" }} h="100dvh" overflow="hidden">
      <Box
        display={{ base: detailOpen ? "none" : "block", lg: "block" }}
        minH={0}
        bg="graphite.panel"
        borderRight={{ lg: "1px solid" }}
        borderColor={{ lg: "graphite.seam" }}
      >
        <SecretList />
      </Box>
      <Box
        as="main"
        display={{ base: detailOpen ? "block" : "none", lg: "block" }}
        minH={0}
        minW={0}
        overflowY="auto"
      >
        {children}
      </Box>
    </Grid>
  );
};

export default VaultPanels;

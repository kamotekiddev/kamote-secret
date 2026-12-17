"use client";

import { useParams } from "next/navigation";
import { FiPlus } from "react-icons/fi";
import { Box, Button, Flex, Icon, Text } from "@/components/chakra-components";

import useCreateVaultModal from "@/hooks/useCreateVaultModal";
import useFetchVaults from "@/hooks/useFetchVaults";
import UserButton from "@/components/UserButton";
import { Brand, PanelHeader, PanelLabel } from "@/components/ui";
import VaultList from "./VaultList";

const Sidenav = () => {
  const { onOpen } = useCreateVaultModal();
  const { vaultId } = useParams();
  const { data: vaults, isLoading } = useFetchVaults();

  return (
    <Flex
      as="nav"
      aria-label="Vaults"
      direction="column"
      h="full"
      bg="graphite.panel"
      borderRight={{ md: "1px solid" }}
      borderColor={{ md: "graphite.seam" }}
    >
      <PanelHeader>
        <Brand />
      </PanelHeader>
      <Flex align="center" justify="space-between" px={4} pt={5} pb={2}>
        <PanelLabel>Vaults</PanelLabel>
        <Text as="span" fontFamily="mono" fontSize="12px" color="graphite.muted">
          {vaults?.length ?? 0}
        </Text>
      </Flex>
      <Box flex={1} overflowY="auto" px={2} pb={2}>
        <VaultList isLoading={isLoading} vaults={vaults} activeId={vaultId as string} />
        <Button
          variant="ghost"
          size="sm"
          w="full"
          justifyContent="flex-start"
          mt={1}
          px={2}
          h="40px"
          color="sage.400"
          leftIcon={<Icon as={FiPlus} boxSize="15px" />}
          onClick={onOpen}
          _hover={{ bg: "graphite.hover", color: "sage.300" }}
        >
          New vault
        </Button>
      </Box>
      <Box p={2} borderTop="1px solid" borderColor="graphite.seam">
        <UserButton />
      </Box>
    </Flex>
  );
};

export default Sidenav;

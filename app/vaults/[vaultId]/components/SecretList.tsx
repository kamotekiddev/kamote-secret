"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import {
  FiAlertCircle,
  FiChevronLeft,
  FiEdit2,
  FiKey,
  FiMoreHorizontal,
  FiPlus,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import {
  Box,
  Button,
  Flex,
  Icon,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  Skeleton,
  Stack,
  Text,
} from "@/components/chakra-components";

import useFetchSecrets from "@/hooks/secrets/api/useFetchSecrets";
import useFetchVaultById from "@/hooks/useFetchVaultById";
import useDeleteVaultModal from "@/hooks/useDeleteVaultModal";
import useRenameVaultModal from "@/hooks/useRenameVaultModal";
import { LockPill, PanelEmpty, PanelHeader } from "@/components/ui";
import { fieldCount, formatDate } from "./secretFields";

const SecretList = () => {
  const { vaultId } = useParams();
  const searchParams = useSearchParams();
  const activeId = searchParams.get("secret");
  const [query, setQuery] = useState("");

  const { data: vault, isLoading: vaultLoading } = useFetchVaultById(
    vaultId as string,
  );
  const {
    data: secrets,
    isLoading,
    isError,
    error,
    refetch,
  } = useFetchSecrets(vaultId as string);
  const missing = error?.response?.status === 404;
  const deleteVaultModal = useDeleteVaultModal();
  const renameVaultModal = useRenameVaultModal();

  const unlocked = secrets?.filter((s) => s.isDecrypted).length ?? 0;
  const visible = useMemo(
    () =>
      (secrets ?? []).filter((s) =>
        s.label.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [secrets, query],
  );

  return (
    <Flex direction="column" h="full">
      <PanelHeader
        actions={
          !isError && (
            <>
              <Button
                as={Link}
                href={`/vaults/${vaultId}/create-secret`}
                size="sm"
                leftIcon={<Icon as={FiPlus} color="sage.400" />}
              >
                New secret
              </Button>
              <Menu placement="bottom-end">
                <MenuButton
                  as={IconButton}
                  size="sm"
                  variant="ghost"
                  icon={<FiMoreHorizontal />}
                  aria-label="Vault actions"
                />
                <MenuList>
                  <MenuItem
                    icon={<FiEdit2 />}
                    onClick={renameVaultModal.onOpen}
                  >
                    Rename vault
                  </MenuItem>
                  <MenuDivider />
                  <MenuItem
                    icon={<FiTrash2 />}
                    color="danger.300"
                    onClick={deleteVaultModal.onOpen}
                  >
                    Delete vault
                  </MenuItem>
                </MenuList>
              </Menu>
            </>
          )
        }
      >
        <Flex align="center" gap={1} minW={0}>
          <IconButton
            as={Link}
            href="/vaults"
            size="sm"
            variant="ghost"
            icon={<FiChevronLeft />}
            aria-label="All vaults"
            display={{ base: "inline-flex", md: "none" }}
            ml={-2}
          />
          {vaultLoading && !isError ? (
            <Skeleton h="18px" w="120px" />
          ) : (
            <Text as="h1" fontWeight={600} fontSize="md" noOfLines={1}>
              {vault?.name}
            </Text>
          )}
        </Flex>
      </PanelHeader>

      <Box px={4} pt={3} pb={2}>
        <InputGroup size="sm">
          <InputLeftElement
            pointerEvents="none"
            color="graphite.faint"
            h="36px"
          >
            <Icon as={FiSearch} aria-hidden />
          </InputLeftElement>
          <Input
            h="36px"
            pl={8}
            borderRadius="md"
            placeholder="Search secrets"
            aria-label="Search secrets in this vault"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </InputGroup>
        <Flex
          justify="space-between"
          mt={3}
          fontSize="12px"
          color="graphite.muted"
          fontFamily="mono"
        >
          <span>
            {secrets?.length ?? 0}{" "}
            {secrets?.length === 1 ? "secret" : "secrets"}
          </span>
          {unlocked > 0 && (
            <Text as="span" color="amber.400">
              {unlocked} unlocked
            </Text>
          )}
        </Flex>
      </Box>

      <Box
        flex={1}
        overflowY="auto"
        borderTop="1px solid"
        borderColor="graphite.seam"
      >
        {isLoading && (
          <Stack spacing={0}>
            {[0, 1, 2, 3].map((i) => (
              <Flex
                key={i}
                h="64px"
                px={4}
                align="center"
                borderBottom="1px solid"
                borderColor="#26292E"
              >
                <Box flex={1}>
                  <Skeleton h="14px" w={`${60 - i * 8}%`} />
                  <Skeleton h="10px" w="30%" mt={2} />
                </Box>
                <Skeleton h="22px" w="72px" />
              </Flex>
            ))}
          </Stack>
        )}

        {isError && (
          <PanelEmpty
            icon={FiAlertCircle}
            title={
              missing ? "This vault doesn’t exist" : "Couldn’t load this vault"
            }
            action={
              missing ? (
                <Button as={Link} href="/vaults">
                  Back to vaults
                </Button>
              ) : (
                <Button onClick={() => refetch()}>Try again</Button>
              )
            }
          >
            {missing
              ? "It may have been deleted, or the link is wrong."
              : "Check your connection and try again."}
          </PanelEmpty>
        )}

        {!isLoading && !isError && !secrets?.length && (
          <PanelEmpty
            icon={FiKey}
            title="No secrets yet"
            action={
              <Button
                as={Link}
                href={`/vaults/${vaultId}/create-secret`}
                variant="primary"
                leftIcon={<FiPlus />}
              >
                New secret
              </Button>
            }
          >
            Add a login, a Wi-Fi password or a recovery phrase. A vault holds up
            to 20 secrets.
          </PanelEmpty>
        )}

        {!isLoading && !!secrets?.length && !visible.length && (
          <Text px={4} py={6} fontSize="sm" color="graphite.muted">
            No secrets match &ldquo;{query}&rdquo;.
          </Text>
        )}

        <Box as="ul" listStyleType="none">
          {visible.map((secret) => {
            const active = activeId === secret.id;
            const count = fieldCount(secret);
            return (
              <li key={secret.id}>
                <Flex
                  as={Link}
                  href={`/vaults/${vaultId}?secret=${secret.id}`}
                  aria-current={active ? "true" : undefined}
                  align="center"
                  gap={3}
                  minH="64px"
                  px={4}
                  py={2}
                  borderBottom="1px solid"
                  borderColor="#26292E"
                  bg={active ? "graphite.raised" : "transparent"}
                  transition="background-color 120ms ease-out"
                  _hover={{ bg: active ? "graphite.raised" : "graphite.hover" }}
                >
                  <Box flex={1} minW={0}>
                    <Text fontSize="sm" fontWeight={500} noOfLines={1}>
                      {secret.label}
                    </Text>
                    <Text
                      fontFamily="mono"
                      fontSize="12px"
                      color="graphite.muted"
                      mt={0.5}
                    >
                      {count !== null
                        ? `${count} ${count === 1 ? "field" : "fields"} · `
                        : ""}
                      {formatDate(secret.updated)}
                    </Text>
                  </Box>
                  <LockPill unlocked={secret.isDecrypted} />
                </Flex>
              </li>
            );
          })}
        </Box>
      </Box>
    </Flex>
  );
};

export default SecretList;

"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { FiCheck, FiCopy, FiMousePointer } from "react-icons/fi";
import {
  Box,
  Button,
  Flex,
  Grid,
  Icon,
  Skeleton,
  Stack,
  Text,
  useClipboard,
} from "@/components/chakra-components";

import useFetchSecrets from "@/hooks/secrets/api/useFetchSecrets";
import useFetchVaultById from "@/hooks/useFetchVaultById";
import useRevealSecretModal from "@/hooks/secrets/useRevealSecretModal";
import useDeleteSecretModal from "@/hooks/secrets/useDeleteSecretModal";
import { Breadcrumb, LockPill, PanelEmpty, PanelHeader } from "@/components/ui";
import { SecretField, formatDate, parseFields } from "./secretFields";

const FieldRow = ({ field }: { field: SecretField }) => {
  const { onCopy, hasCopied } = useClipboard(field.value);

  return (
    <Grid
      templateColumns={{ base: "1fr auto", md: "160px 1fr auto", lg: "1fr auto", xl: "160px 1fr auto" }}
      alignItems="center"
      columnGap={4}
      rowGap={1}
      minH="56px"
      px={4}
      py={3}
      bg="graphite.raised"
      border="1px solid"
      borderColor="graphite.seamStrong"
      borderRadius="md"
    >
      <Text
        fontFamily="mono"
        fontSize="11px"
        letterSpacing="0.06em"
        textTransform="uppercase"
        color="graphite.muted"
        gridColumn={{ base: "1 / -1", md: "auto", lg: "1 / -1", xl: "auto" }}
        noOfLines={1}
      >
        {field.key}
      </Text>
      <Text
        fontFamily="mono"
        fontSize={{ base: "18px", md: "17px" }}
        fontWeight={500}
        wordBreak="break-all"
      >
        {field.value}
      </Text>
      <Button
        size="sm"
        onClick={onCopy}
        leftIcon={<Icon as={hasCopied ? FiCheck : FiCopy} />}
        color={hasCopied ? "sage.400" : undefined}
        aria-label={`Copy ${field.key}`}
        minW="84px"
      >
        {hasCopied ? "Copied" : "Copy"}
      </Button>
    </Grid>
  );
};

const SecretDetail = () => {
  const { vaultId } = useParams();
  const secretId = useSearchParams().get("secret");
  const { data: vault } = useFetchVaultById(vaultId as string);
  const {
    data: secrets,
    isLoading,
    isError,
  } = useFetchSecrets(vaultId as string);
  const revealModal = useRevealSecretModal();
  const deleteModal = useDeleteSecretModal();

  const secret = secrets?.find((s) => s.id === secretId);

  const vaultHref = `/vaults/${vaultId}`;

  // The list panel explains a missing or failed vault. On narrow screens the
  // list is hidden while a secret is open, so offer the way out here too.
  if (isError)
    return (
      <Box display={{ base: "block", lg: "none" }} h="full">
        <PanelEmpty
          title="Nothing to show"
          action={
            <Button as={Link} href="/vaults">
              Back to vaults
            </Button>
          }
        >
          This vault couldn&rsquo;t be loaded.
        </PanelEmpty>
      </Box>
    );

  if (!secretId && !isLoading && !secrets?.length)
    return (
      <PanelEmpty icon={FiMousePointer} title="Nothing here yet">
        Secrets you add to this vault open here.
      </PanelEmpty>
    );

  if (!secretId)
    return (
      <PanelEmpty icon={FiMousePointer} title="Choose a secret">
        Open a secret from the list to see its fields. Locked secrets ask for
        your secret phrase first.
      </PanelEmpty>
    );

  if (isLoading)
    return (
      <Box p={{ base: 4, md: 8 }} maxW="760px">
        <Skeleton h="28px" w="40%" />
        <Skeleton h="14px" w="25%" mt={3} />
        <Stack mt={8} spacing={2}>
          <Skeleton h="56px" />
          <Skeleton h="56px" />
        </Stack>
      </Box>
    );

  if (!secret)
    return (
      <Flex direction="column" h="full">
        <PanelHeader>
          <Breadcrumb
            vaultHref={vaultHref}
            vaultName={vault?.name}
            current="Not found"
          />
        </PanelHeader>
        <PanelEmpty title="This secret no longer exists">
          It may have been deleted. Choose another secret from the list.
        </PanelEmpty>
      </Flex>
    );

  const fields = parseFields(secret);
  const unlocked = !!secret.isDecrypted;
  const toggleLock = () =>
    revealModal.onOpen({
      vaultId: secret.vaultId,
      secretId: secret.id,
      action: unlocked ? "encrypt" : "decrypt",
    });

  return (
    <Flex direction="column" minH="full">
      <PanelHeader>
        <Breadcrumb
          vaultHref={vaultHref}
          vaultName={vault?.name}
          current={secret.label}
        />
      </PanelHeader>

      <Flex
        direction="column"
        flex={1}
        px={{ base: 4, md: 8 }}
        py={{ base: 5, md: 8 }}
        maxW="800px"
        w="full"
      >
        <Flex align="flex-start" justify="space-between" gap={4} wrap="wrap">
          <Box minW={0}>
            <Text
              as="h2"
              fontSize={{ base: "24px", md: "26px" }}
              fontWeight={600}
              letterSpacing="-0.02em"
              lineHeight="1.2"
            >
              {secret.label}
            </Text>
            <Text fontSize="13px" color="graphite.muted" mt={1.5}>
              Updated {formatDate(secret.updated)}
            </Text>
          </Box>
          <LockPill unlocked={unlocked} />
        </Flex>

        <Box mt={8}>
          {unlocked && fields ? (
            <Stack spacing={2}>
              {fields.map((field, i) => (
                <FieldRow key={`${field.key}-${i}`} field={field} />
              ))}
            </Stack>
          ) : (
            <Flex
              direction="column"
              align="flex-start"
              gap={2}
              p={6}
              border="1px dashed"
              borderColor="graphite.seamStrong"
              borderRadius="md"
            >
              <Text fontWeight={600}>This secret is locked</Text>
              <Text fontSize="sm" color="graphite.muted">
                Enter your secret phrase to see its fields.
              </Text>
            </Flex>
          )}
        </Box>

        <Flex mt={6} gap={3} align="center" wrap="wrap">
          <Button variant="primary" onClick={toggleLock}>
            {unlocked ? "Lock secret" : "Unlock secret"}
          </Button>
          {unlocked && (
            <Text fontSize="13px" color="amber.400">
              Stays unlocked until you lock it.
            </Text>
          )}
        </Flex>

        <Box mt="auto" pt={12}>
          <Flex
            borderTop="1px solid"
            borderColor="graphite.seam"
            pt={5}
            direction={{ base: "column", sm: "row" }}
            justify="space-between"
            align={{ base: "flex-start", sm: "center" }}
            gap={3}
          >
            <Box>
              <Text fontSize="sm" fontWeight={500}>
                Delete this secret
              </Text>
              <Text fontSize="13px" color="graphite.muted">
                This can&rsquo;t be undone. You&rsquo;ll confirm with your
                secret phrase.
              </Text>
            </Box>
            <Button
              variant="danger"
              size="sm"
              onClick={() => deleteModal.onOpen(secret)}
            >
              Delete secret
            </Button>
          </Flex>
        </Box>
      </Flex>
    </Flex>
  );
};

export default SecretDetail;

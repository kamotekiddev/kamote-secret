import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import {
  Box,
  Flex,
  Icon,
  Skeleton,
  Stack,
  Text,
} from "@/components/chakra-components";
import { VaultSummary } from "@/hooks/useFetchVaults";
import { amberArrive, useArrival } from "@/components/ui";

interface Props {
  vaults?: VaultSummary[];
  activeId?: string;
  isLoading?: boolean;
}

/** Amber dot while the vault holds an unlocked secret; it glows only when that starts. */
const UnlockedDot = ({ unlocked }: { unlocked: number }) => {
  const arrived = useArrival(unlocked > 0);
  if (!unlocked) return null;
  return (
    <Box
      as="span"
      w="7px"
      h="7px"
      borderRadius="full"
      bg="amber.400"
      flex="none"
      animation={arrived ? amberArrive : undefined}
      title={`${unlocked} unlocked`}
    />
  );
};

const VaultList = ({ isLoading, vaults, activeId }: Props) => {
  if (isLoading)
    return (
      <Stack spacing={1} px={2} pt={1}>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} h="28px" w={`${70 - i * 12}%`} />
        ))}
      </Stack>
    );

  return (
    <Stack as="ul" listStyleType="none" spacing={0.5}>
      {vaults?.map((vault) => {
        const active = activeId === vault.id;
        const total = vault.secrets?.length ?? 0;
        const unlocked =
          vault.secrets?.filter((s) => s.isDecrypted).length ?? 0;
        return (
          <li key={vault.id}>
            <Flex
              as={Link}
              href={`/vaults/${vault.id}`}
              aria-current={active ? "page" : undefined}
              align="center"
              gap={2.5}
              h="40px"
              px={2}
              borderRadius="md"
              fontSize="sm"
              fontWeight={active ? 600 : 400}
              color={active ? "graphite.text" : "#C4C8CF"}
              bg={active ? "graphite.raised" : "transparent"}
              transition="background-color 120ms ease-out"
              _hover={{
                bg: active ? "graphite.raised" : "graphite.hover",
                color: "graphite.text",
              }}
            >
              <Text as="span" flex={1} noOfLines={1}>
                {vault.name}
              </Text>
              <UnlockedDot unlocked={unlocked} />
              <Text
                as="span"
                fontFamily="mono"
                fontSize="12px"
                fontWeight={400}
                color={active ? "graphite.text" : "graphite.muted"}
                minW="2ch"
                textAlign="right"
              >
                {total}
              </Text>
              <Text as="span" srOnly>
                {` ${total === 1 ? "secret" : "secrets"}${unlocked ? `, ${unlocked} unlocked` : ""}`}
              </Text>
              <Icon
                as={FiChevronRight}
                boxSize="14px"
                color="graphite.faint"
                display={{ base: "block", md: "none" }}
                aria-hidden
              />
            </Flex>
          </li>
        );
      })}
    </Stack>
  );
};

export default VaultList;

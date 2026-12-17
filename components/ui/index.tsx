"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { FiChevronLeft } from "react-icons/fi";
import {
  Box,
  Flex,
  HStack,
  Icon,
  Text,
  keyframes,
} from "@/components/chakra-components";

/** 56px panel header: small-caps label on the left, actions on the right, hairline seam below. */
export const PanelHeader = ({
  children,
  actions,
}: {
  children: ReactNode;
  actions?: ReactNode;
}) => (
  <Flex
    h="56px"
    flex="none"
    align="center"
    gap={2}
    px={4}
    borderBottom="1px solid"
    borderColor="graphite.seam"
  >
    <Box flex={1} minW={0}>
      {children}
    </Box>
    {actions}
  </Flex>
);

export const PanelLabel = ({ children }: { children: ReactNode }) => (
  <Text
    as="span"
    fontSize="12px"
    fontWeight={600}
    letterSpacing="0.08em"
    textTransform="uppercase"
    color="graphite.muted"
  >
    {children}
  </Text>
);

const amberKeyframes = keyframes`
  from { background-color: rgba(229, 164, 82, 0.55); box-shadow: 0 0 0 3px rgba(229, 164, 82, 0.25); }
  to { box-shadow: 0 0 0 0 rgba(229, 164, 82, 0); }
`;

/** The one authored moment: amber arrives when a secret is unlocked, then holds. */
export const amberArrive = `${amberKeyframes} 480ms cubic-bezier(0.16, 1, 0.3, 1)`;

/**
 * True only after `active` goes from false to true while mounted, so the
 * arrival plays for an unlock seen in this session, not on every page load.
 */
export const useArrival = (active: boolean) => {
  const prev = useRef(active);
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    if (active && !prev.current) setArrived(true);
    if (!active) setArrived(false);
    prev.current = active;
  }, [active]);
  return arrived;
};

/** Lock state in words. Amber holds on every unlocked secret until it is locked again. */
export const LockPill = ({ unlocked }: { unlocked?: boolean | null }) => {
  const arrived = useArrival(!!unlocked);
  return (
    <Flex
      as="span"
      flex="none"
      align="center"
      px={2}
      h="22px"
      borderRadius="sm"
      border="1px solid"
      borderColor={unlocked ? "amber.border" : "graphite.seamStrong"}
      bg={unlocked ? "amber.900" : "transparent"}
      color={unlocked ? "amber.400" : "graphite.muted"}
      fontFamily="mono"
      fontSize="11px"
      fontWeight={500}
      animation={arrived ? amberArrive : undefined}
      sx={{ "@media (prefers-reduced-motion: reduce)": { animation: "none" } }}
    >
      {unlocked ? "unlocked" : "locked"}
    </Flex>
  );
};

/** Two stacked hairline keys: the login and the phrase. */
export const BrandMark = ({ size = 20 }: { size?: number }) => (
  <Box
    as="svg"
    viewBox="0 0 20 20"
    w={`${size}px`}
    h={`${size}px`}
    flex="none"
    aria-hidden
  >
    <rect
      x="1"
      y="1"
      width="18"
      height="18"
      rx="4"
      fill="#2A2D33"
      stroke="#3A3E45"
    />
    <circle
      cx="7"
      cy="10"
      r="2.6"
      fill="none"
      stroke="#7CC4A0"
      strokeWidth="1.6"
    />
    <path
      d="M9.6 10h6.2M13.6 10v2.4M15.8 10v1.6"
      stroke="#7CC4A0"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </Box>
);

export const Brand = () => (
  <HStack spacing={2.5}>
    <BrandMark />
    <Text
      fontWeight={600}
      fontSize="15px"
      letterSpacing="-0.01em"
      color="graphite.text"
    >
      SecuKey Vault
    </Text>
  </HStack>
);

/**
 * Detail-panel header: a working breadcrumb back to the vault.
 * On narrow screens it is the back link; on wide screens, "Vault / Current".
 */
export const Breadcrumb = ({
  vaultHref,
  vaultName,
  current,
}: {
  vaultHref: string;
  vaultName?: string;
  current: string;
}) => (
  <Flex align="center" gap={2} minW={0} fontSize="sm">
    <Flex
      as={NextLink}
      href={vaultHref}
      align="center"
      gap={1}
      color="graphite.muted"
      borderRadius="md"
      px={1.5}
      ml={-1.5}
      h="32px"
      flex="none"
      _hover={{ color: "graphite.text", bg: "graphite.hover" }}
    >
      <Icon
        as={FiChevronLeft}
        display={{ base: "block", lg: "none" }}
        aria-hidden
      />
      <Text as="span" noOfLines={1}>
        {vaultName ?? "Vault"}
      </Text>
    </Flex>
    <Text
      as="span"
      color="graphite.seamStrong"
      display={{ base: "none", lg: "inline" }}
      aria-hidden
    >
      /
    </Text>
    <Text
      as="span"
      color="graphite.text"
      noOfLines={1}
      display={{ base: "none", lg: "inline" }}
    >
      {current}
    </Text>
  </Flex>
);

/** Centered empty or idle state inside a panel. */
export const PanelEmpty = ({
  icon,
  title,
  children,
  action,
}: {
  icon?: any;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) => (
  <Flex h="full" minH="320px" align="center" justify="center" p={8}>
    <Flex
      direction="column"
      align="center"
      textAlign="center"
      maxW="340px"
      gap={3}
    >
      {icon && (
        <Flex
          w="44px"
          h="44px"
          align="center"
          justify="center"
          borderRadius="lg"
          border="1px solid"
          borderColor="graphite.seamStrong"
          color="graphite.muted"
          mb={1}
        >
          <Icon as={icon} boxSize="18px" aria-hidden />
        </Flex>
      )}
      <Text fontWeight={600} fontSize="md">
        {title}
      </Text>
      {children && (
        <Text fontSize="sm" color="graphite.muted" lineHeight="1.6">
          {children}
        </Text>
      )}
      {action && <Box mt={2}>{action}</Box>}
    </Flex>
  </Flex>
);

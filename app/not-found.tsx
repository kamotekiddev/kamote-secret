import type { Metadata } from "next";
import Link from "next/link";
import { Box, Button, Flex, Text } from "@/components/chakra-components";
import { Brand } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
};

/** Unknown addresses: the graphite panel, a plain explanation, and one way back. */
export default function NotFound() {
  return (
    <Flex minH="100dvh" overflowY="auto" align="center" justify="center" px={4} py={10}>
      <Box w="full" maxW="400px">
        <Box mb={8}>
          <Brand />
        </Box>
        <Box
          bg="graphite.panel"
          border="1px solid"
          borderColor="graphite.seam"
          borderRadius="lg"
          p={{ base: 6, md: 8 }}
        >
          <Text fontFamily="mono" fontSize="12px" color="graphite.faint" letterSpacing="0.08em">
            404
          </Text>
          <Text as="h1" mt={2} fontSize="22px" fontWeight={600} letterSpacing="-0.02em">
            Page not found
          </Text>
          <Text fontSize="sm" color="graphite.muted" mt={2} lineHeight="1.6">
            This address doesn’t match anything in SecuKey Vault. The link may be
            wrong, or the page may have moved.
          </Text>
          <Button as={Link} href="/vaults" variant="primary" w="full" mt={6}>
            Go to your vaults
          </Button>
        </Box>
      </Box>
    </Flex>
  );
}

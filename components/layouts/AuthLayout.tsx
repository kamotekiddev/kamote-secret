import { ReactNode } from "react";
import Link from "next/link";
import { Box, Button, Flex, Text } from "@/components/chakra-components";
import { Brand } from "@/components/ui";

/** Sign-in and sign-up: one panel on the graphite ground, the two-key promise beside it. */
const AuthLayout = ({ children }: { children: ReactNode }) => (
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
        {children}
      </Box>
      <Text mt={6} fontSize="13px" color="graphite.muted" lineHeight="1.6">
        Signing in opens the app. Each secret stays locked until you enter your
        separate secret phrase.
      </Text>
      <Button as={Link} href="/privacy" variant="link" fontSize="13px" mt={3}>
        Privacy policy
      </Button>
    </Box>
  </Flex>
);

export default AuthLayout;

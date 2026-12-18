import type { Metadata } from "next";
import Link from "next/link";
import { ReactNode } from "react";
import { Box, Button, Flex, Text } from "@/components/chakra-components";
import { Brand } from "@/components/ui";
import { CONTACT_EMAIL, SITE_NAME } from "@/libs/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `What ${SITE_NAME} stores about you, how it is used, and how to have it removed.`,
  alternates: { canonical: "/privacy" },
};

const UPDATED = "December 18, 2026";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <Box as="section" pt={6} mt={6} borderTop="1px solid" borderColor="graphite.seam">
    <Text as="h2" fontSize="16px" fontWeight={600} mb={2}>
      {title}
    </Text>
    {children}
  </Box>
);

const P = ({ children }: { children: ReactNode }) => (
  <Text fontSize="14px" color="graphite.muted" lineHeight="1.7" mt={2}>
    {children}
  </Text>
);

const Item = ({ term, children }: { term: string; children: ReactNode }) => (
  <Box as="li" listStyleType="none" mt={3}>
    <Text fontSize="14px" fontWeight={500}>
      {term}
    </Text>
    <Text fontSize="14px" color="graphite.muted" lineHeight="1.7" mt={0.5}>
      {children}
    </Text>
  </Box>
);

const Contact = () => (
  <Button as="a" href={`mailto:${CONTACT_EMAIL}`} variant="link" fontSize="14px">
    {CONTACT_EMAIL}
  </Button>
);

/** Public page: what the app stores, written to match what the code does, not more. */
export default function PrivacyPage() {
  return (
    <Flex minH="100dvh" overflowY="auto" justify="center" px={4} py={{ base: 10, md: 16 }}>
      <Box w="full" maxW="680px">
        <Box mb={8}>
          <Brand />
        </Box>

        <Text as="h1" fontSize={{ base: "24px", md: "26px" }} fontWeight={600} letterSpacing="-0.02em">
          Privacy policy
        </Text>
        <Text fontFamily="mono" fontSize="12px" color="graphite.faint" mt={2}>
          Updated {UPDATED}
        </Text>
        <P>
          {SITE_NAME} is a personal vault for passwords and recovery phrases. This page
          lists everything the app stores about you, what it is used for, and how to
          have it removed.
        </P>

        <Section title="What the app stores">
          <Box as="ul" m={0} p={0}>
            <Item term="Your account">
              Your email address and name. If you sign up with a password, it is stored
              only as a bcrypt hash, never as the password itself.
            </Item>
            <Item term="If you sign in with Google">
              Your name, email address and profile picture from your Google account, and
              the sign-in tokens Google issues (access, refresh and ID tokens), which are
              saved with your account. The app asks Google for nothing beyond your basic
              profile and email address.
            </Item>
            <Item term="Your vaults and secrets">
              Vault names and secret labels, stored as plain text so you can browse them.
              Secret values, stored encrypted. Whether each secret is currently unlocked,
              and when vaults and secrets were created and last changed.
            </Item>
            <Item term="Your secret phrase">
              Stored only as a bcrypt hash.
            </Item>
            <Item term="A session cookie">
              Keeps you signed in. The app uses no analytics, advertising or tracking
              cookies.
            </Item>
          </Box>
        </Section>

        <Section title="How your secrets are protected, and the limits">
          <P>
            Secret values are encrypted before they are saved. The key comes from the
            stored hash of your secret phrase, and that hash is kept on the server, so
            the service itself is technically able to decrypt your secrets. The phrase
            step stops someone who gets into your signed-in account from reading them;
            it does not protect them from the server or whoever operates it.
          </P>
          <P>
            When you unlock a secret, it stays unlocked, on every device and in later
            sessions, until you lock it again. While it is unlocked, the app sends its
            value in readable form to anyone signed in to your account.
          </P>
          <P>
            The app has not been independently audited. Don’t store anything you
            couldn’t afford to have exposed.
          </P>
        </Section>

        <Section title="How the data is used">
          <P>
            Only to run the app: signing you in, and showing, encrypting and decrypting
            your own vaults and secrets. Nothing is sold, shared for advertising, or used
            to train AI models.
          </P>
          <P>
            Data received from Google is used only to sign you in and to show your name
            and picture in the app. {SITE_NAME}’s use of information received from Google
            APIs adheres to the{" "}
            <Button
              as="a"
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noreferrer"
              variant="link"
              fontSize="14px"
            >
              Google API Services User Data Policy
            </Button>
            , including the Limited Use requirements.
          </P>
        </Section>

        <Section title="Where it is kept">
          <P>
            The app and its database run on third-party hosting and database providers,
            who store the data on the app’s behalf and process it only to provide that
            service. Traffic between your browser and the app is sent over HTTPS.
          </P>
        </Section>

        <Section title="Deleting your data">
          <P>
            You can delete any secret or vault in the app at any time. To delete your
            whole account and everything in it, including the Google tokens, email{" "}
            <Contact />. It is removed from the database within 30 days. You can also
            revoke the app’s access at any time from your Google account’s third-party
            connections page.
          </P>
        </Section>

        <Section title="Changes and contact">
          <P>
            If this policy changes, the date at the top changes with it. Questions about
            your data go to <Contact />.
          </P>
        </Section>

        <Box mt={10}>
          <Button as={Link} href="/sign-in" variant="link" fontSize="sm">
            Back to sign in
          </Button>
        </Box>
      </Box>
    </Flex>
  );
}

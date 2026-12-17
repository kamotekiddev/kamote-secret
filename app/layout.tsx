import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import ChakraProvider from "@/provider/ChakraProvider";
import ColorModeBoot from "@/provider/ColorModeBoot";
import MainLayout from "@/components/layouts/MainLayout";
import ModalProvider from "@/provider/ModalProvider";
import ReactQueryProvider from "@/provider/ReactQueryProvider";
import AuthProvider from "@/provider/AuthProvider";
import {
  GRAPHITE_GROUND,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/libs/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  themeColor: GRAPHITE_GROUND,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      style={{ colorScheme: "dark" }}
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <ColorModeBoot />
        <AuthProvider>
          <ChakraProvider>
            <ReactQueryProvider>
              <ModalProvider />
              <MainLayout>{children}</MainLayout>
            </ReactQueryProvider>
          </ChakraProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

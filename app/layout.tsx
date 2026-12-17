import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import ChakraProvider from "@/provider/ChakraProvider";
import ColorModeBoot from "@/provider/ColorModeBoot";
import MainLayout from "@/components/layouts/MainLayout";
import ModalProvider from "@/provider/ModalProvider";
import ReactQueryProvider from "@/provider/ReactQueryProvider";
import AuthProvider from "@/provider/AuthProvider";

export const metadata: Metadata = {
  title: "SecuKey Vault",
  description:
    "A personal vault for passwords and recovery phrases. Your login opens the app; your secret phrase unlocks each secret.",
  themeColor: "#1B1D21",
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

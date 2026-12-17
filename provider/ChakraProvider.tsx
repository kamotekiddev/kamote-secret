"use client";

import { ReactNode } from "react";
import { CacheProvider } from "@chakra-ui/next-js";
import { ChakraProvider as Provider, createLocalStorageManager } from "@chakra-ui/react";
import theme, { COLOR_MODE_KEY } from "./theme";

// Own key: browsers that used the old light UI still hold "light" under Chakra's default key.
const colorModeManager = createLocalStorageManager(COLOR_MODE_KEY);

const ChakraProvider = ({ children }: { children: ReactNode }) => {
  return (
    <CacheProvider>
      <Provider
        theme={theme}
        colorModeManager={colorModeManager}
        toastOptions={{
          defaultOptions: {
            position: "bottom-right",
            variant: "subtle",
            duration: 4000,
            isClosable: true,
          },
        }}
      >
        {children}
      </Provider>
    </CacheProvider>
  );
};

export default ChakraProvider;

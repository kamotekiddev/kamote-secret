import { ReactNode } from "react";
import { Box } from "@/components/chakra-components";

interface Props {
  children: ReactNode;
}

const MainLayout = ({ children }: Props) => {
  return (
    <Box h="100dvh" overflow="hidden" display="grid">
      {children}
    </Box>
  );
};

export default MainLayout;

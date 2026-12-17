"use client";

import { FiLogOut, FiMoreHorizontal } from "react-icons/fi";
import { useSession, signOut } from "next-auth/react";
import {
  Avatar,
  Box,
  HStack,
  Icon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Portal,
  Text,
} from "@/components/chakra-components";

const UserButton = () => {
  const { data: session } = useSession();

  return (
    <Menu placement="top-start">
      <MenuButton
        w="full"
        borderRadius="md"
        p={2}
        transition="background-color 120ms ease-out"
        _hover={{ bg: "graphite.hover" }}
        aria-label="Account menu"
      >
        <HStack spacing={3}>
          <Avatar size="sm" src={session?.user?.image ?? undefined} name={session?.user?.name ?? undefined} />
          <Box flex={1} minW={0} textAlign="left">
            <Text fontSize="sm" fontWeight={500} noOfLines={1}>
              {session?.user?.name}
            </Text>
            <Text fontSize="12px" color="graphite.muted" noOfLines={1}>
              {session?.user?.email}
            </Text>
          </Box>
          <Icon as={FiMoreHorizontal} color="graphite.muted" aria-hidden />
        </HStack>
      </MenuButton>
      <Portal>
        <MenuList>
          <MenuItem onClick={() => signOut()} icon={<FiLogOut />}>
            Sign out
          </MenuItem>
        </MenuList>
      </Portal>
    </Menu>
  );
};

export default UserButton;

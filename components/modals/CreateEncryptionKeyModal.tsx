"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "react-query";
import axios, { AxiosError, isAxiosError } from "axios";
import { PublicUser } from "@/libs/publicUser";
import { FiAlertTriangle } from "react-icons/fi";
import {
  Button,
  Flex,
  Icon,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useToast,
} from "@/components/chakra-components";
import FormInput from "../forms/FormInput";
import useCreateEncryptionKeyModal from "@/hooks/useCreateEncryptionKeyModal";
import useCreateEncryptionKey from "@/hooks/useCreateEncryptionKey";

const formSchema = z.object({
  secretKey: z.string().min(8, { message: "Use at least 8 characters" }),
});

const defaultValues: z.infer<typeof formSchema> = { secretKey: "" };

interface SuccessResponse {
  data: { currentUser: PublicUser };
}

const CreateEncryptionKeyModal = () => {
  const toast = useToast();
  const { isOpen, onClose, onOpen } = useCreateEncryptionKeyModal();
  const { mutateAsync: createEncryptionKey, isLoading } = useCreateEncryptionKey();

  // This modal is mounted for the whole app, but the phrase is only needed inside the vaults.
  // Elsewhere (privacy policy, sign-in, 404) it would be an undismissable wall over public pages.
  const onVaults = usePathname()?.startsWith("/vaults") ?? false;

  const { data } = useQuery<SuccessResponse, AxiosError, PublicUser>({
    queryFn: () => axios.get("/api/user"),
    queryKey: ["current-user"],
    select: (response) => response.data.currentUser,
    enabled: onVaults,
  });

  const needsPhrase = onVaults && !!data && !data.hasSecretKey;
  useEffect(() => {
    if (needsPhrase) onOpen();
  }, [needsPhrase, onOpen]);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  // The phrase is required: the dialog only closes once one exists.
  const handleClose = () => data?.id && data.hasSecretKey && onClose();

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const { data } = await createEncryptionKey(values.secretKey);
      toast({ title: "Secret phrase set", description: data.message, status: "success" });
      onClose();
    } catch (error) {
      if (isAxiosError<{ message: string }>(error))
        toast({
          title: "Couldn't set your secret phrase",
          description: error.response?.data.message || "Please try again later.",
          status: "error",
        });
    }
  };

  return (
    <Modal isOpen={isOpen && onVaults} onClose={handleClose} isCentered closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent as="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <ModalHeader>Set your secret phrase</ModalHeader>
        <ModalBody>
          <Text fontSize="sm" color="graphite.muted" lineHeight="1.6">
            Your login gets you into the app. This phrase is the second key: you&rsquo;ll
            enter it every time you unlock, lock or delete a secret.
          </Text>
          <Flex
            mt={4}
            gap={3}
            p={3}
            borderRadius="md"
            border="1px solid"
            borderColor="amber.border"
            bg="amber.900"
            fontSize="13px"
            color="amber.300"
          >
            <Icon as={FiAlertTriangle} mt="2px" flex="none" aria-hidden />
            <Text>It can&rsquo;t be changed or recovered later. Store it somewhere safe.</Text>
          </Flex>
          <Flex mt={5} direction="column">
            <FormInput
              label="Secret phrase"
              type="password"
              autoComplete="new-password"
              isRequired
              {...register("secretKey")}
              error={errors.secretKey?.message}
              description="At least 8 characters."
            />
          </Flex>
        </ModalBody>
        <ModalFooter>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            Set phrase
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CreateEncryptionKeyModal;

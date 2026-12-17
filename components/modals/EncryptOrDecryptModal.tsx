"use client";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { useForm } from "react-hook-form";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useToast,
} from "@/components/chakra-components";
import useRevealSecretModal from "@/hooks/secrets/useRevealSecretModal";
import useEncryptOrDecryptSecret from "@/hooks/secrets/api/useEncryptOrDecryptSecret";
import FormInput from "../forms/FormInput";

const formSchema = z.object({
  secretKey: z.string().min(8, { message: "Your phrase has at least 8 characters" }),
});

const defaultValues: z.infer<typeof formSchema> = { secretKey: "" };

const EncryptOrDecryptModal = () => {
  const toast = useToast();
  const { mutateAsync: encryptOrDecrypt, isLoading } = useEncryptOrDecryptSecret();
  const { isOpen, onClose, secretId, vaultId, action } = useRevealSecretModal();
  const unlocking = action !== "encrypt";

  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const handleClose = () => {
    reset(defaultValues);
    onClose();
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const { data } = await encryptOrDecrypt({
        vaultId,
        secretId,
        secretKey: values.secretKey,
        action: action!,
      });
      toast({
        title: unlocking ? "Secret unlocked" : "Secret locked",
        description: data.message,
        status: "success",
      });
      handleClose();
    } catch (error) {
      if (isAxiosError<{ message: string }>(error))
        toast({
          title: unlocking ? "Couldn't unlock" : "Couldn't lock",
          description: error.response?.data.message || "Please try again.",
          status: "error",
        });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} isCentered size="sm">
      <ModalOverlay />
      <ModalContent as="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <ModalHeader>{unlocking ? "Unlock secret" : "Lock secret"}</ModalHeader>
        <ModalBody>
          <Text fontSize="sm" color="graphite.muted" mb={4}>
            Enter your secret phrase to {unlocking ? "unlock" : "lock"} this secret.
          </Text>
          <FormInput
            label="Secret phrase"
            type="password"
            autoComplete="new-password"
            data-1p-ignore
            data-lpignore="true"
            autoFocus
            {...register("secretKey")}
            error={errors.secretKey?.message}
          />
        </ModalBody>
        <ModalFooter>
          <Button onClick={handleClose}>Cancel</Button>
          <Button isLoading={isLoading} variant="primary" type="submit">
            {unlocking ? "Unlock" : "Lock"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default EncryptOrDecryptModal;

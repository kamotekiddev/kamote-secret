"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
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
import useDeleteSecret from "@/hooks/secrets/api/useDeleteSecret";
import useDeleteSecretModal from "@/hooks/secrets/useDeleteSecretModal";
import FormInput from "../forms/FormInput";

const formSchema = z.object({
  secretKey: z.string().min(1, { message: "Enter your secret phrase" }),
});
const defaultValues: z.infer<typeof formSchema> = { secretKey: "" };

const DeleteSecretModal = () => {
  const toast = useToast();
  const router = useRouter();
  const { vaultId } = useParams();
  const { isOpen, secret, onClose } = useDeleteSecretModal();
  const { mutateAsync: deleteSecret, isLoading } = useDeleteSecret();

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
      const { data } = await deleteSecret({
        secretId: secret?.id!,
        vaultId: secret?.vaultId!,
        secretKey: values.secretKey,
      });
      toast({ title: "Secret deleted", description: data.message, status: "success" });
      handleClose();
      if (vaultId) router.replace(`/vaults/${vaultId}`);
    } catch (error) {
      if (isAxiosError<{ message: string }>(error))
        toast({
          title: "Couldn't delete the secret",
          description: error.response?.data.message || "Please try again later.",
          status: "error",
        });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} isCentered size="sm">
      <ModalOverlay />
      <ModalContent as="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <ModalHeader>Delete &ldquo;{secret?.label}&rdquo;?</ModalHeader>
        <ModalBody>
          <Text fontSize="sm" color="graphite.muted" mb={4}>
            This permanently deletes the secret and all its fields. It can&rsquo;t be
            undone. Enter your secret phrase to confirm.
          </Text>
          <FormInput
            label="Secret phrase"
            type="password"
            autoComplete="new-password"
            data-1p-ignore
            data-lpignore="true"
            {...register("secretKey")}
            error={errors.secretKey?.message}
          />
        </ModalBody>
        <ModalFooter>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="dangerSolid" isLoading={isLoading} type="submit">
            Delete secret
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default DeleteSecretModal;

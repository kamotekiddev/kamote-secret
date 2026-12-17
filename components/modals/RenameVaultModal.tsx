"use client";

import { useEffect } from "react";
import * as z from "zod";
import { useParams } from "next/navigation";
import { isAxiosError } from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  useToast,
} from "@/components/chakra-components";
import FormInput from "../forms/FormInput";
import useRenameVaultModal from "@/hooks/useRenameVaultModal";
import useRenameVault from "@/hooks/useRenameVault";
import useFetchVaultById from "@/hooks/useFetchVaultById";

const formSchema = z.object({
  name: z.string().trim().min(1, { message: "Give the vault a name" }),
});

const RenameVaultModal = () => {
  const toast = useToast();
  const { vaultId } = useParams();
  const { isOpen, onClose } = useRenameVaultModal();
  const { data: vault } = useFetchVaultById(vaultId as string);
  const { mutateAsync: renameVault, isLoading } = useRenameVault();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    defaultValues: { name: "" },
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (isOpen) reset({ name: vault?.name ?? "" });
  }, [isOpen, vault?.name, reset]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const { data } = await renameVault({ id: vaultId as string, data: values });
      toast({ title: "Vault renamed", description: data.message, status: "success" });
      onClose();
    } catch (error) {
      if (isAxiosError<{ message: string }>(error))
        toast({
          title: "Couldn't rename the vault",
          description: error.response?.data.message || "Please try again.",
          status: "error",
        });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="sm">
      <ModalOverlay />
      <ModalContent as="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <ModalHeader>Rename vault</ModalHeader>
        <ModalBody>
          <FormInput
            label="Name"
            autoComplete="off"
            autoFocus
            {...register("name")}
            error={errors.name?.message}
          />
        </ModalBody>
        <ModalFooter>
          <Button onClick={onClose}>Cancel</Button>
          <Button isLoading={isLoading} variant="primary" type="submit">
            Rename
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default RenameVaultModal;

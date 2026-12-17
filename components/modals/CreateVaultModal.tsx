"use client";

import * as z from "zod";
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
import useCreateVaultModal from "@/hooks/useCreateVaultModal";
import useCreateVault from "@/hooks/useCreateVault";

const formSchema = z.object({
  name: z.string().trim().min(1, { message: "Give the vault a name" }),
});

const defaultValues: z.infer<typeof formSchema> = { name: "" };

const CreateVaultModal = () => {
  const toast = useToast();
  const { isOpen, onClose } = useCreateVaultModal();
  const { mutateAsync: createVault, isLoading } = useCreateVault();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const handleClose = () => {
    reset(defaultValues);
    onClose();
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const { data } = await createVault(values);
      toast({ title: "Vault created", description: data.message, status: "success" });
      handleClose();
    } catch (error) {
      if (isAxiosError<{ message: string }>(error))
        toast({
          title: "Couldn't create the vault",
          description: error.response?.data.message || "Please try again.",
          status: "error",
        });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} isCentered size="sm">
      <ModalOverlay />
      <ModalContent as="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <ModalHeader>New vault</ModalHeader>
        <ModalBody>
          <FormInput
            label="Name"
            placeholder="e.g. Personal"
            autoComplete="off"
            autoFocus
            {...register("name")}
            error={errors.name?.message}
          />
        </ModalBody>
        <ModalFooter>
          <Button onClick={handleClose}>Cancel</Button>
          <Button isLoading={isLoading} variant="primary" type="submit">
            Create vault
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CreateVaultModal;

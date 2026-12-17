"use client";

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

import useDeleteVaultModal from "@/hooks/useDeleteVaultModal";
import useDeleteVault from "@/hooks/useDeleteVault";
import useFetchVaultById from "@/hooks/useFetchVaultById";

const DeleteVaultModal = () => {
  const toast = useToast();
  const router = useRouter();
  const { vaultId } = useParams();
  const { data: vault } = useFetchVaultById(vaultId as string);

  const deleteVaultModal = useDeleteVaultModal();
  const { mutateAsync: deleteVault, isLoading } = useDeleteVault();

  const handleClose = () => !isLoading && deleteVaultModal.onClose();

  const handleDelete = async () => {
    try {
      const { data } = await deleteVault(vaultId as string);
      toast({ title: "Vault deleted", description: data.message, status: "success" });
      deleteVaultModal.onClose();
      router.replace("/vaults");
    } catch (error) {
      if (isAxiosError<{ message: string }>(error))
        toast({
          title: "Couldn't delete the vault",
          description: error.response?.data.message || "Please try again later.",
          status: "error",
        });
    }
  };

  const count = vault?.secrets?.length ?? 0;

  return (
    <Modal isOpen={deleteVaultModal.isOpen} onClose={handleClose} isCentered size="sm">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Delete &ldquo;{vault?.name}&rdquo;?</ModalHeader>
        <ModalBody>
          <Text fontSize="sm" color="graphite.muted">
            {count > 0
              ? `This vault holds ${count} ${count === 1 ? "secret" : "secrets"}. Deleting it can't be undone.`
              : "Deleting this vault can't be undone."}
          </Text>
        </ModalBody>
        <ModalFooter>
          <Button onClick={handleClose}>Cancel</Button>
          <Button isLoading={isLoading} variant="dangerSolid" onClick={handleDelete}>
            Delete vault
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default DeleteVaultModal;

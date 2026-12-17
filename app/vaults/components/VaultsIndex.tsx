"use client";

import { FiArchive, FiPlus } from "react-icons/fi";
import { Button } from "@/components/chakra-components";
import { PanelEmpty } from "@/components/ui";
import useFetchVaults from "@/hooks/useFetchVaults";
import useCreateVaultModal from "@/hooks/useCreateVaultModal";

/** The work area before a vault is chosen (desktop and tablet only). */
const VaultsIndex = () => {
  const { data: vaults, isLoading } = useFetchVaults();
  const { onOpen } = useCreateVaultModal();

  if (isLoading) return null;

  if (!vaults?.length)
    return (
      <PanelEmpty
        icon={FiArchive}
        title="Create your first vault"
        action={
          <Button variant="primary" leftIcon={<FiPlus />} onClick={onOpen}>
            New vault
          </Button>
        }
      >
        A vault groups related secrets, like Personal, Work or Family. Each
        secret inside stays locked until you enter your secret phrase.
      </PanelEmpty>
    );

  return (
    <PanelEmpty icon={FiArchive} title="Choose a vault">
      Pick a vault on the left to see its secrets.
    </PanelEmpty>
  );
};

export default VaultsIndex;

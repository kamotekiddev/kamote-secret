import axios, { AxiosError } from "axios";
import { useQuery } from "react-query";
import { Vault } from "@prisma/client";

export interface VaultSummary extends Vault {
  secrets?: { isDecrypted: boolean | null }[];
}

interface SuccessResponse {
  data: VaultSummary[];
}

const useFetchVaults = () =>
  useQuery<SuccessResponse, AxiosError<{ message: string }>, VaultSummary[]>({
    queryKey: ["vaults"],
    queryFn: () => axios.get("/api/vaults"),
    select: (response) => response.data,
  });

export default useFetchVaults;

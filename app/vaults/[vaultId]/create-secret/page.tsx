import type { Metadata } from "next";
import CreateSecretForm from "./CreateSecretForm";

export const metadata: Metadata = { title: "New secret" };

const CreateSecret = () => <CreateSecretForm />;

export default CreateSecret;

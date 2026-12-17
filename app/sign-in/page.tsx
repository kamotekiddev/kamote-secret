import type { Metadata } from "next";
import { redirect } from "next/navigation";
import SignInForm from "./SignInForm";
import getCurrentUser from "@/libs/getCurrentUser";
import AuthLayout from "@/components/layouts/AuthLayout";

export const metadata: Metadata = {
  title: "Sign in",
  alternates: { canonical: "/sign-in" },
};

export default async function SignInPage() {
  const user = await getCurrentUser();
  if (user) redirect("/vaults");

  return (
    <AuthLayout>
      <SignInForm />
    </AuthLayout>
  );
}

import type { Metadata } from "next";
import SignUpForm from "./SignUpForm";
import AuthLayout from "@/components/layouts/AuthLayout";

export const metadata: Metadata = {
  title: "Create account",
  alternates: { canonical: "/sign-up" },
};

export default function SignUp() {
  return (
    <AuthLayout>
      <SignUpForm />
    </AuthLayout>
  );
}

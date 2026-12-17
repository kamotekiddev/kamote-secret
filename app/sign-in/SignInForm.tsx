"use client";

import Link from "next/link";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaGoogle } from "react-icons/fa";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Box, Button, Flex, Stack, Text, useToast } from "@/components/chakra-components";
import FormInput from "@/components/forms/FormInput";
import SignInError from "@/components/SignInError";

const formSchema = z.object({
  email: z.string().trim().email({ message: "Enter a valid email address" }),
  password: z.string().min(1, { message: "Enter your password" }),
});

const defaultValues: z.infer<typeof formSchema> = {
  email: "",
  password: "",
};

export default function SignInForm() {
  const toast = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    signIn("google", { callbackUrl: "/vaults" }).finally(() => setIsGoogleLoading(false));
  };

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsFormSubmitting(true);
    signIn("credentials", { ...values, redirect: false })
      .then((callback) => {
        if (callback?.error)
          return toast({
            title: "Couldn't sign you in",
            description: "Check your email and password and try again.",
            status: "error",
          });
        return router.replace("/vaults");
      })
      .catch(() =>
        toast({
          title: "Something went wrong",
          description: "The server didn't respond. Please try again.",
          status: "error",
        })
      )
      .finally(() => setIsFormSubmitting(false));
  };

  return (
    <Box as="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Text as="h1" fontSize="22px" fontWeight={600} letterSpacing="-0.02em">
        Sign in
      </Text>
      <Text fontSize="sm" color="graphite.muted" mt={1}>
        Welcome back. Your vaults are where you left them.
      </Text>

      <Stack spacing={4} mt={6}>
        <SignInError error={searchParams.get("error") ?? ""} />
        <FormInput
          label="Email"
          type="email"
          autoComplete="email"
          {...register("email")}
          error={errors.email?.message}
        />
        <FormInput
          label="Password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
          error={errors.password?.message}
        />
        <Button isLoading={isFormSubmitting} variant="primary" type="submit" w="full" mt={2}>
          Sign in
        </Button>
      </Stack>

      <Flex align="center" gap={3} my={5} color="graphite.faint" fontSize="12px">
        <Box flex={1} h="1px" bg="graphite.seam" />
        or
        <Box flex={1} h="1px" bg="graphite.seam" />
      </Flex>

      <Button
        isLoading={isGoogleLoading}
        leftIcon={<FaGoogle />}
        onClick={handleGoogleLogin}
        w="full"
      >
        Continue with Google
      </Button>

      <Text mt={6} fontSize="sm" color="graphite.muted" textAlign="center">
        New here?{" "}
        <Button as={Link} href="/sign-up" variant="link" fontSize="sm">
          Create an account
        </Button>
      </Text>
    </Box>
  );
}

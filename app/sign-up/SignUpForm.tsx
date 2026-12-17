"use client";

import * as z from "zod";
import Link from "next/link";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { Box, Button, Stack, Text, useToast } from "@/components/chakra-components";
import FormInput from "@/components/forms/FormInput";
import useRegister from "@/hooks/auth/useRegister";

const formSchema = z.object({
  name: z.string().trim().min(1, { message: "Enter your name" }),
  email: z.string().trim().email({ message: "Enter a valid email address" }),
  password: z.string().min(1, { message: "Choose a password" }),
});

const defaultValues: z.infer<typeof formSchema> = {
  email: "",
  password: "",
  name: "",
};

export default function SignUpForm() {
  const toast = useToast();
  const router = useRouter();
  const { mutateAsync: registerAccount, isLoading } = useRegister();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const { data } = await registerAccount(values);
      toast({ title: "Account created", description: data.message, status: "success" });
      signIn("credentials", { ...values, redirect: false }).then((response) => {
        if (response?.error) return router.replace("/sign-in");
        return router.replace("/vaults");
      });
    } catch (error) {
      if (isAxiosError<{ message: string }>(error))
        toast({
          title: "Couldn't create your account",
          description: error.response?.data.message || "Please try again later.",
          status: "error",
        });
    }
  };

  return (
    <Box as="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Text as="h1" fontSize="22px" fontWeight={600} letterSpacing="-0.02em">
        Create your account
      </Text>
      <Text fontSize="sm" color="graphite.muted" mt={1}>
        After this you&rsquo;ll set the secret phrase that unlocks your secrets.
      </Text>

      <Stack spacing={4} mt={6}>
        <FormInput
          label="Name"
          autoComplete="name"
          isRequired
          {...register("name")}
          error={errors.name?.message}
        />
        <FormInput
          label="Email"
          type="email"
          autoComplete="email"
          isRequired
          {...register("email")}
          error={errors.email?.message}
        />
        <FormInput
          label="Password"
          type="password"
          autoComplete="new-password"
          isRequired
          {...register("password")}
          error={errors.password?.message}
        />
        <Button type="submit" isLoading={isLoading} variant="primary" w="full" mt={2}>
          Create account
        </Button>
      </Stack>

      <Text mt={6} fontSize="sm" color="graphite.muted" textAlign="center">
        Already have an account?{" "}
        <Button as={Link} href="/sign-in" variant="link" fontSize="sm">
          Sign in
        </Button>
      </Text>
    </Box>
  );
}

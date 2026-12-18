"use client";

import Link from "next/link";
import * as z from "zod";
import { useParams, useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { FiPlus, FiX } from "react-icons/fi";
import {
  Box,
  Button,
  Flex,
  Grid,
  IconButton,
  Stack,
  Text,
  useToast,
} from "@/components/chakra-components";
import useCreateSecret from "@/hooks/secrets/api/useCreateSecret";
import FormInput from "@/components/forms/FormInput";
import { Breadcrumb, PanelHeader, PanelLabel } from "@/components/ui";
import useFetchVaultById from "@/hooks/useFetchVaultById";

const formSchema = z.object({
  label: z.string().trim().min(1, { message: "Give the secret a name" }),
  secrets: z
    .array(
      z.object({
        key: z.string().trim().min(1, { message: "Add a field name" }),
        value: z.string().min(1, { message: "Add a value" }),
      })
    )
    .min(1),
});

type FormValues = z.infer<typeof formSchema>;

const defaultValues: FormValues = {
  label: "",
  secrets: [{ key: "", value: "" }],
};

const CreateSecretForm = () => {
  const toast = useToast();
  const router = useRouter();
  const { vaultId } = useParams();
  const { mutateAsync: createSecret, isLoading } = useCreateSecret();
  const { data: vault } = useFetchVaultById(vaultId as string);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues,
    resolver: zodResolver(formSchema),
  });

  const { fields, append, remove } = useFieldArray({ control, name: "secrets" });

  const onSubmit = async (values: FormValues) => {
    try {
      const { data } = await createSecret({
        vaultId: vaultId as string,
        data: { label: values.label, secret: values.secrets },
      });
      reset(defaultValues);
      router.replace(`/vaults/${vaultId}`);
      toast({ title: "Secret saved", description: data.message, status: "success" });
    } catch (error) {
      if (isAxiosError<{ message: string }>(error))
        toast({
          title: "Couldn't save the secret",
          description: error.response?.data?.message || "Please try again.",
          status: "error",
        });
    }
  };

  return (
    <Flex as="form" onSubmit={handleSubmit(onSubmit)} direction="column" minH="full" noValidate>
      <PanelHeader>
        <Breadcrumb vaultHref={`/vaults/${vaultId}`} vaultName={vault?.name} current="New secret" />
      </PanelHeader>

      <Box px={{ base: 4, md: 8 }} py={{ base: 5, md: 8 }} maxW="800px" w="full">
        <Text as="h2" fontSize={{ base: "24px", md: "26px" }} fontWeight={600} letterSpacing="-0.02em">
          New secret
        </Text>
        <Text fontSize="sm" color="graphite.muted" mt={1.5}>
          It&rsquo;s saved encrypted and stays locked until you unlock it with your secret phrase.
        </Text>

        <Box mt={8} maxW="420px">
          <FormInput
            label="Name"
            placeholder="e.g. Netflix"
            autoComplete="off"
            {...register("label")}
            isRequired
            error={errors.label?.message}
          />
        </Box>

        <Flex align="center" justify="space-between" mt={10} mb={3}>
          <PanelLabel>Fields</PanelLabel>
          <Text fontFamily="mono" fontSize="12px" color="graphite.muted">
            {fields.length}
          </Text>
        </Flex>

        <Stack spacing={2}>
          {fields.map((field, i) => (
            <Grid
              key={field.id}
              templateColumns={{ base: "1fr auto", md: "200px 1fr auto", lg: "1fr auto", xl: "200px 1fr auto" }}
              gap={3}
              alignItems="end"
              p={4}
              bg="graphite.panel"
              border="1px solid"
              borderColor="graphite.seam"
              borderRadius="md"
            >
              <Box gridColumn={{ base: "1 / 2", md: "auto", lg: "1 / 2", xl: "auto" }}>
                <FormInput
                  label="Field"
                  placeholder="e.g. Password"
                  autoComplete="off"
                  {...register(`secrets.${i}.key`)}
                  error={errors.secrets?.[i]?.key?.message}
                />
              </Box>
              <Box
                gridColumn={{ base: "1 / 2", md: "auto", lg: "1 / 2", xl: "auto" }}
                gridRow={{ base: 2, md: "auto", lg: 2, xl: "auto" }}
              >
                <FormInput
                  label="Value"
                  fontFamily="mono"
                  autoComplete="off"
                  spellCheck={false}
                  {...register(`secrets.${i}.value`)}
                  error={errors.secrets?.[i]?.value?.message}
                />
              </Box>
              <IconButton
                gridColumn={{ base: "2 / 3", md: "auto", lg: "2 / 3", xl: "auto" }}
                gridRow={{ base: "1 / 3", md: "auto", lg: "1 / 3", xl: "auto" }}
                alignSelf={{ base: "center", md: "end", lg: "center", xl: "end" }}
                variant="ghost"
                icon={<FiX />}
                aria-label={`Remove field ${i + 1}`}
                isDisabled={fields.length === 1}
                onClick={() => remove(i)}
              />
            </Grid>
          ))}
        </Stack>

        <Button
          mt={3}
          variant="ghost"
          color="sage.400"
          leftIcon={<FiPlus />}
          onClick={() => append({ key: "", value: "" })}
          _hover={{ bg: "graphite.hover", color: "sage.300" }}
        >
          Add field
        </Button>

        <Flex
          mt={10}
          pt={5}
          gap={3}
          justify="flex-end"
          borderTop="1px solid"
          borderColor="graphite.seam"
        >
          <Button as={Link} href={`/vaults/${vaultId}`}>
            Cancel
          </Button>
          <Button isLoading={isLoading} type="submit" variant="primary">
            Save secret
          </Button>
        </Flex>
      </Box>
    </Flex>
  );
};

export default CreateSecretForm;

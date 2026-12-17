import { forwardRef } from "react";
import {
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
  Textarea,
  TextareaProps,
} from "@/components/chakra-components";

interface Props extends TextareaProps {
  label: string;
  error?: string;
  description?: string;
  isRequired?: boolean;
}

const FormTextArea = forwardRef<HTMLTextAreaElement, Props>(
  ({ label, error, description, isRequired, ...props }, ref) => {
    return (
      <FormControl isRequired={isRequired} isInvalid={!!error}>
        <FormLabel>{label}</FormLabel>
        <Textarea {...props} ref={ref} />
        {description && !error && <FormHelperText>{description}</FormHelperText>}
        <FormErrorMessage>{error}</FormErrorMessage>
      </FormControl>
    );
  }
);

FormTextArea.displayName = "FormTextArea";

export default FormTextArea;

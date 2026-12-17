import { forwardRef } from "react";
import {
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
  Input,
  InputProps,
} from "@/components/chakra-components";

interface Props extends InputProps {
  isRequired?: boolean;
  label: string;
  error?: string;
  description?: string;
}

const FormInput = forwardRef<HTMLInputElement, Props>(
  ({ isRequired, label, error, description, ...props }, ref) => {
    return (
      <FormControl isRequired={isRequired} isInvalid={!!error}>
        <FormLabel>{label}</FormLabel>
        <Input {...props} ref={ref} />
        {description && !error && <FormHelperText>{description}</FormHelperText>}
        <FormErrorMessage>{error}</FormErrorMessage>
      </FormControl>
    );
  }
);

FormInput.displayName = "FormInput";

export default FormInput;

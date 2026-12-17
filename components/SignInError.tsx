import { Alert, AlertDescription, AlertIcon } from "@/components/chakra-components";

const errors: Record<string, string> = {
  Signin: "Try signing in with a different account.",
  OAuthSignin: "Try signing in with a different account.",
  OAuthCallback: "Try signing in with a different account.",
  OAuthCreateAccount: "Try signing in with a different account.",
  EmailCreateAccount: "Try signing in with a different account.",
  Callback: "Try signing in with a different account.",
  OAuthAccountNotLinked:
    "This email already has an account. Sign in the way you did the first time.",
  EmailSignin: "Check your email address.",
  CredentialsSignin: "Sign in failed. Check your email and password.",
  default: "Unable to sign in. Please try again.",
};

interface Props {
  error: string;
}

const SignInError = ({ error }: Props) => {
  if (!error) return null;

  return (
    <Alert status="error" variant="subtle" fontSize="sm" py={3}>
      <AlertIcon boxSize="16px" />
      <AlertDescription color="graphite.text">{errors[error] ?? errors.default}</AlertDescription>
    </Alert>
  );
};

export default SignInError;

import { formErrorClass } from "@/app/config/ui";

type FormErrorProps = {
  message: string | null;
};

export default function FormError({ message }: FormErrorProps) {
  if (!message) {
    return null;
  }

  return (
    <p className={formErrorClass} role="alert">
      {message}
    </p>
  );
}

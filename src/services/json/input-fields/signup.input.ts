// services/json/input-fields/signup.input.ts
import { SignupPayload } from "@/types/interface/auth.interface";

export interface SignupInputField {
  name: keyof SignupPayload;
  label: string;
  type: string;
  placeholder: string;
}

export const signupInputFields: SignupInputField[] = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "John Doe",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "your.email@example.com",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "******",
  },
];
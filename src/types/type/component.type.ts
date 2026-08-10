import { FieldValues, Path, UseFormRegister } from "react-hook-form";

export type DynamicInputProps<T extends FieldValues = FieldValues> = {
  label: string;
  name: Path<T>;
  type?: string;
  placeholder?: string; 
  register: UseFormRegister<T>; 
  error?: string;
  isTextarea?: boolean;
  rows?: number;
  disabled?: boolean;
  className?: string; 
};
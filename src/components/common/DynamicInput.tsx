"use client";

import { memo, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FieldValues } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DynamicInputProps } from "@/types/type/component.type";

const DynamicInputComponent = <T extends FieldValues>({
  label,
  name,
  type = "text",
  placeholder,
  register,
  error,
  isTextarea = false,
  rows = 4,
  disabled = false,
}: DynamicInputProps<T>) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password" ? (showPassword ? "text" : "password") : type;

  return (
    <div className="space-y-2 mb-3">
      <Label htmlFor={name}>{label}</Label>

      {isTextarea ? (
        <Textarea
          id={name}
          rows={rows}
          placeholder={placeholder}
          {...register(name)}
          className="transition-all focus:ring-2 focus:ring-[#C76D1F]"
        />
      ) : (
        <div className="relative">
          <Input
            id={name}
            type={inputType}
            placeholder={placeholder}
            {...register(name)}
            className={`transition-all focus:ring-2 focus:ring-[#C76D1F] ${
              type === "password" ? "pr-10" : ""
            }`}
            disabled={disabled}
          />

          {type === "password" && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};

const DynamicInput = memo(DynamicInputComponent) as typeof DynamicInputComponent;

export default DynamicInput;

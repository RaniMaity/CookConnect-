"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

import { LoginPayload } from "@/types/interface/auth.interface";
import { loginSchema } from "@/services/validation/login.validation";
import { loginInputFields } from "@/services/json/input-fields/login.input";
import DynamicInput from "./common/DynamicInput";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();
  const { loginUser, isLoading, closeAuthModal, setActiveTab } = useAuthStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginPayload) => {
    try {
      const res = await loginUser(data);
      if (res.success) {
        toast.success(res.message);
        reset();

        if (res.data.role === "ADMIN") {
          closeAuthModal();
          router.push("/admin/dashboard");
        } else {
          closeAuthModal();
        }
        closeAuthModal();
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      console.error("Login form error", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-0 text-left">
      {loginInputFields.map((field) => {
        const fieldName = field.name as keyof LoginPayload;

        return (
        <div key={field.name}>
          <DynamicInput
            name={fieldName as any}
            label={field.label}
            type={field.type}
            placeholder={field.placeholder}
            register={register}
            error={errors[fieldName]?.message as any}
          />
        </div>
        );
      })}

      <Button
        type="submit"
        className="mt-1 h-11 w-full rounded-full bg-[#C76D1F] text-sm font-bold text-white hover:bg-[#a85f18]"
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <>
            Login
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>

      <p className="pt-4 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={() => setActiveTab("signup")}
          className="font-semibold text-[#C76D1F] hover:text-[#a85f18] hover:underline"
        >
          Sign Up
        </button>
      </p>
    </form>
  );
};

export default LoginForm;

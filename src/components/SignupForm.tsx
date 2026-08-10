"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

import { SignupPayload } from "@/types/interface/auth.interface";
import { signupSchema } from "@/services/validation/signup.validation";
import { signupInputFields } from "@/services/json/input-fields/signup.input";
import DynamicInput from "./common/DynamicInput";
import { Button } from "./ui/button";

const SignupForm = () => {
  const { signupUser, isLoading, setActiveTab } = useAuthStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<any>({
    resolver: yupResolver(signupSchema) as any,
  });

  const onSubmit = async (data: SignupPayload) => {
    try {
      const res = await signupUser(data);
      if (res.success) {
        toast.success(res.message || "Account created! Please login now.");

        reset();
        setActiveTab("login");
      } else {
        toast.error(res.message || "Signup failed!");
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-0 text-left">
      {signupInputFields.map((field) => {
        const fieldName = field.name as keyof SignupPayload;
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
            Create Account
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>

      <p className="pt-3 text-center text-xs text-muted-foreground">
        By joining, you agree to our Terms and Privacy Policy.
      </p>

      <p className="pt-2 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => setActiveTab("login")}
          className="font-semibold text-[#C76D1F] hover:text-[#a85f18] hover:underline"
        >
          Sign in
        </button>
      </p>
    </form>
  );
};

export default SignupForm;

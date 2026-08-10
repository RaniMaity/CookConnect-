import * as yup from "yup";

export const adminProfileSchema = yup.object({
  name: yup
    .string()
    .required("Full name is required")
    .min(2, "Name must be at least 2 characters"),
  email: yup
    .string()
    .email("Enter a valid email address")
    .required("Email is required"),
  bio: yup
    .string()
    .max(200, "Bio cannot exceed 200 characters")
    .default(""),
  location: yup
    .string()
    .max(50, "Location cannot exceed 50 characters")
    .default(""),
});

export const adminPasswordSchema = yup.object({
  newPassword: yup
    .string()
    .required("New password is required")
    .min(6, "Password must be at least 6 characters"),
  confirmPassword: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("newPassword")], "Passwords must match"),
});

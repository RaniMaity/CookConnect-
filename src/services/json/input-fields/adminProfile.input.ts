export const adminProfileInputFields = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    isTextarea: false,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Enter your email address",
    isTextarea: false,
  },
  {
    name: "location",
    label: "Location",
    type: "text",
    placeholder: "City, Country",
    isTextarea: false,
  },
  {
    name: "bio",
    label: "Bio",
    type: "text",
    placeholder: "A short note about yourself (optional)",
    isTextarea: true,
    rows: 4,
  },
] as const;

export const adminPasswordInputFields = [
  {
    name: "newPassword",
    label: "New Password",
    type: "password",
    placeholder: "Enter new password",
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: "password",
    placeholder: "Confirm new password",
  },
] as const;

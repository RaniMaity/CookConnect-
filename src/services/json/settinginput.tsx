export const settingsTabs = [
  {
    id: "general",
    title: "General Settings",
    subtitle: "Platform & Brand",
  },
  {
    id: "permissions",
    title: "User Permissions",
    subtitle: "Roles & Access",
  },
  {
    id: "notifications",
    title: "Notifications",
    subtitle: "Alerts & Emails",
  },
  {
    id: "integrations",
    title: "API & Integrations",
    subtitle: "External Services",
  },
  {
    id: "security",
    title: "Security",
    subtitle: "2FA & Logs",
  },
] as const;

export const logoData = {
  title: "Click to upload or drag and drop",
  formats: "SVG, PNG, or JPG",
  size: "(max. 800×400px)",
};

export const timezoneOptions = [
  "Asia/Kolkata (IST)",
  "PST (Pacific Standard Time)",
  "EST (Eastern Standard Time)",
  "CST (Central Standard Time)",
  "MST (Mountain Standard Time)",
  "UTC (Coordinated Universal Time)",
] as const;

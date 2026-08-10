export const getSupabaseErrorMessage = (
  err: unknown,
  fallback = "Something went wrong"
): string => {
  if (err instanceof Error && err.message) return err.message;

  if (typeof err === "object" && err !== null && "message" in err) {
    const message = String((err as { message?: string }).message || "");
    if (message) return message;
  }

  return fallback;
};

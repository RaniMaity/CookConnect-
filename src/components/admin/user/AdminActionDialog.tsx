"use client";

import { AlertTriangle, Loader2, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface AdminActionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  variant?: "danger" | "warning";
  isPending?: boolean;
  onConfirm: () => void;
}

const dialogTone = {
  danger: {
    icon: AlertTriangle,
    iconClassName:
      "border-red-200 bg-red-50 text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400",
    buttonClassName:
      "bg-red-600 text-white hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600",
  },
  warning: {
    icon: ShieldAlert,
    iconClassName:
      "border-amber-200 bg-amber-50 text-amber-600 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400",
    buttonClassName:
      "bg-amber-500 text-white hover:bg-amber-600 dark:bg-amber-500 dark:hover:bg-amber-600",
  },
};

export default function AdminActionDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  variant = "danger",
  isPending = false,
  onConfirm,
}: AdminActionDialogProps) {
  const tone = dialogTone[variant];
  const Icon = tone.icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={!isPending}
        className="max-w-md gap-0 overflow-hidden rounded-3xl border border-border bg-card p-0 shadow-2xl"
      >
        <div className="p-6">
          <DialogHeader className="gap-4">
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl border",
                tone.iconClassName
              )}
            >
              <Icon size={22} />
            </div>

            <div className="space-y-2">
              <DialogTitle className="text-xl font-bold text-foreground">
                {title}
              </DialogTitle>
              <DialogDescription className="text-sm leading-6 text-muted-foreground">
                {description}
              </DialogDescription>
            </div>
          </DialogHeader>
        </div>

        <DialogFooter className="m-0 flex flex-row justify-end gap-2 rounded-none border-t border-border bg-muted/40 px-6 py-4 dark:bg-muted/20">
          <Button
            type="button"
            variant="outline"
            className="cursor-pointer rounded-xl border-border bg-background text-foreground hover:bg-accent"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            {cancelLabel}
          </Button>

          <Button
            type="button"
            className={cn("cursor-pointer rounded-xl", tone.buttonClassName)}
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="animate-spin" />
                Processing...
              </>
            ) : (
              confirmLabel
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

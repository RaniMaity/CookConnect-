"use client";

import { useState } from "react";
import { MoreHorizontal, Eye, Ban, Trash2, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useBlockUser, useDeleteUser } from "@/hooks/useAdminUsers";
import type { AdminUser } from "@/types/interface/admin/admin.interface";
import AdminActionDialog from "./AdminActionDialog";

interface UserActionMenuProps {
  user: AdminUser;
}

export default function UserActionMenu({ user }: UserActionMenuProps) {
  const router = useRouter();
  const blockMutation = useBlockUser();
  const deleteMutation = useDeleteUser();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const getUserLabel = () => user.name?.trim() || user.email || "this user";

 const handleBlockToggle = () => {
    // Safety check: prevent admins from blocking other admins
    if (user.role === "ADMIN") {
      toast.error("Security restriction: You cannot block another administrator.");
      return;
    }

    const nextBlockState = !user.is_blocked;
    blockMutation.mutate(
      {
        userId: user.id,
        isBlocked: nextBlockState,
      },
      {
        onSuccess: () => {
          toast.success(
            nextBlockState ? "User blocked successfully" : "User unblocked successfully"
          );
        },
        onError: (err: unknown) => {
          const message =
            err instanceof Error
              ? err.message
              : "Failed to update user block status";

          toast.error(message);
        },
      }
    );
  };

  const handleDelete = () => {
    deleteMutation.mutate(user.id, {
      onSuccess: () => {
        toast.success("User deleted successfully");
        setIsDeleteDialogOpen(false);
      },
      onError: (err: unknown) => {
        const message = err instanceof Error ? err.message : "Failed to delete user";
        toast.error(message);
      },
    });
  };

  const isPending = blockMutation.isPending || deleteMutation.isPending;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-all duration-200 hover:bg-accent active:scale-95 focus:outline-none">
        {isPending ? (
          <Loader2 size={16} className="animate-spin text-muted-foreground" />
        ) : (
          <MoreHorizontal size={18} className="text-muted-foreground" />
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48 rounded-xl p-1 shadow-md border-border">
        <DropdownMenuItem
          onClick={() => router.push(`/admin/users/${user.id}`)}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium cursor-pointer"
        >
          <Eye size={15} className="text-muted-foreground" />
          View Profile
        </DropdownMenuItem>

        <DropdownMenuSeparator className="my-1 bg-border" />

        <DropdownMenuItem
          onClick={handleBlockToggle}
          disabled={isPending}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-amber-600 dark:text-amber-400 focus:text-amber-600 cursor-pointer"
        >
          <Ban size={15} />
          {user.is_blocked ? "Unblock User" : "Block User"}
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setIsDeleteDialogOpen(true)}
          disabled={isPending}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400 focus:text-red-600 cursor-pointer"
        >
          <Trash2 size={15} />
          Delete User
        </DropdownMenuItem>
      </DropdownMenuContent>

      <AdminActionDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete User"
        description={`Are you sure you want to delete ${getUserLabel()}? This action cannot be undone.`}
        confirmLabel="Delete"
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </DropdownMenu>
  );
}

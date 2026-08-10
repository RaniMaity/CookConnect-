"use client";

import { useMemo, useState } from "react";
import {
  ShieldBan,
  ShieldCheck,
  Trash2,
  Users,
  RotateCcw,
  CheckCheck,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { adminCardClass } from "@/components/admin/common/AdminShell";
import { useAdminUserStore } from "@/store/admin/useAdminUserStore";
import { useAdminUserSelectionStore } from "@/store/admin/useAdminUserSelectionStore";
import { useBulkBlockUsers, useBulkDeleteUsers } from "@/hooks/useAdminUsers";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import AdminActionDialog from "./AdminActionDialog";
import type { AdminUser } from "@/types/interface/admin/admin.interface";

const fieldClass =
  "h-11 w-full rounded-2xl border border-border bg-card px-4 text-sm font-medium text-foreground outline-none cursor-pointer disabled:opacity-50";

interface UserToolbarProps {
  users?: AdminUser[];
  onBulkBlock?: () => void;
  onDelete?: () => void;
  isFetching?: boolean;
}

export default function UserToolbar({
  users = [],
  onBulkBlock,
  onDelete,
  isFetching = false,
}: UserToolbarProps) {
  const {
    search,
    role,
    status,
    limit,
    setSearch,
    setRole,
    setStatus,
    setLimit,
    setPage,
  } = useAdminUserStore();
  const { selectedUserIds, clearSelection } = useAdminUserSelectionStore();
  const bulkBlockMutation = useBulkBlockUsers();
  const bulkDeleteMutation = useBulkDeleteUsers();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const selectedCount = selectedUserIds.length;
  const isBulkPending =
    bulkBlockMutation.isPending || bulkDeleteMutation.isPending;

  const getErrorMessage = (err: unknown) => {
    if (err instanceof Error) return err.message;
    if (typeof err === "string") return err;
    return "";
  };

  const hasActiveFilters = useMemo(
    () => search.trim() !== "" || role !== "ALL" || status !== "ALL" || limit !== 10,
    [limit, role, search, status]
  );

  const resetFilters = () => {
    setSearch("");
    setRole("ALL");
    setStatus("ALL");
    setLimit(10);
    setPage(1);
  };

  const getBlockableUserIds = () => {
    const selectedUsers = users.filter((user) => selectedUserIds.includes(user.id));
    const adminUsers = selectedUsers.filter((user) => user.role === "ADMIN");
    const blockableIds = selectedUsers
      .filter((user) => user.role !== "ADMIN")
      .map((user) => user.id);

    return { adminUsers, blockableIds };
  };

  const handleBulkBlock = () => {
    if (!selectedUserIds.length) return;

    const { adminUsers, blockableIds } = getBlockableUserIds();

    if (adminUsers.length > 0) {
      toast.error("Administrators cannot be blocked and were skipped.");
    }

    if (!blockableIds.length) return;

    bulkBlockMutation.mutate(
      { userIds: blockableIds, isBlocked: true },
      {
        onSuccess: () => {
          toast.success("Selected users blocked successfully");
          clearSelection();
        },
        onError: (err: unknown) => {
          toast.error(getErrorMessage(err) || "Failed to block selected users");
        },
      }
    );
  };

  const handleBulkUnblock = () => {
    if (!selectedUserIds.length) return;

    bulkBlockMutation.mutate(
      { userIds: selectedUserIds, isBlocked: false },
      {
        onSuccess: () => {
          toast.success("Selected users unblocked successfully");
          clearSelection();
        },
        onError: (err: unknown) => {
          toast.error(getErrorMessage(err) || "Failed to unblock selected users");
        },
      }
    );
  };

  const handleBulkDelete = () => {
    if (!selectedUserIds.length) return;

    bulkDeleteMutation.mutate(selectedUserIds, {
      onSuccess: () => {
        toast.success("Selected users deleted successfully");
        clearSelection();
        setIsDeleteDialogOpen(false);
      },
      onError: (err: unknown) => {
        toast.error(getErrorMessage(err) || "Failed to delete selected users");
      },
    });
  };

  return (
    <section className="w-full">
      <div className={cn(adminCardClass, "p-5")}>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <Users size={13} />
                User Management
              </div>
              <h1 className="mt-3 text-[28px] font-bold tracking-tight text-foreground">
                Manage registered users
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Review accounts, control access and keep the user table in sync with live admin actions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedCount > 0 ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCheck size={14} />
                  {selectedCount} selected
                </div>
              ) : null}

              <Button
                type="button"
                variant="outline"
                className="cursor-pointer rounded-xl"
                onClick={resetFilters}
                disabled={!hasActiveFilters || isFetching}
              >
                <RotateCcw />
                Reset filters
              </Button>

              <Button
                type="button"
                variant="outline"
                className="cursor-pointer rounded-xl"
                onClick={clearSelection}
                disabled={selectedCount === 0 || isBulkPending}
              >
                Clear selection
              </Button>
            </div>
          </div>

          <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <label className="rounded-3xl border border-border bg-muted/30 p-4">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Search
              </span>
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="text"
                  disabled={isFetching}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by name or email..."
                  className={cn(fieldClass, "pl-11")}
                />
              </div>
            </label>

            <label className="rounded-3xl border border-border bg-muted/30 p-4">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Role
              </span>
              <select
                disabled={isFetching}
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  setPage(1);
                }}
                className={fieldClass}
              >
                <option value="ALL">All Roles</option>
                <option value="ADMIN">Admin</option>
                <option value="USER">User</option>
              </select>
            </label>

            <label className="rounded-3xl border border-border bg-muted/30 p-4">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Status
              </span>
              <select
                disabled={isFetching}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
                className={fieldClass}
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="BLOCKED">Blocked</option>
              </select>
            </label>

            <label className="rounded-3xl border border-border bg-muted/30 p-4">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Rows
              </span>
              <select
                disabled={isFetching}
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                className={fieldClass}
              >
                <option value={5}>5 per page</option>
                <option value={10}>10 per page</option>
                <option value={20}>20 per page</option>
                <option value={50}>50 per page</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border bg-muted/20 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-foreground">Bulk actions</p>
            <p className="text-xs text-muted-foreground">
              Select one or more users to block access or permanently remove them.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer rounded-xl border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 hover:text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
              disabled={selectedCount === 0 || isBulkPending}
              onClick={onBulkBlock ?? handleBulkBlock}
            >
              <ShieldBan />
              Block selected
            </Button>

            <Button
              type="button"
              variant="outline"
              className="cursor-pointer rounded-xl border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
              disabled={selectedCount === 0 || isBulkPending}
              onClick={handleBulkUnblock}
            >
              <ShieldCheck />
              Unblock selected
            </Button>

            <Button
              type="button"
              variant="outline"
              className="cursor-pointer rounded-xl border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20"
              disabled={selectedCount === 0 || isBulkPending}
              onClick={() => {
                if (onDelete) {
                  onDelete();
                  return;
                }

                setIsDeleteDialogOpen(true);
              }}
            >
              <Trash2 />
              Delete selected
            </Button>
          </div>
        </div>
      </div>

      <AdminActionDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Selected Users"
        description={`Are you sure you want to delete ${selectedCount} selected user${selectedCount === 1 ? "" : "s"}? This action cannot be undone.`}
        confirmLabel="Delete Users"
        isPending={bulkDeleteMutation.isPending}
        onConfirm={handleBulkDelete}
      />
    </section>
  );
}

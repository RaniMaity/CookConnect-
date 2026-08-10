"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, ShieldBan, UsersRound } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import UserActionMenu from "./userActionMenu";
import { useAdminUserSelectionStore } from "@/store/admin/useAdminUserSelectionStore";
import type { AdminUser } from "@/types/interface/admin/admin.interface";
import { Skeleton } from "@/components/ui/skeleton";


const roleStyle = {
  Admin:
    "bg-primary/10 text-primary border-primary/20 dark:bg-primary/15 dark:text-primary-foreground",
  User:
    "bg-muted text-foreground border-border dark:bg-muted/60 dark:text-foreground",
};

const dotStyle = {
  Active: "bg-green-600 dark:bg-green-400",
  Blocked: "bg-red-600 dark:bg-red-400",
};

interface UsersTableProps {
  users: AdminUser[];
  totalUsers: number;
  page: number;
  limit: number;
  isLoading: boolean;
  isError: boolean;
  setPrev: () => void;
  setNext: () => void;
}

export default function UsersTable({
  users = [],
  totalUsers = 0,
  page = 1,
  limit = 10,
  isLoading = false,
  isError = false,
  setPrev,
  setNext,
}: UsersTableProps) {
  const totalPages = Math.ceil(totalUsers / limit);
  const { selectedUserIds, toggleSelectUser, toggleSelectAll } =
    useAdminUserSelectionStore();

  const currentUserIds = users.map((u) => u.id);
  const allSelected =
    currentUserIds.length > 0 &&
    currentUserIds.every((id) => selectedUserIds.includes(id));

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-[28px] border border-border/70 bg-card shadow-sm">
        <div className="border-b border-border/70 px-6 py-5">
          <Skeleton className="h-6 w-48 rounded-xl" />
          <Skeleton className="mt-3 h-4 w-72 rounded-xl" />
        </div>

        <div className="space-y-4 p-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-[32px_minmax(260px,1.5fr)_130px_140px_120px_60px] items-center gap-4 rounded-2xl border border-border/60 px-4 py-4"
            >
              <Skeleton className="h-4 w-4 rounded" />
              <div className="flex items-center gap-3">
                <Skeleton className="h-11 w-11 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32 rounded-lg" />
                  <Skeleton className="h-3 w-44 rounded-lg" />
                </div>
              </div>
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-4 w-24 rounded-lg" />
              <Skeleton className="h-4 w-20 rounded-lg" />
              <Skeleton className="ml-auto h-8 w-8 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-[28px] border border-red-200 bg-red-50 p-10 text-center text-red-600 shadow-sm dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
        Failed to load users.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-border/70 bg-card text-card-foreground shadow-sm transition-all duration-300 hover:border-primary/20 hover:shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-muted/30 px-6 py-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <UsersRound size={13} />
            Live user table
          </div>
          <h2 className="mt-3 text-lg font-semibold text-foreground">
            Registered users
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Status badges and action menus stay synced after each admin action.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <ShieldBan size={14} />
          {totalUsers} total users
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[980px] w-full border-collapse">
          <thead className="bg-muted/50">
            <tr className="border-b border-border">
            <th className="w-12 px-6 py-3.5 text-left">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={() => toggleSelectAll(currentUserIds)}
                className="h-4 w-4 rounded border-border text-primary focus:ring-0 cursor-pointer"
              />
            </th>
            <th className="px-6 py-3.5 text-left text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              User Details
            </th>
            <th className="px-6 py-3.5 text-left text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Role
            </th>
            <th className="px-6 py-3.5 text-left text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Join Date
            </th>
            <th className="px-6 py-3.5 text-left text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Status
            </th>
            <th className="px-6 py-3.5 text-right text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Actions
            </th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-20 text-center">
                  <div className="mx-auto max-w-md">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                      <UsersRound size={24} />
                    </div>
                    <p className="mt-4 text-base font-semibold text-foreground">
                      No users found
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Try changing the search keyword or filters to load another set of users.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              users.map((user: AdminUser, index: number) => {
                const roleKey = user.role === "ADMIN" ? "Admin" : "User";
                const statusKey = user.is_blocked ? "Blocked" : "Active";
                const isSelected = selectedUserIds.includes(user.id);

                return (
                  <tr
                    key={user.id}
                    className={cn(
                      "border-b border-border/70 transition-colors duration-200 hover:bg-accent/40",
                      index === 0 && "bg-accent/20"
                    )}
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectUser(user.id)}
                        className="h-4 w-4 rounded border-border text-primary focus:ring-0 cursor-pointer"
                      />
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-11 overflow-hidden rounded-full border border-border/60 bg-muted">
                          <Image
                            src={
                              user.profilePic?.trim()
                                ? user.profilePic
                                : "/users/avatar-placeholder.svg"
                            }
                            alt={user.name || "User"}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="text-[14px] font-semibold text-foreground">
                            {user.name || "Unnamed User"}
                          </h4>
                          <p className="text-[13px] text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                          roleStyle[roleKey]
                        )}
                      >
                        {roleKey}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span className="text-[14px] text-foreground">
                        {user.created_at
                          ? format(new Date(user.created_at), "dd MMM yyyy")
                          : "N/A"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-semibold",
                          !user.is_blocked
                            ? "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                            : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                        )}
                      >
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            dotStyle[statusKey]
                          )}
                        />
                        {statusKey}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <UserActionMenu user={user} />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-card px-6 py-4 transition-colors duration-300">
        <p className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">
            {users.length === 0 ? 0 : (page - 1) * limit + 1}
          </span>{" "}
          to{" "}
          <span className="font-medium text-foreground">
            {Math.min(page * limit, totalUsers)}
          </span>{" "}
          of <span className="font-medium text-foreground">{totalUsers}</span> users
        </p>

        <div className="flex items-center gap-1">
          <button
            disabled={page <= 1}
            onClick={setPrev}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground",
              "transition-all duration-200 hover:bg-accent active:scale-95 disabled:opacity-50 cursor-pointer"
            )}
          >
            <ChevronLeft size={16} />
          </button>

          <span className="px-3 text-sm font-medium text-muted-foreground">
            Page {page} of {Math.max(totalPages, 1)}
          </span>

          <button
            disabled={page >= totalPages || totalPages === 0}
            onClick={setNext}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground",
              "transition-all duration-200 hover:bg-accent active:scale-95 disabled:opacity-50 cursor-pointer"
            )}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

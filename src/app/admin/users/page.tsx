"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ShieldAlert, ShieldCheck, UserCog, UsersRound } from "lucide-react";
import { AdminPage, adminCardClass } from "@/components/admin/common/AdminShell";
import UserToolbar from "@/components/admin/user/UserToolbar";
import UsersTable from "@/components/admin/user/UserTable";

import { useAdminUsers, useAdminUserStats } from "@/hooks/useAdminUsers";
import { useAdminUserStore } from "@/store/admin/useAdminUserStore";

function UsersPageContent() {
  const searchParams = useSearchParams();
  const {
    page,
    limit,
    search,
    role,
    status,
    setPrev,
    setNext,
    setSearch,
    setPage,
  } = useAdminUserStore();

  useEffect(() => {
    const querySearch = searchParams.get("search");
    if (querySearch) {
      setSearch(querySearch);
      setPage(1);
    }
  }, [searchParams, setSearch, setPage]);

  const {
    data,
    isLoading,
    isFetching,
    isError,
  } = useAdminUsers({
    page,
    limit,
    search,
    role,
    status,
  });

  const { data: statsData } = useAdminUserStats();

  const users = data?.users ?? [];

  const stats = [
    {
      title: "Total Users",
      value: statsData?.total ?? 0,
      description: "All registered accounts",
      icon: UsersRound,
      iconClassName: "bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300",
    },
    {
      title: "Active",
      value: statsData?.active ?? 0,
      description: "Users with platform access",
      icon: ShieldCheck,
      iconClassName: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    },
    {
      title: "Blocked",
      value: statsData?.blocked ?? 0,
      description: "Restricted accounts",
      icon: ShieldAlert,
      iconClassName: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
    },
    {
      title: "Admins",
      value: statsData?.admins ?? 0,
      description: "Administrator accounts",
      icon: UserCog,
      iconClassName: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    },
  ];

  return (
    <AdminPage>
      <UserToolbar users={users} isFetching={isFetching} />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <article key={item.title} className={`${adminCardClass} p-5`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {item.title}
                  </p>
                  <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                </div>

                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.iconClassName}`}>
                  <Icon size={20} />
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <div>
        <UsersTable
            users={users}
            totalUsers={data?.total ?? 0}
            page={page}
            limit={limit}
            setPrev={setPrev}
            setNext={setNext}
            isLoading={isLoading}
            isError={isError}
          />
      </div>
    </AdminPage>
  );
}

export default function UsersPage() {
  return (
    <Suspense fallback={null}>
      <UsersPageContent />
    </Suspense>
  );
}

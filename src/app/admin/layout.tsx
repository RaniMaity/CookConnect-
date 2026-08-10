import AdminNavbar from "@/layout/admin-panel/AdminNavbar";
import Sidebar from "@/layout/admin-panel/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col lg:ml-[270px]">
        <AdminNavbar />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

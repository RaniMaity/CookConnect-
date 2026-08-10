import AdminProfileView from "@/components/admin/profile/AdminProfileView";
import { AdminPage } from "@/components/admin/common/AdminShell";

export default function AdminProfilePage() {
  return (
    <AdminPage containerClassName="max-w-[1200px]">
      <AdminProfileView />
    </AdminPage>
  );
}

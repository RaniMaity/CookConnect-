import UserSettingsContent from "@/components/user/settings/UserSettingsContent";

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-background py-6">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <UserSettingsContent />
      </div>
    </main>
  );
}

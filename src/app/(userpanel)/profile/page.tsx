import ProfileTabs from "@/components/profile/ProfileTabs";

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProfileTabs />
      </div>
    </main>
  );
}
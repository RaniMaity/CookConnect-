import RecipeDetail from "@/components/admin/content/RecipeDetail";
import ReportPanel from "@/components/admin/content/ReportPanel";
// import AdminNotes from "@/components/admin/content/AdminNotes";

const RecipeDetailsPage = () => {
  return (
    <main className="min-h-screen bg-[#F8F9FA]">

      <div className="mx-auto max-w-[1600px] px-8 py-8">

        {/* ================= Header ================= */}

        <div className="mb-8">

          <h1 className="text-[36px] font-bold tracking-[-0.03em] text-[#173124]">

            Recipe Review

          </h1>

          <p className="mt-2 text-[15px] text-[#667085]">

            Review recipe content before publishing or taking moderation actions.

          </p>

        </div>

        {/* ================= Main Layout ================= */}

        <div className="grid gap-8 2xl:grid-cols-[1.75fr_520px]">

          {/* Left */}

          <div className="space-y-8">

            <RecipeDetail />

            {/* <AdminNotes /> */}

          </div>

          {/* Right */}

          <div>

            <ReportPanel />

          </div>

        </div>

      </div>

    </main>
  );
};

export default RecipeDetailsPage;
"use client";

import Image from "next/image";
import {
  TriangleAlert,
  User,
  CalendarDays,
  ShieldAlert,
} from "lucide-react";
import { creatorData, reportData } from "@/services/json/contentinput";



const ReportPanel = () => {
  return (
    <aside className="sticky top-6 space-y-6">

      {/* ================= Report Card ================= */}

      <section className="overflow-hidden rounded-[24px] border border-[#E9EEF3] bg-white shadow-[0_8px_30px_rgba(16,24,40,0.05)]">

        {/* Header */}

        <div className="border-b border-[#EEF2F6] px-7 py-6">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF3F2]">

              <TriangleAlert
                size={22}
                className="text-[#D92D20]"
              />

            </div>

            <div>

              <h2 className="text-[22px] font-bold text-[#173124]">

                Report Details

              </h2>

              <p className="mt-1 text-[13px] text-[#667085]">

                Review the submitted report before taking action.

              </p>

            </div>

          </div>

        </div>

        {/* Body */}

        <div className="space-y-6 px-7 py-7">

          {/* Reason */}

          <div>

            <p className="text-[13px] font-semibold uppercase tracking-wide text-[#98A2B3]">

              Reason

            </p>

            <div className="mt-3 rounded-2xl bg-[#FFF4F2] px-4 py-3">

              <span className="text-[15px] font-semibold text-[#D92D20]">

                {reportData.reason}

              </span>

            </div>

          </div>

          {/* Reported By */}

          <div className="flex items-start gap-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173124]/10">

              <User
                size={18}
                className="text-[#173124]"
              />

            </div>

            <div>

              <p className="text-[13px] text-[#98A2B3]">

                Reported By

              </p>

              <h4 className="mt-1 text-[15px] font-semibold text-[#173124]">

                {reportData.reportedBy}

              </h4>

            </div>

          </div>

          {/* Report Date */}

          <div className="flex items-start gap-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173124]/10">

              <CalendarDays
                size={18}
                className="text-[#173124]"
              />

            </div>

            <div>

              <p className="text-[13px] text-[#98A2B3]">

                Report Date

              </p>

              <h4 className="mt-1 text-[15px] font-semibold text-[#173124]">

                {reportData.reportDate}

              </h4>

            </div>

          </div>

          {/* Status */}

          <div className="flex items-start gap-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3F2]">

              <ShieldAlert
                size={18}
                className="text-[#D92D20]"
              />

            </div>

            <div>

              <p className="text-[13px] text-[#98A2B3]">

                Status

              </p>

              <span className="mt-2 inline-flex rounded-full bg-[#FEF3F2] px-3 py-1 text-[12px] font-semibold text-[#D92D20]">

                {reportData.status}

              </span>

            </div>

          </div>

          {/* Reports */}

          <div className="rounded-2xl border border-[#EEF2F6] bg-[#FCFCFD] p-5">

            <div className="flex items-center justify-between">

              <span className="text-[15px] text-[#667085]">

                Total Reports

              </span>

              <span className="text-[22px] font-bold text-[#173124]">

                {reportData.totalReports}

              </span>

            </div>

          </div>

          {/* Description */}

          <div>

            <p className="text-[13px] font-semibold uppercase tracking-wide text-[#98A2B3]">

              Description

            </p>

            <p className="mt-3 text-[15px] leading-7 text-[#667085]">

              {reportData.description}

            </p>

          </div>

        </div>

      </section>
            {/* ================= Moderation Actions ================= */}

      <section className="overflow-hidden rounded-[24px] border border-[#E9EEF3] bg-white shadow-[0_8px_30px_rgba(16,24,40,0.05)]">

        <div className="border-b border-[#EEF2F6] px-7 py-6">

          <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#173124]">
            Moderation Actions
          </h2>

          <p className="mt-1 text-[13px] leading-6 text-[#667085]">
            Choose an action for this reported recipe.
          </p>

        </div>

        <div className="space-y-4 p-7">

          {/* Approve */}

          <button
            type="button"
            className="flex h-[54px] w-full items-center justify-center rounded-[16px] bg-[#173124] text-[15px] font-semibold text-white transition-all duration-300 hover:bg-[#214235]"
          >
            Approve Recipe
          </button>

          {/* Revision */}

          <button
            type="button"
            className="flex h-[54px] w-full items-center justify-center rounded-[16px] border border-[#C76D1F] bg-[#FFF7ED] text-[15px] font-semibold text-[#C76D1F] transition-all duration-300 hover:bg-[#FDEDD9]"
          >
            Flag for Revision
          </button>

          {/* Delete */}

          <button
            type="button"
            className="flex h-[54px] w-full items-center justify-center rounded-[16px] border border-[#FECACA] bg-[#FEF2F2] text-[15px] font-semibold text-[#DC2626] transition-all duration-300 hover:bg-[#FEE2E2]"
          >
            Delete Recipe
          </button>

        </div>

      </section>

      {/* ================= Creator ================= */}

      <section className="overflow-hidden rounded-[24px] border border-[#E9EEF3] bg-white shadow-[0_8px_30px_rgba(16,24,40,0.05)]">

        <div className="border-b border-[#EEF2F6] px-7 py-6">

          <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#173124]">
            Recipe Creator
          </h2>

        </div>

        <div className="p-7">

          <div className="flex items-center gap-4">

            <div className="relative h-[68px] w-[68px] overflow-hidden rounded-full border border-[#E5E7EB] bg-[#F3F4F6]">

              <Image
                src={creatorData.avatar}
                alt={creatorData.name}
                fill
                className="object-cover"
              />

            </div>

            <div>

              <h3 className="text-[18px] font-bold text-[#173124]">
                {creatorData.name}
              </h3>

              <p className="mt-1 text-[14px] text-[#667085]">
                {creatorData.role}
              </p>

            </div>

          </div>

          <div className="mt-7 grid grid-cols-3 gap-3">

            <div className="rounded-2xl border border-[#EEF2F6] bg-[#FCFCFD] py-4 text-center">

              <h4 className="text-[22px] font-bold text-[#173124]">
                {creatorData.recipes}
              </h4>

              <p className="mt-1 text-[12px] text-[#98A2B3]">
                Recipes
              </p>

            </div>

            <div className="rounded-2xl border border-[#EEF2F6] bg-[#FCFCFD] py-4 text-center">

              <h4 className="text-[22px] font-bold text-[#173124]">
                {creatorData.followers}
              </h4>

              <p className="mt-1 text-[12px] text-[#98A2B3]">
                Followers
              </p>

            </div>

            <div className="rounded-2xl border border-[#EEF2F6] bg-[#FCFCFD] py-4 text-center">

              <h4 className="text-[16px] font-bold text-[#173124]">
                {creatorData.joined}
              </h4>

              <p className="mt-1 text-[12px] text-[#98A2B3]">
                Joined
              </p>

            </div>

          </div>

        </div>

      </section>      {/* ================= End ================= */}

    </aside>
  );
};

export default ReportPanel;
"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, Play, Pause, RotateCcw, Timer, Sparkles } from "lucide-react";
import { AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export default function PreparationStepCard({ step, index }: { step: any; index: number }) {
  const stepTitle = step.title || `Step ${index + 1}`;
  const stepInstruction =
    step.instruction || step.description || (typeof step === "string" ? step : "");

  // 🟢 Extract duration (Duration in mins set during creation)
  const durationInMins = Number(step.duration || step.time || step.cook_time || 5);
  const initialSeconds = durationInMins * 60;

  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // ⏱️ Single Memory-Safe Timer Effect
  useEffect(() => {
    if (isActive && secondsLeft > 0) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      setIsActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, secondsLeft]);

  const toggleTimer = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsActive((prev) => !prev);
  };

  const resetTimer = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsActive(false);
    setSecondsLeft(initialSeconds);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="group rounded-2xl border border-stone-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 transition-all">
      <AccordionTrigger className="hover:no-underline py-1">
        <div className="flex items-center justify-between w-full pr-2">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 font-extrabold text-sm">
              {index + 1}
            </div>
            <div className="text-left space-y-0.5">
              <h3 className="font-bold text-stone-900 dark:text-zinc-100 text-base">
                {stepTitle}
              </h3>
              <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
                <Timer size={12} className="text-amber-500" /> Est. Time: {durationInMins} mins
              </div>
            </div>
          </div>
        </div>
      </AccordionTrigger>

      <AccordionContent className="pt-4 pb-1 border-t border-stone-100 dark:border-zinc-800/80 mt-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <p className="flex-1 text-sm text-stone-600 dark:text-zinc-300 font-medium">
            {stepInstruction || "Follow the step instruction carefully."}
          </p>

          <div className="flex items-center gap-2.5 bg-stone-50 dark:bg-zinc-950 border p-2 rounded-2xl">
            <div className="flex items-center gap-1.5 font-mono font-bold text-sm text-amber-600 bg-white dark:bg-zinc-900 px-3 py-1.5 rounded-xl border">
              <Sparkles size={13} className="animate-pulse text-amber-500" />
              <span>{formatTime(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={toggleTimer}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold text-white transition ${
                isActive ? "bg-amber-600" : "bg-emerald-600"
              }`}
            >
              {isActive ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
            </button>

            <button
              type="button"
              onClick={resetTimer}
              className="p-1.5 rounded-xl bg-stone-200 dark:bg-zinc-800 text-stone-500 hover:text-stone-900"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>
      </AccordionContent>
    </div>
  );
}
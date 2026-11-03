
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";

const PROGRESS_KEY = "vcr-foundation-course01-module01-progress";

const lessons = [
  {
    number: "01",
    title: "Introduction to Computer Architecture",
    description:
      "Discover what a computer system is, how its major components work together and the basic architecture behind modern computing.",
    topics: [
      "What is a computer system?",
      "Basic computer architecture",
      "Hardware and software",
      "Input, processing, output and storage",
    ],
    outcome: "Identify the major components of a computer system.",
  },
  {
    number: "02",
    title: "CPU and Processing",
    description:
      "Understand the Central Processing Unit, how instructions are executed and how the processor coordinates computer operations.",
    topics: [
      "Introduction to the CPU",
      "Control unit and arithmetic logic unit",
      "CPU cores and clock speed",
      "Instruction processing",
    ],
    outcome: "Explain how the CPU processes instructions.",
  },
  {
    number: "03",
    title: "RAM and Memory",
    description:
      "Explore computer memory, how data is temporarily stored and how memory supports running applications and operating systems.",
    topics: [
      "Introduction to computer memory",
      "Random Access Memory (RAM)",
      "Memory capacity and performance",
      "RAM versus storage",
    ],
    outcome: "Explain the role of RAM in computer performance.",
  },
  {
    number: "04",
    title: "Storage Devices",
    description:
      "Learn how computers store information permanently and understand the different storage technologies used in modern systems.",
    topics: [
      "Hard Disk Drives (HDD)",
      "Solid State Drives (SSD)",
      "Storage capacity and performance",
      "Files, folders and data storage",
    ],
    outcome: "Differentiate between common storage technologies.",
  },
  {
    number: "05",
    title: "Operating Systems",
    description:
      "Understand the purpose of operating systems and how they manage computer hardware, software and system resources.",
    topics: [
      "What is an operating system?",
      "Operating system responsibilities",
      "Resource management",
      "Windows and Linux introduction",
    ],
    outcome: "Describe how an operating system manages a computer.",
  },
  {
    number: "06",
    title: "Applications and System Processes",
    description:
      "Explore applications, background processes and how software interacts with operating systems and computer resources.",
    topics: [
      "Applications and system software",
      "Introduction to processes",
      "Background services",
      "Application and system interactions",
    ],
    outcome: "Distinguish applications, processes and system services.",
  },
];

const moduleObjectives = [
  "Explain the basic architecture of a computer.",
  "Identify the main hardware components.",
  "Describe how the CPU processes instructions.",
  "Understand the purpose of RAM and storage devices.",
  "Explain the responsibilities of an operating system.",
  "Distinguish applications, processes and system services.",
];

type LessonProgress = {
  completed: boolean;
  score: number;
};

type ProgressData = Record<string, LessonProgress>;

export default function ComputerArchitectureModulePage() {
  const [progress, setProgress] = useState<ProgressData>({});
  const [progressLoaded, setProgressLoaded] = useState(false);

  useEffect(() => {
    const loadProgress = () => {
      try {
        const saved = localStorage.getItem(PROGRESS_KEY);

        if (saved) {
          const parsed = JSON.parse(saved) as ProgressData;
          setProgress(parsed);
        } else {
          setProgress({});
        }
      } catch {
        setProgress({});
      }

      setProgressLoaded(true);
    };

    loadProgress();

    window.addEventListener("storage", loadProgress);

    return () => {
      window.removeEventListener("storage", loadProgress);
    };
  }, []);

  const completedCount = lessons.filter(
    (lesson) => progress[lesson.number]?.completed === true
  ).length;

  const progressPercentage = Math.round(
    (completedCount / lessons.length) * 100
  );

  const moduleCompleted = completedCount === lessons.length;

  return (
    <AppShell>
      <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-9">

          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm">
            <Link href="/" className="transition hover:text-cyan-400">
              Overview
            </Link>
            <span>/</span>
            <Link
              href="/academy"
              className="transition hover:text-cyan-400"
            >
              Professional Academy
            </Link>
            <span>/</span>
            <Link
              href="/academy/foundations"
              className="transition hover:text-cyan-400"
            >
              Foundations
            </Link>
            <span>/</span>
            <Link
              href="/academy/foundations/computer-systems"
              className="transition hover:text-cyan-400"
            >
              Computer Systems
            </Link>
            <span>/</span>
            <span className="text-slate-300">Module 01</span>
          </nav>

          {/* Module Hero */}
          <section className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#102b40] via-[#111f33] to-[#101827] p-7 sm:p-10">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-cyan-300 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Course 01 · Module 01
              </div>

              <h1 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Computer
                <span className="block text-cyan-400">
                  Architecture
                </span>
              </h1>

              <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                Every computer system is built from components
                that work together to process information and
                execute instructions. This module introduces
                the fundamental architecture of computers,
                from processors and memory to storage devices
                and operating systems.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#module-lessons"
                  className="inline-flex items-center justify-center rounded-xl bg-cyan-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
                >
                  Explore Lessons →
                </a>

                <Link
                  href="/academy/foundations/computer-systems"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  Back to Course
                </Link>
              </div>
            </div>
          </section>

          {/* Module Statistics */}
          <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { value: "06", label: "Learning lessons" },
              { value: "01", label: "Module number" },
              { value: "Foundational", label: "Difficulty level" },
              { value: "Practical", label: "Learning approach" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-5"
              >
                <p className="text-xl font-bold text-white sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </section>

          {/* Module Progress */}
          <section className="rounded-2xl border border-cyan-500/20 bg-[#111e30] p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Your Learning Progress
                </p>

                <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  {moduleCompleted
                    ? "Module Completed!"
                    : "Your Module Journey"}
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {moduleCompleted
                    ? "Congratulations! You have successfully completed all six lessons in Computer Architecture."
                    : "Complete each lesson assessment and achieve at least 4 out of 5 to mark that lesson as completed."}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <div className="text-right">
                  <p className="text-3xl font-bold text-white">
                    {progressLoaded ? `${progressPercentage}%` : "—"}
                  </p>
                  <p className="text-xs text-slate-400">Module progress</p>
                </div>

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                  {moduleCompleted ? (
                    <span className="text-3xl text-emerald-400">✓</span>
                  ) : (
                    <span className="text-2xl font-bold text-cyan-300">
                      {progressLoaded ? completedCount : "—"}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-7 h-3 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-700"
                style={{
                  width: `${progressLoaded ? progressPercentage : 0}%`,
                }}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                {progressLoaded
                  ? `${completedCount} of 6 lessons completed`
                  : "Loading your progress..."}
              </p>

              <p className="text-xs font-semibold text-cyan-300">
                {progressLoaded
                  ? `${6 - completedCount} lessons remaining`
                  : "Please wait"}
              </p>
            </div>

            {moduleCompleted && (
              <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-5">
                <p className="font-bold text-emerald-400">
                  <span className="mr-2">✓</span>
                  Module 01 successfully completed
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  You have completed all six lesson assessments with
                  the required passing scores. You are ready to progress
                  to the next stage of Computer Systems and Operating Systems.
                </p>
              </div>
            )}
          </section>

          {/* Module Introduction and Objectives */}
          <section className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Module Introduction
              </p>

              <h2 className="mt-3 text-xl font-bold text-white">
                Understand what happens inside a computer.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Computers perform millions of operations through
                coordinated hardware and software components.
                Understanding these components is essential for
                anyone entering the technology and cybersecurity
                professions.
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                You will explore the processor, memory, storage
                devices and operating systems, gradually building
                the knowledge needed to understand how computer
                environments function.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-[#111e30] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-xl text-emerald-400">
                ✓
              </div>

              <h2 className="mt-4 text-lg font-bold text-white">
                Learning Objectives
              </h2>

              <p className="mt-2 text-xs leading-6 text-slate-400">
                By the end of this module, you should be able to:
              </p>

              <ul className="mt-4 space-y-3">
                {moduleObjectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-2 text-xs leading-5 text-slate-300"
                  >
                    <span className="mt-1 text-emerald-400">✓</span>
                    {objective}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Lessons */}
          <section id="module-lessons" className="scroll-mt-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Module Curriculum
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  Module Lessons
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                  Complete the six lessons in sequence to
                  develop a strong understanding of computer
                  architecture.
                </p>
              </div>

              <span className="rounded-full border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-semibold text-slate-300">
                6 Lessons
              </span>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              {lessons.map((lesson) => {
                const lessonProgress = progress[lesson.number];
                const isCompleted = lessonProgress?.completed === true;

                return (
                  <Link
                    key={lesson.number}
                    href={`/academy/foundations/computer-systems/modules/01/lessons/${lesson.number}`}
                    aria-label={`Open Lesson ${lesson.number}: ${lesson.title}`}
                    className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080f1d]"
                  >
                    <article
                      className={`h-full rounded-2xl border p-6 transition duration-300 group-hover:-translate-y-1 ${
                        isCompleted
                          ? "border-emerald-500/30 bg-[#111e30] group-hover:border-emerald-400/50"
                          : "border-slate-700/70 bg-[#111e30] group-hover:border-cyan-500/30"
                      } group-hover:bg-[#15243a]`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${
                            isCompleted
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-cyan-500/10 text-cyan-400"
                          }`}
                        >
                          {isCompleted ? "✓" : lesson.number}
                        </div>

                        <span
                          className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${
                            isCompleted
                              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                              : "border-cyan-500/20 bg-cyan-500/10 text-cyan-300"
                          }`}
                        >
                          {isCompleted ? "Completed" : "Available"}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-white transition group-hover:text-cyan-300 sm:text-xl">
                        {lesson.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {lesson.description}
                      </p>

                      <div className="mt-5">
                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                          Topics covered
                        </p>

                        <ul className="grid gap-3 sm:grid-cols-2">
                          {lesson.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2 text-xs leading-5 text-slate-300"
                            >
                              <span
                                className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                                  isCompleted
                                    ? "bg-emerald-400"
                                    : "bg-cyan-400"
                                }`}
                              />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-slate-700/70 pt-5">
                        <p className="text-xs font-semibold text-slate-300">
                          Expected learning outcome
                        </p>

                        <p className="mt-2 text-xs leading-5 text-slate-500">
                          {lesson.outcome}
                        </p>

                        {isCompleted && (
                          <p className="mt-3 text-xs font-semibold text-emerald-400">
                            Assessment score: {lessonProgress.score}/5
                          </p>
                        )}

                        <div className="mt-5 flex items-center justify-between">
                          <span
                            className={`text-xs font-semibold ${
                              isCompleted
                                ? "text-emerald-400"
                                : "text-cyan-400"
                            }`}
                          >
                            {isCompleted ? "Review Lesson" : "Start Lesson"}
                          </span>

                          <span className="text-cyan-400 transition group-hover:translate-x-1">
                            →
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Practical Learning */}
          <section className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              Practical Learning
            </p>

            <h2 className="mt-3 text-xl font-bold text-white">
              Connect theory with real computer systems.
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
              Throughout this module, you will explore computer
              components, identify hardware resources, examine
              operating system environments and understand
              how applications interact with computer systems.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "Computer hardware",
                "CPU and memory",
                "Storage devices",
                "Operating systems",
                "System processes",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-blue-500/15 bg-slate-950/30 px-3 py-2 text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {/* Module Navigation */}
          <section className="flex flex-col gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/academy/foundations/computer-systems"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-500 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
            >
              <span>←</span>
              Previous: Course Overview
            </Link>

            {moduleCompleted ? (
              <Link
  href="/academy/foundations/computer-systems/modules/02"
  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
>
  ✓ Module 01 Completed · Module 02 Next
  <span>→</span>
</Link>
            ) : (
              
                <Link
  href="/academy/foundations/computer-systems/modules/02"
  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
>
  Next: Windows Operating Systems
  <span>→</span>
</Link>
            )}
          </section>

          <div className="border-t border-slate-800 pt-6 text-center">
            <p className="text-xs text-slate-500">
              VERIFY CYBER RANGE · Learn. Investigate. Simulate. Master.
            </p>
          </div>

        </div>
      </main>
    </AppShell>
  );
}

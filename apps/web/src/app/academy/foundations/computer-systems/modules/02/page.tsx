
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AppShell from "@/components/layout/AppShell";

const PROGRESS_KEY = "vcr-foundation-course01-module02-progress";

type LessonProgress = {
  completed: boolean;
  score: number;
};

type ModuleProgress = Record<string, LessonProgress>;

const lessons = [
  {
    number: "01",
    title: "Windows Architecture",
    description:
      "Understand the structure of Windows, its core components, system architecture and how the operating system manages hardware and software.",
    topics: [
      "Introduction to Windows architecture",
      "Windows system components",
      "Kernel and user mode",
      "Windows system directories",
    ],
    outcome:
      "Explain the major components of Windows and how they work together.",
  },
  {
    number: "02",
    title: "Windows User Accounts",
    description:
      "Explore Windows user accounts, account types and how user identities are managed within a computer system.",
    topics: [
      "Local user accounts",
      "Microsoft accounts",
      "Standard user accounts",
      "Account management",
    ],
    outcome:
      "Identify Windows account types and understand their purposes.",
  },
  {
    number: "03",
    title: "Administrative Privileges",
    description:
      "Understand administrator accounts, elevated permissions and the security implications of administrative access.",
    topics: [
      "Administrator accounts",
      "Standard versus elevated privileges",
      "User Account Control (UAC)",
      "Principle of least privilege",
    ],
    outcome:
      "Explain administrative privileges and recognise risks associated with excessive access.",
  },
  {
    number: "04",
    title: "Windows Services",
    description:
      "Learn how Windows services operate, why they are important and how to inspect service activity.",
    topics: [
      "What are Windows services?",
      "Service startup types",
      "Running and stopped services",
      "Inspecting services",
    ],
    outcome:
      "Identify Windows services and understand their role in system operation.",
  },
  {
    number: "05",
    title: "Windows Processes",
    description:
      "Understand how applications and background processes execute and how to examine running system activity.",
    topics: [
      "Understanding processes",
      "Parent and child processes",
      "Process identifiers (PIDs)",
      "Task Manager and process inspection",
    ],
    outcome:
      "Examine running processes and recognise activity that may require further investigation.",
  },
  {
    number: "06",
    title: "Filesystems and Permissions",
    description:
      "Explore Windows filesystems, file organisation, access permissions and the importance of controlling access to data.",
    topics: [
      "Windows filesystem structure",
      "NTFS fundamentals",
      "File and folder permissions",
      "Access control and inheritance",
    ],
    outcome:
      "Understand how Windows organises files and controls access to them.",
  },
  {
    number: "07",
    title: "Windows Event Viewer",
    description:
      "Learn how Windows records system activity and how Event Viewer can be used to examine important events.",
    topics: [
      "Introduction to Event Viewer",
      "Application logs",
      "System logs",
      "Security logs",
    ],
    outcome:
      "Navigate Event Viewer and locate records relevant to system investigation.",
  },
  {
    number: "08",
    title: "Windows Security Fundamentals",
    description:
      "Understand essential Windows security features, protection mechanisms and basic security configuration.",
    topics: [
      "Windows Defender and firewall",
      "Windows security settings",
      "Account and access protection",
      "Recognising suspicious system activity",
    ],
    outcome:
      "Identify important Windows security features and understand their protective functions.",
  },
];

const practicalExercises = [
  "Inspect running processes.",
  "Examine user accounts.",
  "Review Windows security settings.",
  "Open and investigate Windows Event Viewer.",
  "Identify unusual system activity.",
];

export default function WindowsOperatingSystemsPage() {
  const [progress, setProgress] = useState<ModuleProgress>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) {
        setProgress(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Unable to load Module 02 progress:", error);
    }
  }, []);

  const completedLessons = lessons.filter(
    (lesson) => progress[lesson.number]?.completed
  ).length;

  const progressPercentage = Math.round(
    (completedLessons / lessons.length) * 100
  );

  const moduleCompleted = completedLessons === lessons.length;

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
              Foundation Academy
            </Link>
            <span>/</span>
            <Link
              href="/academy/foundations/computer-systems"
              className="transition hover:text-cyan-400"
            >
              Computer Systems
            </Link>
            <span>/</span>
            <span className="text-cyan-400">
              Module 02
            </span>
          </nav>

          {/* Header */}
          <section className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] via-[#101d31] to-[#0b1526] p-7 sm:p-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />

            <div className="relative max-w-4xl space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                  FOUNDATION COURSE 01
                </span>
                <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                  MODULE 02
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Computer Systems and Operating Systems
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Windows Operating Systems
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Develop a practical understanding of Windows architecture,
                user accounts, administrative privileges, services, processes,
                filesystems and essential security features.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-bold text-white">08</p>
                  <p className="text-xs text-slate-400">Learning lessons</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-bold text-white">02</p>
                  <p className="text-xs text-slate-400">Module number</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-bold text-white">05</p>
                  <p className="text-xs text-slate-400">Practical exercises</p>
                </div>
              </div>
            </div>
          </section>

          {/* Learning progress */}
          <section className="rounded-2xl border border-cyan-500/20 bg-[#111f32] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-wider text-cyan-400">
                  Your Learning Progress
                </p>

                <h2 className="text-2xl font-bold text-white">
                  {moduleCompleted
                    ? "Module Completed!"
                    : "Your Module Progress"}
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Complete all eight lesson assessments to finish this module.
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-4xl font-bold text-white">
                  {progressPercentage}%
                </p>
                <p className="text-sm text-slate-400">Module progress</p>
              </div>
            </div>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
              <span className="text-slate-400">
                {completedLessons} of {lessons.length} lessons completed
              </span>

              <span className="font-semibold text-cyan-400">
                {lessons.length - completedLessons} lessons remaining
              </span>
            </div>

            {moduleCompleted && (
              <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-5">
                <p className="font-bold text-emerald-400">
                  ✓ Module 02 successfully completed
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  You have completed all eight Windows Operating Systems
                  lesson assessments with the required passing scores.
                </p>
              </div>
            )}
          </section>

          {/* Introduction and objectives */}
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-400">
                Module Introduction
              </p>

              <h2 className="text-2xl font-bold text-white">
                Understanding the Windows environment.
              </h2>

              <p className="mt-4 text-sm leading-8 text-slate-400">
                Windows is widely used in personal computing and organizational
                environments. Understanding how it manages users, processes,
                services, files and security is essential for examining
                computer activity and identifying potential security concerns.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-400">
                Throughout this module, you will explore the Windows
                environment and learn how to inspect important system
                information using built-in Windows utilities.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-cyan-400">
                Learning Objectives
              </p>

              <h2 className="text-2xl font-bold text-white">
                What you will learn.
              </h2>

              <ul className="mt-5 space-y-4">
                {[
                  "Explain the architecture and major components of Windows.",
                  "Understand Windows user accounts and administrative privileges.",
                  "Examine Windows services and running processes.",
                  "Understand filesystems and access permissions.",
                  "Navigate Event Viewer and review system records.",
                  "Recognise important Windows security features and suspicious activity.",
                ].map((objective, index) => (
                  <li key={index} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-xs font-bold text-cyan-400">
                      ✓
                    </span>
                    {objective}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Lessons */}
          <section className="space-y-6">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-cyan-400">
                Module Curriculum
              </p>

              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Your eight learning lessons
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Work through each lesson, study the explanations and complete
                the assessment to record your progress.
              </p>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              {lessons.map((lesson) => {
                const lessonProgress = progress[lesson.number];
                const completed = lessonProgress?.completed === true;

                return (
                  <Link
                    key={lesson.number}
                    href={`/academy/foundations/computer-systems/modules/02/lessons/${lesson.number}`}
                    className="group block rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 transition duration-200 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-[#14253b] sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-lg font-bold text-cyan-400">
                          {lesson.number}
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Lesson {lesson.number}
                          </p>
                          <h3 className="mt-1 text-lg font-bold text-white transition group-hover:text-cyan-400">
                            {lesson.title}
                          </h3>
                        </div>
                      </div>

                      {completed ? (
                        <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400">
                          ✓ Completed
                        </span>
                      ) : (
                        <span className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-400">
                          Start Lesson
                        </span>
                      )}
                    </div>

                    <p className="mt-5 text-sm leading-7 text-slate-400">
                      {lesson.description}
                    </p>

                    <div className="mt-5">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Topics covered
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {lesson.topics.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-lg border border-slate-700/70 bg-[#0b1526] px-3 py-2 text-xs text-slate-300"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-700/70 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Expected outcome
                      </p>

                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {lesson.outcome}
                      </p>
                    </div>

                    {completed && (
                      <p className="mt-4 text-sm font-semibold text-emerald-400">
                        Best assessment score: {lessonProgress.score}/5
                      </p>
                    )}

                    <div className="mt-5 flex items-center justify-between text-sm font-semibold text-cyan-400">
                      <span>
                        {completed ? "Review Lesson" : "Begin Learning"}
                      </span>
                      <span className="text-lg transition group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Practical learning */}
          <section className="rounded-2xl border border-blue-500/20 bg-[#0c192c] p-6 sm:p-8">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-400">
              Practical Learning
            </p>

            <h2 className="text-2xl font-bold text-white">
              Connect theory with real Windows systems.
            </h2>

            <p className="mt-4 max-w-4xl text-sm leading-8 text-slate-400">
              The module includes guided practical exercises that introduce
              you to Windows administration and system investigation.
              These activities will help you understand how to examine
              important information on a Windows computer.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {practicalExercises.map((exercise, index) => (
                <div
                  key={exercise}
                  className="flex items-center gap-3 rounded-xl border border-slate-700/70 bg-[#111f32] p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-sm font-bold text-blue-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-sm text-slate-300">
                    {exercise}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Module navigation */}
          <section className="flex flex-col justify-between gap-4 border-y border-slate-800 py-7 sm:flex-row sm:items-center">
            <Link
              href="/academy/foundations/computer-systems/modules/01"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Computer Architecture
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/03"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Linux Fundamentals
              <span>→</span>
            </Link>
          </section>

          <footer className="pb-4 text-center text-sm text-slate-500">
            VERIFY CYBER RANGE · Learn. Investigate. Simulate. Master.
          </footer>
        </div>
      </main>
    </AppShell>
  );
}

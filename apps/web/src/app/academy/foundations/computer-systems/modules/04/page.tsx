
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";

const PROGRESS_KEY = "vcr-foundation-course01-module04-progress";

type LessonProgress = {
  completed: boolean;
  score: number;
};

type ProgressData = Record<string, LessonProgress>;

const lessons = [
  {
    number: "01",
    title: "Managing Users",
    description:
      "Understand how user accounts are created, managed and maintained in Windows and Linux environments.",
    topics: [
      "User account administration",
      "Creating and managing accounts",
      "Groups and account membership",
      "Account status and lifecycle",
    ],
    outcome:
      "Explain how user accounts are managed and identify important account administration activities.",
  },
  {
    number: "02",
    title: "Managing Permissions",
    description:
      "Learn how administrators control access to files, folders, applications and system resources.",
    topics: [
      "Access permissions and ownership",
      "User and group permissions",
      "Permission modification",
      "Least privilege and access control",
    ],
    outcome:
      "Understand how permissions are assigned and identify inappropriate access configurations.",
  },
  {
    number: "03",
    title: "Managing Services",
    description:
      "Explore how system services operate, how administrators manage them and why service monitoring matters.",
    topics: [
      "Service management fundamentals",
      "Starting and stopping services",
      "Service configuration",
      "Identifying unusual services",
    ],
    outcome:
      "Inspect system services and recognise service activity that may require investigation.",
  },
  {
    number: "04",
    title: "Managing Processes",
    description:
      "Learn how to examine running processes, understand process activity and manage system execution.",
    topics: [
      "Process management concepts",
      "Process identification",
      "Process monitoring and termination",
      "Parent and child processes",
    ],
    outcome:
      "Examine running processes and recognise unusual or unexpected process behaviour.",
  },
  {
    number: "05",
    title: "Monitoring System Resources",
    description:
      "Understand how to monitor processor, memory, storage and other system resources.",
    topics: [
      "CPU utilisation",
      "Memory usage",
      "Disk and storage monitoring",
      "System performance indicators",
    ],
    outcome:
      "Monitor essential system resources and recognise unusual resource consumption.",
  },
  {
    number: "06",
    title: "System Troubleshooting",
    description:
      "Develop a structured approach to identifying, investigating and resolving common system problems.",
    topics: [
      "System troubleshooting methods",
      "Identifying system errors",
      "Examining logs and diagnostic information",
      "Verifying corrective actions",
    ],
    outcome:
      "Apply a structured troubleshooting process and interpret basic diagnostic information.",
  },
  {
    number: "07",
    title: "Understanding Administrative Activity",
    description:
      "Learn how administrative actions are recorded and how to recognise activity that may indicate misuse or compromise.",
    topics: [
      "Administrative activity and auditing",
      "Account and privilege changes",
      "Service and process modifications",
      "Recognising suspicious administrative behaviour",
    ],
    outcome:
      "Identify security-relevant administrative activity and understand why it may require investigation.",
  },
];

const objectives = [
  "Understand how user accounts are created and managed.",
  "Explain how permissions control access to system resources.",
  "Inspect and manage system services.",
  "Understand process management and system execution.",
  "Monitor CPU, memory and storage utilisation.",
  "Apply structured system troubleshooting methods.",
  "Recognise unusual or suspicious administrative activity.",
];

export default function SystemAdministrationModulePage() {
  const [progress, setProgress] = useState<ProgressData>({});
  const [progressLoaded, setProgressLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);

      if (saved) {
        setProgress(JSON.parse(saved) as ProgressData);
      }
    } catch (error) {
      console.error("Unable to load Module 04 progress:", error);
    } finally {
      setProgressLoaded(true);
    }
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
            <Link href="/academy" className="transition hover:text-cyan-400">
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
            <span className="text-cyan-400">Module 04</span>
          </nav>

          {/* Hero */}
          <section className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] via-[#101d31] to-[#0b1526] p-7 sm:p-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />

            <div className="relative space-y-6">
              <div className="flex flex-wrap gap-3">
                <span className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                  MODULE 04
                </span>
                <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                  FINAL COURSE MODULE
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Computer Systems and Operating Systems
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  System Administration Fundamentals
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Develop the practical knowledge required to manage,
                maintain and monitor computer systems. Learn how
                administrators manage accounts, permissions, services,
                processes and system resources while recognising
                security-relevant administrative activity.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-bold text-white">07</p>
                  <p className="text-xs text-slate-400">Lessons</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-bold text-white">05</p>
                  <p className="text-xs text-slate-400">Questions per assessment</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-bold text-white">04/05</p>
                  <p className="text-xs text-slate-400">Passing score</p>
                </div>
              </div>
            </div>
          </section>

          {/* Progress */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Learning Progress
                </p>

                <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  Your Module Journey
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {moduleCompleted
                    ? "Congratulations! You have completed all seven lessons in System Administration Fundamentals."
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
                  ? `${completedCount} of 7 lessons completed`
                  : "Loading your progress..."}
              </p>

              <p className="text-xs font-semibold text-cyan-300">
                {progressLoaded
                  ? `${7 - completedCount} lessons remaining`
                  : "Please wait"}
              </p>
            </div>

            {moduleCompleted && (
              <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-5">
                <p className="font-bold text-emerald-400">
                  <span className="mr-2">✓</span>
                  Module 04 successfully completed
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  You have completed all seven lesson assessments with
                  the required passing scores. You have reached the end
                  of Course 01: Computer Systems and Operating Systems.
                </p>
              </div>
            )}
          </section>

          {/* Introduction and Objectives */}
          <section className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Module Introduction
              </p>

              <h2 className="mt-3 text-xl font-bold text-white">
                Understanding how computer systems are administered.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Computer systems require continuous administration to
                remain reliable, secure and available. Administrators
                manage user accounts, control access to resources,
                maintain services, monitor processes and investigate
                system problems.
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                These responsibilities are also important in
                cybersecurity. Administrative changes, unexpected
                processes, unusual resource consumption and suspicious
                account activity can provide information that helps
                security professionals identify potential threats.
              </p>

              <div className="mt-6 rounded-xl border border-cyan-500/15 bg-cyan-500/5 p-5">
                <p className="text-sm font-bold text-cyan-300">
                  Professional Perspective
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  A cybersecurity professional should understand normal
                  system administration activity before attempting to
                  identify activity that may be unusual or unauthorized.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Learning Objectives
              </p>

              <h2 className="mt-3 text-xl font-bold text-white">
                What You Will Learn
              </h2>

              <ul className="mt-5 space-y-4">
                {objectives.map((objective, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10 text-xs font-bold text-cyan-400">
                      {index + 1}
                    </span>
                    <span className="text-sm leading-6 text-slate-300">
                      {objective}
                    </span>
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
                  Complete the seven lessons to develop the knowledge
                  required to manage and monitor computer systems.
                </p>
              </div>

              <span className="rounded-full border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-semibold text-slate-300">
                7 Lessons
              </span>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              {lessons.map((lesson) => {
                const lessonProgress = progress[lesson.number];
                const isCompleted = lessonProgress?.completed === true;

                return (
                  <Link
                    key={lesson.number}
                    href={`/academy/foundations/computer-systems/modules/04/lessons/${lesson.number}`}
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
                              ? "border border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                              : "border border-cyan-500/20 bg-cyan-500/10 text-cyan-400"
                          }`}
                        >
                          {lesson.number}
                        </div>

                        {isCompleted ? (
                          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                            ✓ Completed
                          </span>
                        ) : (
                          <span className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 text-xs font-semibold text-slate-400">
                            Not completed
                          </span>
                        )}
                      </div>

                      <h3 className="mt-5 text-xl font-bold text-white transition group-hover:text-cyan-300">
                        {lesson.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {lesson.description}
                      </p>

                      <div className="mt-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                          Topics Covered
                        </p>

                        <ul className="mt-3 space-y-2">
                          {lesson.topics.map((topic, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-2 text-sm text-slate-300"
                            >
                              <span className="mt-1 text-cyan-500">•</span>
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 rounded-xl border border-slate-700/60 bg-[#0c1728] p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Learning Outcome
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-300">
                          {lesson.outcome}
                        </p>
                      </div>

                      {isCompleted && (
                        <div className="mt-4 flex items-center justify-between border-t border-slate-700/60 pt-4">
                          <span className="text-xs text-slate-400">
                            Best assessment score
                          </span>
                          <span className="text-sm font-bold text-emerald-400">
                            {lessonProgress.score}/5
                          </span>
                        </div>
                      )}

                      <div className="mt-5 flex items-center justify-between border-t border-slate-700/60 pt-4">
                        <span className="text-sm font-semibold text-cyan-400">
                          {isCompleted ? "Review Lesson" : "Start Lesson"}
                        </span>
                        <span className="text-lg text-cyan-400 transition group-hover:translate-x-1">
                          →
                        </span>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Practical Learning */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Professional Application
            </p>

            <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              Connecting Administration to Cybersecurity
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
              System administration knowledge helps security professionals
              understand how organizational systems operate and how
              administrative activity can be examined during an investigation.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Account Monitoring",
                  description:
                    "Understand account creation, privilege changes and unusual account activity.",
                },
                {
                  title: "Access Control",
                  description:
                    "Recognise inappropriate permissions and access configurations.",
                },
                {
                  title: "Service Monitoring",
                  description:
                    "Understand expected services and recognise unexpected changes.",
                },
                {
                  title: "Process Investigation",
                  description:
                    "Examine running processes and identify activity requiring further review.",
                },
                {
                  title: "Resource Monitoring",
                  description:
                    "Recognise unusual CPU, memory and storage consumption.",
                },
                {
                  title: "Administrative Auditing",
                  description:
                    "Understand why administrative actions should be recorded and reviewed.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-700/60 bg-[#0c1728] p-5"
                >
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Module Navigation */}
          <section className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-7">
            <Link
              href="/academy/foundations/computer-systems/modules/03"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#111e30] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-cyan-500/30 hover:text-cyan-300"
            >
              ← Previous Module
            </Link>

            <Link
              href="/academy/foundations/computer-systems"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/15"
            >
              Return to Course Overview →
            </Link>
          </section>

          <footer className="border-t border-slate-800 pt-6 text-center">
            <p className="text-xs text-slate-500">
              VERIFY CYBER RANGE · Foundation Academy · Computer Systems and Operating Systems
            </p>
          </footer>
        </div>
      </main>
    </AppShell>
  );
}

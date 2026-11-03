
"use client";

import Link from "next/link";
import { useState } from "react";
import AppShell from "@/components/layout/AppShell";

const PROGRESS_KEY = "vcr-foundation-course01-module04-progress";

type LessonProgress = {
  completed: boolean;
  score: number;
};

type ModuleProgress = Record<string, LessonProgress>;

const sections = [
  {
    number: "01",
    title: "Understanding System Processes",
    paragraphs: [
      "A process is a program that is currently executing within an operating system. When an application or command is started, the operating system creates a process and allocates resources required for its execution.",
      "Each process has an identity and information associated with its execution. This may include a process identifier, resource usage, execution state, owner and relationships with other processes.",
      "Operating systems manage processes so that multiple applications and system tasks can operate while sharing available resources such as CPU time and memory.",
    ],
    points: [
      "A process is an instance of a running program.",
      "Each process is assigned a process identifier (PID).",
      "Processes consume resources such as CPU time and memory.",
      "Processes may start other processes.",
      "The operating system schedules processes for execution.",
      "Process activity can provide useful information during security investigations.",
    ],
  },
  {
    number: "02",
    title: "Windows Process Management",
    paragraphs: [
      "Windows provides several tools for viewing and managing running processes. Task Manager is a graphical utility that displays applications, background processes, resource usage and other system activity.",
      "Administrators can use Task Manager to identify processes consuming significant CPU, memory, disk or network resources. The Details tab provides additional information, including process identifiers.",
      "PowerShell also provides commands for process management. Get-Process lists processes, while Stop-Process can terminate a process when the administrator has the necessary permissions and a legitimate reason.",
    ],
    points: [
      "Task Manager displays running applications and processes.",
      "The Details tab provides process identifiers and additional information.",
      "Get-Process lists running processes in PowerShell.",
      "Get-Process -Id 1234 retrieves information about a process with the specified PID.",
      "Stop-Process -Id 1234 terminates a process when authorized.",
      "Process termination may interrupt applications or system operations.",
    ],
  },
  {
    number: "03",
    title: "Linux Process Management",
    paragraphs: [
      "Linux provides command-line utilities for examining and managing running processes. Administrators commonly use ps to display process information and top to monitor resource consumption in real time.",
      "The ps command can display process identifiers, owners, CPU usage and other details. For example, ps aux provides a broad listing of processes running on the system.",
      "Linux administrators can use kill to send signals to processes. The command does not always terminate a process immediately; its behaviour depends on the signal sent and how the process responds.",
    ],
    points: [
      "ps displays information about running processes.",
      "ps aux provides a detailed process listing.",
      "top provides a live view of process and resource activity.",
      "kill PID sends the default termination signal to a process.",
      "kill -TERM PID requests that a process terminate.",
      "kill -KILL PID sends a forceful termination signal.",
      "Use process management commands only on systems and processes you are authorized to administer.",
    ],
  },
  {
    number: "04",
    title: "Process States and Priorities",
    paragraphs: [
      "Processes move through different execution states during their lifecycle. A process may be running, waiting for a resource, sleeping or terminated. These states help operating systems manage execution and allocate resources.",
      "Linux process listings can display state information that helps administrators understand whether a process is actively executing or waiting. A process that appears in a waiting state is not automatically malfunctioning.",
      "Operating systems also manage process priorities. Priority settings influence how processes compete for CPU resources. Administrators should understand these settings before changing them because inappropriate adjustments may affect system performance.",
    ],
    points: [
      "Running processes are executing or ready to execute.",
      "Sleeping processes are waiting for an event or resource.",
      "Stopped processes are temporarily suspended.",
      "Zombie processes have completed execution but still have an entry awaiting collection by their parent process.",
      "Process priority influences scheduling decisions.",
      "Linux provides tools such as nice and renice for priority management.",
    ],
  },
  {
    number: "05",
    title: "Monitoring and Troubleshooting Processes",
    paragraphs: [
      "Process monitoring helps administrators understand how system resources are being used. High CPU or memory consumption may be caused by legitimate workloads, application faults or unexpected activity.",
      "Windows Task Manager and PowerShell provide information about process activity. Linux tools such as ps and top help administrators examine process ownership, resource consumption and execution behaviour.",
      "When investigating a performance problem, administrators should identify the affected process, examine its resource usage and review relevant application or system records. Terminating a process without understanding its purpose can cause data loss or service disruption.",
    ],
    points: [
      "Monitor CPU and memory consumption.",
      "Identify processes using unusually high resources.",
      "Examine process ownership and execution details.",
      "Check whether the process belongs to an expected application or service.",
      "Review relevant system and application logs.",
      "Document troubleshooting actions and their results.",
    ],
  },
  {
    number: "06",
    title: "Process Security and Investigation",
    paragraphs: [
      "Processes are important sources of security information. Malicious software may execute as a process, imitate a legitimate application or use unexpected execution paths to avoid detection.",
      "Security analysts may examine process names, identifiers, owners, parent-child relationships, command-line arguments and resource behaviour. These details can help establish whether a process is expected or requires further investigation.",
      "An unfamiliar process is not automatically malicious. Analysts should compare process information with approved software, system records and other evidence before reaching a conclusion.",
    ],
    points: [
      "Investigate unexpected or suspicious process execution.",
      "Examine process ownership and execution paths.",
      "Review parent and child process relationships.",
      "Look for unusual command-line arguments.",
      "Correlate process activity with relevant system and security logs.",
      "Preserve relevant evidence before making changes.",
      "Do not terminate processes solely because their names are unfamiliar.",
    ],
  },
];

const questions = [
  {
    question: "What is a process in an operating system?",
    options: [
      "A physical component installed inside a computer",
      "A program that is currently executing",
      "A permanent storage device",
      "A type of network cable",
    ],
    answer: 1,
    explanation:
      "A process is an instance of a program that is currently executing. The operating system manages its execution and allocated resources.",
  },
  {
    question: "Which Windows utility provides a graphical view of running processes and resource usage?",
    options: [
      "Disk Cleanup",
      "File Explorer",
      "Task Manager",
      "Control Panel",
    ],
    answer: 2,
    explanation:
      "Task Manager displays running applications, background processes and resource usage such as CPU, memory, disk and network activity.",
  },
  {
    question: "Which Linux command provides a live view of running processes and resource consumption?",
    options: ["top", "mkdir", "pwd", "chown"],
    answer: 0,
    explanation:
      "The top command provides a live view of running processes and system resource usage.",
  },
  {
    question: "What does a process identifier (PID) represent?",
    options: [
      "The amount of memory installed in a computer",
      "The network address of a computer",
      "The version of an operating system",
      "A unique numerical identifier assigned to a process",
    ],
    answer: 3,
    explanation:
      "A process identifier is a numerical identifier assigned by the operating system to distinguish one process from another.",
  },
  {
    question: "A SOC analyst discovers an unfamiliar process consuming significant CPU resources. What should the analyst do first?",
    options: [
      "Immediately terminate every unfamiliar process",
      "Examine its ownership, execution details and supporting evidence",
      "Disable the operating system",
      "Give the process administrator privileges",
    ],
    answer: 1,
    explanation:
      "The analyst should investigate the process using its ownership, execution path, command-line details and relevant records. Unfamiliarity or high resource usage alone does not prove malicious activity.",
  },
];

export default function ManagingProcessesPage() {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const allAnswered = questions.every(
    (_, index) => selectedAnswers[index] !== undefined
  );

  const handleSubmit = () => {
    if (!allAnswered) return;

    const finalScore = questions.reduce(
      (total, question, index) =>
        total + (selectedAnswers[index] === question.answer ? 1 : 0),
      0
    );

    setScore(finalScore);
    setSubmitted(true);

    if (finalScore >= 4) {
      try {
        const saved = localStorage.getItem(PROGRESS_KEY);
        const progress: ModuleProgress = saved ? JSON.parse(saved) : {};

        const previousScore = progress["04"]?.score ?? 0;

        progress["04"] = {
          completed: true,
          score: Math.max(previousScore, finalScore),
        };

        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Unable to save Module 04 lesson progress:", error);
      }
    }
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  return (
    <AppShell>
      <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl space-y-9">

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
            <Link
              href="/academy/foundations/computer-systems/modules/04"
              className="transition hover:text-cyan-400"
            >
              Module 04
            </Link>
            <span>/</span>
            <span className="text-cyan-400">Lesson 04</span>
          </nav>

          {/* Hero */}
          <section className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] via-[#101d31] to-[#0b1526] p-7 sm:p-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />

            <div className="relative space-y-5">
              <div className="flex flex-wrap gap-3">
                <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                  MODULE 04
                </span>
                <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                  LESSON 04
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  System Administration Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Managing Processes
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand how Windows and Linux manage running programs,
                allocate system resources and monitor process activity.
                Learn how process administration supports system
                performance and cybersecurity investigations.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-bold text-white">06</p>
                  <p className="text-xs text-slate-400">Learning sections</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-bold text-white">05</p>
                  <p className="text-xs text-slate-400">Assessment questions</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-2xl font-bold text-white">04/05</p>
                  <p className="text-xs text-slate-400">Passing score</p>
                </div>
              </div>
            </div>
          </section>

          {/* Learning Objectives */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-cyan-400">
              Learning Objectives
            </p>

            <h2 className="text-2xl font-bold text-white">
              What you should understand after this lesson.
            </h2>

            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                "Explain what a system process is.",
                "Understand Windows process management tools.",
                "Use basic Linux process monitoring commands.",
                "Understand process states and priorities.",
                "Recognise how processes are monitored and troubleshot.",
                "Identify security concerns associated with process activity.",
              ].map((objective, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-sm leading-6 text-slate-300"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-xs font-bold text-cyan-400">
                    ✓
                  </span>
                  {objective}
                </li>
              ))}
            </ul>
          </section>

          {/* Lesson Content */}
          <section className="space-y-6">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-cyan-400">
                Lesson Content
              </p>

              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Explore system process administration.
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Study each section carefully before attempting the assessment.
              </p>
            </div>

            {sections.map((section) => (
              <article
                key={section.number}
                className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-sm font-bold text-cyan-400">
                    {section.number}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {section.title}
                    </h3>

                    <div className="mt-5 space-y-4 text-sm leading-8 text-slate-400">
                      {section.paragraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-6 rounded-xl border border-cyan-500/10 bg-[#0b1526] p-5">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-cyan-400">
                        Key Concepts
                      </p>

                      <ul className="space-y-3">
                        {section.points.map((point, index) => (
                          <li
                            key={index}
                            className="flex gap-3 text-sm leading-6 text-slate-300"
                          >
                            <span className="text-cyan-400">•</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Cybersecurity Perspective */}
          <section className="rounded-2xl border border-blue-500/20 bg-[#0c192c] p-6 sm:p-8">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-400">
              Cybersecurity Perspective
            </p>

            <h2 className="text-2xl font-bold text-white">
              Why process management matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Process activity can provide important evidence during
              security investigations. Malicious software may execute as
              a process, imitate legitimate applications or use unusual
              execution paths to perform unauthorized activities.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              A SOC analyst may examine process ownership, identifiers,
              execution paths, command-line arguments and parent-child
              relationships. These details should be correlated with
              other system records before determining whether activity
              is suspicious.
            </p>
          </section>

          {/* Knowledge Assessment */}
          <section className="space-y-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-400">
                Knowledge Assessment
              </p>

              <h2 className="mt-2 text-2xl font-bold text-white">
                Test your understanding
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Answer all five questions. You need at least four correct
                answers to pass this lesson.
              </p>
            </div>

            {questions.map((question, questionIndex) => (
              <div
                key={questionIndex}
                className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-7"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-sm font-bold text-cyan-400">
                    {String(questionIndex + 1).padStart(2, "0")}
                  </span>

                  <h3 className="pt-1 text-base font-semibold leading-7 text-white">
                    {question.question}
                  </h3>
                </div>

                <div className="mt-5 space-y-3">
                  {question.options.map((option, optionIndex) => {
                    const selected =
                      selectedAnswers[questionIndex] === optionIndex;
                    const correct = question.answer === optionIndex;

                    let optionStyle =
                      "border-slate-700 bg-[#0b1526] text-slate-300 hover:border-cyan-500/50";

                    if (selected && !submitted) {
                      optionStyle =
                        "border-cyan-500 bg-cyan-500/10 text-cyan-300";
                    }

                    if (submitted && correct) {
                      optionStyle =
                        "border-emerald-500/40 bg-emerald-500/10 text-emerald-300";
                    } else if (submitted && selected && !correct) {
                      optionStyle =
                        "border-red-500/40 bg-red-500/10 text-red-300";
                    }

                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setSelectedAnswers((previous) => ({
                            ...previous,
                            [questionIndex]: optionIndex,
                          }))
                        }
                        className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm leading-6 transition ${optionStyle} disabled:cursor-default`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/30 text-xs font-bold">
                          {String.fromCharCode(65 + optionIndex)}
                        </span>

                        <span>{option}</span>

                        {submitted && correct && (
                          <span className="ml-auto font-bold text-emerald-400">
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <p
                      className={`text-sm font-bold ${
                        selectedAnswers[questionIndex] === question.answer
                          ? "text-emerald-400"
                          : "text-amber-400"
                      }`}
                    >
                      {selectedAnswers[questionIndex] === question.answer
                        ? "Correct answer"
                        : `Correct answer: ${String.fromCharCode(
                            65 + question.answer
                          )}`}
                    </p>

                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {question.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}

            {!submitted ? (
              <div className="flex flex-col gap-4 rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-white">
                    Assessment progress
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {Object.keys(selectedAnswers).length} of 5 questions answered
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!allAnswered}
                  className="rounded-xl bg-emerald-500 px-7 py-3 font-bold text-[#06151a] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Submit Assessment →
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
                <p className="text-sm font-bold uppercase tracking-wider text-cyan-400">
                  Assessment Results
                </p>

                <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-3xl font-bold text-white">
                      {score}/5
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">
                      Assessment score
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border px-5 py-3 text-sm font-bold ${
                      score >= 4
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {score >= 4 ? "✓ Lesson Passed" : "Keep Practising"}
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {score === 5
                    ? "Excellent work! You demonstrated a strong understanding of system process administration."
                    : score >= 4
                      ? "Well done! You passed this assessment. Review the explanations to strengthen your knowledge."
                      : "You have not reached the passing score yet. Review the lesson content and explanations, then try again. You need at least 4 out of 5."}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="rounded-xl border border-slate-600 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    Retry Assessment
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Lesson Navigation */}
          <section className="flex flex-col justify-between gap-4 border-y border-slate-800 py-7 sm:flex-row sm:items-center">
            <Link
              href="/academy/foundations/computer-systems/modules/04/lessons/03"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Managing Services
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/04/lessons/05"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Monitoring System Resources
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

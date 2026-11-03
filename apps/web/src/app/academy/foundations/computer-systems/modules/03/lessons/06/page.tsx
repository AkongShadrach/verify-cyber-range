
"use client";

import Link from "next/link";
import { useState } from "react";
import AppShell from "@/components/layout/AppShell";

const PROGRESS_KEY = "vcr-foundation-course01-module03-progress";

type LessonProgress = {
  completed: boolean;
  score: number;
};

type ModuleProgress = Record<string, LessonProgress>;

const sections = [
  {
    number: "01",
    title: "Understanding Linux Processes",
    paragraphs: [
      "A process is a running instance of a program. When a user launches an application or executes a command, Linux creates a process to manage its execution.",
      "The operating system allocates resources to processes, schedules CPU time and manages their execution. Each process has an identity and information that allows administrators to monitor its activity.",
      "Processes are important in Linux administration because they help explain how applications, services and background tasks operate.",
    ],
    points: [
      "A program is stored code; a process is its running instance.",
      "Linux creates processes when programs are executed.",
      "Processes consume resources such as CPU time and memory.",
      "The Linux kernel manages process execution.",
      "Processes can run in the foreground or background.",
    ],
  },
  {
    number: "02",
    title: "Process Identifiers and Relationships",
    paragraphs: [
      "Linux assigns each process a unique Process Identifier, commonly called a PID. Administrators use this identifier to inspect and manage individual processes.",
      "Processes can also have parent-child relationships. A parent process may create another process, which becomes its child. The Parent Process Identifier, or PPID, identifies the parent.",
      "Understanding these relationships helps analysts trace how programs were started and identify unusual execution chains.",
    ],
    points: [
      "PID — identifies an individual process.",
      "PPID — identifies the parent process.",
      "A parent process can create multiple child processes.",
      "Process relationships help reconstruct execution activity.",
      "The process tree shows relationships between processes.",
    ],
  },
  {
    number: "03",
    title: "Understanding Linux Process States",
    paragraphs: [
      "Linux processes move through different states during their lifecycle. These states describe whether a process is executing, waiting for a resource, stopped or has completed execution.",
      "A running or runnable process is executing or waiting for CPU time. A sleeping process is waiting for an event or resource. A stopped process has been paused.",
      "A zombie process is a process that has terminated but whose exit status has not yet been collected by its parent. Understanding these states helps administrators interpret process activity.",
    ],
    points: [
      "Running or runnable — executing or waiting for CPU time.",
      "Sleeping — waiting for an event or resource.",
      "Stopped — execution has been paused.",
      "Zombie — terminated, but its exit status has not been collected.",
      "Process states help explain current system activity.",
    ],
  },
  {
    number: "04",
    title: "Inspecting Processes with Linux Commands",
    paragraphs: [
      "Linux provides command-line utilities for examining running processes. The ps command displays information about processes, including their identifiers, owners and execution details.",
      "The top command provides a continuously updating view of running processes and their resource consumption. The pgrep command helps locate processes by name, while pstree displays process relationships in a tree structure.",
      "These tools help administrators understand what is running on a system and identify processes that require further examination.",
    ],
    points: [
      "ps aux — displays a broad list of running processes.",
      "ps -ef — displays processes in full-format listing.",
      "top — provides a live view of processes and resource usage.",
      "pgrep process_name — searches for processes by name.",
      "pstree — displays parent-child process relationships.",
      "ps -p PID -f — displays detailed information about a specific PID.",
    ],
  },
  {
    number: "05",
    title: "Managing and Terminating Processes",
    paragraphs: [
      "Linux allows administrators to send signals to processes to request actions such as termination. The kill command sends a signal to a process identified by its PID.",
      "The default signal sent by kill is SIGTERM, which requests that a process terminate gracefully. SIGKILL forces termination and does not allow the process to handle the signal.",
      "Process termination should be performed carefully. During security investigations, stopping a suspicious process too early may destroy useful evidence or disrupt legitimate system operations.",
    ],
    points: [
      "kill PID — sends the default termination signal.",
      "kill -15 PID — sends SIGTERM for graceful termination.",
      "kill -9 PID — sends SIGKILL for forced termination.",
      "killall process_name — targets processes by name.",
      "Review the process before terminating it.",
      "Preserve relevant evidence before disrupting suspicious activity.",
    ],
  },
  {
    number: "06",
    title: "Linux Processes in Security Investigations",
    paragraphs: [
      "Process analysis is an important part of cybersecurity monitoring and incident response. Analysts examine process names, executable locations, ownership, parent processes, command-line arguments and resource consumption.",
      "Unexpected processes may be associated with unauthorized scripts, suspicious applications, cryptocurrency miners or other unwanted activity. However, an unfamiliar process is not automatically malicious.",
      "For example, a process running from an unusual directory with unexpected command-line arguments may deserve further investigation. Analysts should examine its behaviour and correlate it with other evidence before reaching a conclusion.",
    ],
    points: [
      "Examine process ownership and executable paths.",
      "Investigate unexpected parent-child relationships.",
      "Review unusual command-line arguments.",
      "Look for unexpected CPU or memory consumption.",
      "Correlate process activity with authentication and system logs.",
      "Document findings and preserve evidence before taking action.",
    ],
  },
];

const questions = [
  {
    question: "What is a process in Linux?",
    options: [
      "A physical computer component",
      "A running instance of a program",
      "A type of filesystem",
      "A network connection",
    ],
    answer: 1,
    explanation:
      "A process is an instance of a program currently being executed by the operating system.",
  },
  {
    question: "What does PID stand for?",
    options: [
      "Process Information Directory",
      "Program Interface Definition",
      "Process Identifier",
      "Primary Internet Device",
    ],
    answer: 2,
    explanation:
      "PID means Process Identifier. Linux assigns a unique process identifier to each running process.",
  },
  {
    question: "Which command provides a continuously updating view of running processes?",
    options: ["pwd", "mkdir", "top", "chmod"],
    answer: 2,
    explanation:
      "The top command displays a continuously updating view of running processes and their resource usage.",
  },
  {
    question: "What does PPID identify?",
    options: [
      "The process owner",
      "The parent process",
      "The process memory limit",
      "The process execution time",
    ],
    answer: 1,
    explanation:
      "PPID means Parent Process Identifier. It identifies the parent process that created another process.",
  },
  {
    question: "An unfamiliar process is consuming unusually high CPU resources. What should a SOC analyst do?",
    options: [
      "Immediately delete the process files",
      "Assume the process is harmless",
      "Ignore the activity",
      "Investigate its identity, behaviour and execution details",
    ],
    answer: 3,
    explanation:
      "Unusual resource consumption may indicate suspicious activity, but it is not proof of compromise. Analysts should examine the process, its execution path, ownership and related evidence.",
  },
];

export default function LinuxProcessesPage() {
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

        const previousScore = progress["06"]?.score ?? 0;

        progress["06"] = {
          completed: true,
          score: Math.max(previousScore, finalScore),
        };

        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Unable to save Linux lesson progress:", error);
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
            <Link href="/academy/foundations" className="transition hover:text-cyan-400">
              Foundation Academy
            </Link>
            <span>/</span>
            <Link href="/academy/foundations/computer-systems" className="transition hover:text-cyan-400">
              Computer Systems
            </Link>
            <span>/</span>
            <Link href="/academy/foundations/computer-systems/modules/03" className="transition hover:text-cyan-400">
              Module 03
            </Link>
            <span>/</span>
            <span className="text-cyan-400">Lesson 06</span>
          </nav>

          {/* Hero */}
          <section className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] via-[#101d31] to-[#0b1526] p-7 sm:p-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />

            <div className="relative space-y-5">
              <div className="flex flex-wrap gap-3">
                <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                  MODULE 03
                </span>
                <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                  LESSON 06
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Linux Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Linux Processes
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand how Linux executes and manages processes, inspect
                running applications, examine process relationships and
                identify suspicious activity during cybersecurity
                investigations.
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
                "Explain what Linux processes are.",
                "Understand PIDs and parent-child relationships.",
                "Recognise common Linux process states.",
                "Use commands to inspect running processes.",
                "Understand how Linux processes are managed.",
                "Apply process analysis during security investigations.",
              ].map((objective, index) => (
                <li key={index} className="flex gap-3 text-sm leading-6 text-slate-300">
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
                Explore Linux process management.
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
                          <li key={index} className="flex gap-3 text-sm leading-6 text-slate-300">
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
              Why processes matter to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Process inspection is an important skill for SOC analysts and
              incident responders. A suspicious process may execute an
              unauthorized script, consume unusual resources or communicate
              with an unexpected destination. Analysts should examine its
              identity, ownership, execution path and behaviour.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              During investigations, examine process identifiers, parent
              relationships, command-line arguments and resource usage.
              Correlate findings with authentication and system logs before
              deciding whether the activity is malicious.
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
                    const selected = selectedAnswers[questionIndex] === optionIndex;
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
                          <span className="ml-auto font-bold text-emerald-400">✓</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <p className={`text-sm font-bold ${
                      selectedAnswers[questionIndex] === question.answer
                        ? "text-emerald-400"
                        : "text-amber-400"
                    }`}>
                      {selectedAnswers[questionIndex] === question.answer
                        ? "Correct answer"
                        : `Correct answer: ${String.fromCharCode(65 + question.answer)}`}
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

                  <div className={`rounded-xl border px-5 py-3 text-sm font-bold ${
                    score >= 4
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      : "border-amber-500/30 bg-amber-500/10 text-amber-400"
                  }`}>
                    {score >= 4 ? "✓ Lesson Passed" : "Keep Practising"}
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {score === 5
                    ? "Excellent work! You demonstrated a strong understanding of Linux processes."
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
              href="/academy/foundations/computer-systems/modules/03/lessons/05"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Linux Permissions
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/03/lessons/07"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Linux Services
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

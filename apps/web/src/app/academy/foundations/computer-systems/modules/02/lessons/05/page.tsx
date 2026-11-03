
"use client";

import Link from "next/link";
import { useState } from "react";
import AppShell from "@/components/layout/AppShell";

const PROGRESS_KEY = "vcr-foundation-course01-module02-progress";

type LessonProgress = {
  completed: boolean;
  score: number;
};

type ModuleProgress = Record<string, LessonProgress>;

const sections = [
  {
    number: "01",
    title: "Introduction to Windows Processes",
    paragraphs: [
      "A process is an instance of a program that is currently executing. When a user opens an application or Windows starts a system component, the operating system creates and manages the associated process.",
      "A process provides the environment in which a program executes. It has its own virtual address space, execution context and resources managed by Windows.",
      "Processes are essential to understanding how Windows operates because applications, background tasks and many operating system components execute through processes."
    ],
    points: [
      "A process is a running instance of a program",
      "Processes are created and managed by Windows",
      "Processes use memory and other system resources",
      "Applications and background components can create processes",
      "Processes can run for different periods of time"
    ]
  },
  {
    number: "02",
    title: "Process Identifiers (PIDs)",
    paragraphs: [
      "Windows assigns a process identifier, commonly called a PID, to identify a running process.",
      "A PID is useful when examining system activity because multiple processes may have similar or identical executable names. The identifier helps distinguish individual process instances.",
      "Process identifiers are assigned and managed by the operating system. They may be reused after a process terminates, so an analyst should interpret them within the relevant time and system context.",
      "When investigating suspicious activity, a PID can help connect observations from process inspection tools and other available system records."
    ],
    points: [
      "PID means Process Identifier",
      "Identifies an individual running process",
      "Helps distinguish process instances",
      "Can be used during process investigation",
      "May be reused after a process terminates"
    ]
  },
  {
    number: "03",
    title: "Parent and Child Processes",
    paragraphs: [
      "Processes can create other processes. A process that starts another process is commonly described as its parent, while the newly created process is described as its child.",
      "This relationship helps explain how applications and system components launch other programs or supporting processes.",
      "For example, a user may launch a command interpreter, which then starts another application. An analyst examining the process relationship can use the parent and child information to understand how execution began.",
      "Parent-child relationships are useful investigative clues, but they must be interpreted alongside executable paths, command-line information, account context and other evidence."
    ],
    points: [
      "Parent processes can create child processes",
      "A child process is started by another process",
      "Process relationships help explain execution activity",
      "Process trees can reveal how activity began",
      "Relationships require contextual investigation"
    ]
  },
  {
    number: "04",
    title: "Process Memory and System Resources",
    paragraphs: [
      "Running processes require resources to execute. These may include memory, processor time, handles and access to other operating system resources.",
      "Windows manages these resources and schedules process threads so that the processor can execute work from different applications and system components.",
      "A process may use more memory or processor time than another process because of its purpose or workload. High resource consumption alone does not prove malicious behaviour.",
      "Analysts should understand normal application behaviour before interpreting unusual resource usage as a potential security concern."
    ],
    points: [
      "Processes use memory",
      "Processes consume processor time",
      "Windows schedules execution activity",
      "Applications may have different resource requirements",
      "Unusual resource usage requires context"
    ]
  },
  {
    number: "05",
    title: "Inspecting Windows Processes",
    paragraphs: [
      "Windows provides several tools for examining running processes. Task Manager provides a graphical overview of applications, background processes and resource usage.",
      "PowerShell also provides commands for inspecting process information. The Get-Process command can retrieve information about processes currently running on the computer.",
      "The Tasklist command can display running processes and associated information from the Windows command line.",
      "These tools help administrators troubleshoot system performance and provide analysts with an initial view of process activity."
    ],
    points: [
      "Task Manager",
      "PowerShell Get-Process",
      "Windows tasklist command",
      "Process identifiers and executable names",
      "CPU and memory usage information"
    ]
  },
  {
    number: "06",
    title: "Windows Processes in Cybersecurity Investigations",
    paragraphs: [
      "Processes are important during endpoint investigations because malicious activity may involve an unexpected executable, suspicious command-line arguments or unusual process relationships.",
      "An analyst may examine the executable location, process owner, PID, parent process, command line and resource activity to understand what a process is doing.",
      "For example, an office application unexpectedly launching a command interpreter may deserve further examination. However, this behaviour is not automatically malicious; legitimate software and administrative workflows can also create such relationships.",
      "A professional investigation uses multiple sources of evidence and documents the findings before reaching a conclusion."
    ],
    points: [
      "Identify unfamiliar or unexpected processes",
      "Examine executable locations",
      "Review process ownership and account context",
      "Investigate parent-child relationships",
      "Correlate observations with other evidence"
    ]
  }
];

const questions = [
  {
    question: "What is a process in Windows?",
    options: [
      "A file that has never been opened",
      "An instance of a program that is currently executing",
      "A physical component of the computer",
      "A type of network cable"
    ],
    answer: 1,
    explanation:
      "A process is an instance of a program that is currently executing. Windows manages its memory, execution context and other resources."
  },
  {
    question: "What does PID stand for?",
    options: [
      "Program Installation Directory",
      "Process Internet Device",
      "Process Identifier",
      "Primary Information Database"
    ],
    answer: 2,
    explanation:
      "PID means Process Identifier. Windows uses it to distinguish individual running process instances."
  },
  {
    question: "What is a child process?",
    options: [
      "A process created by another process",
      "A process that cannot use memory",
      "A process that has no executable",
      "A process that always runs with administrator privileges"
    ],
    answer: 0,
    explanation:
      "A child process is created by another process, which is described as its parent. This relationship can help analysts understand how execution began."
  },
  {
    question: "Which PowerShell command can retrieve information about running processes?",
    options: [
      "Get-Service",
      "Get-Process",
      "Get-Account",
      "Get-Folder"
    ],
    answer: 1,
    explanation:
      "Get-Process retrieves information about processes currently running on a Windows computer."
  },
  {
    question: "An office application unexpectedly launches a command interpreter. What should a security analyst do?",
    options: [
      "Immediately conclude that the computer is infected",
      "Ignore the activity because office applications are always safe",
      "Delete the office application immediately",
      "Examine the process relationship, command line, executable path and supporting evidence"
    ],
    answer: 3,
    explanation:
      "An unusual parent-child process relationship can be an investigative clue. The analyst should examine the process context and supporting evidence before deciding whether the activity is malicious."
  }
];

export default function WindowsProcessesLesson() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = answers.every((answer) => answer !== -1);
  const answeredCount = answers.filter((answer) => answer !== -1).length;

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const selectAnswer = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;

    setAnswers((previous) =>
      previous.map((answer, index) =>
        index === questionIndex ? optionIndex : answer
      )
    );
  };

  const resetAssessment = () => {
    setAnswers(Array(questions.length).fill(-1));
    setSubmitted(false);
  };

  const submitAssessment = () => {
    if (!allAnswered) return;

    setSubmitted(true);

    if (score >= 4) {
      try {
        const saved = localStorage.getItem(PROGRESS_KEY);
        const progress: ModuleProgress = saved ? JSON.parse(saved) : {};
        const previousScore = progress["05"]?.score ?? 0;

        progress["05"] = {
          completed: true,
          score: Math.max(score, previousScore)
        };

        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Unable to save Lesson 05 progress:", error);
      }
    }
  };

  return (
    <AppShell>
      <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl space-y-8">

          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm">
            <Link href="/" className="hover:text-cyan-400">Overview</Link>
            <span>/</span>
            <Link href="/academy" className="hover:text-cyan-400">Professional Academy</Link>
            <span>/</span>
            <Link href="/academy/foundations" className="hover:text-cyan-400">Foundation Academy</Link>
            <span>/</span>
            <Link href="/academy/foundations/computer-systems" className="hover:text-cyan-400">Computer Systems</Link>
            <span>/</span>
            <Link href="/academy/foundations/computer-systems/modules/02" className="hover:text-cyan-400">Module 02</Link>
            <span>/</span>
            <span className="text-cyan-400">Lesson 05</span>
          </nav>

          {/* Lesson Header */}
          <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] to-[#0b1526] p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                MODULE 02
              </span>
              <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                LESSON 05
              </span>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              Windows Operating Systems
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Windows Processes
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
              Understand how Windows executes programs, manages processes
              and allocates system resources, and learn how to examine
              process activity during security investigations.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                ["06", "Learning sections"],
                ["05", "Assessment questions"],
                ["04/05", "Passing score"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="mt-1 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Learning Objectives */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Learning Objectives
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
              By the end of this lesson, you should be able to:
            </h2>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                "Explain what a Windows process is.",
                "Understand process identifiers (PIDs).",
                "Describe parent and child process relationships.",
                "Understand process memory and resource usage.",
                "Identify tools for inspecting Windows processes.",
                "Recognise suspicious process behaviour."
              ].map((objective) => (
                <li key={objective} className="flex gap-3 text-sm leading-7 text-slate-300">
                  <span className="mt-1 text-cyan-400">✓</span>
                  {objective}
                </li>
              ))}
            </ul>
          </section>

          {/* Lesson Content */}
          <section className="space-y-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-cyan-400">
                Lesson Content
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Understanding Windows processes
              </h2>
            </div>

            {sections.map((section) => (
              <article
                key={section.number}
                className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 font-bold text-cyan-400">
                    {section.number}
                  </div>

                  <h3 className="pt-1 text-xl font-bold text-white sm:text-2xl">
                    {section.title}
                  </h3>
                </div>

                <div className="mt-6 space-y-4">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index} className="text-sm leading-8 text-slate-300 sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-cyan-500/10 bg-[#0b1526] p-5">
                  <p className="mb-4 text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Key concepts
                  </p>

                  <ul className="grid gap-3 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-slate-300">
                        <span className="text-cyan-400">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </section>

          {/* Cybersecurity Perspective */}
          <section className="rounded-2xl border border-blue-500/20 bg-[#0c192c] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Cybersecurity Perspective
            </p>

            <h2 className="mt-3 text-xl font-bold text-white">
              Think like a security analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              Imagine that a document application unexpectedly starts
              a command interpreter, which then launches another executable
              from a temporary directory. This process chain may deserve
              further examination.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              An analyst should examine the process identifiers, parent-child
              relationships, command-line arguments, executable locations
              and account context. The investigation should use supporting
              evidence rather than relying on a single observation.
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
                    const selected = answers[questionIndex] === optionIndex;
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
                        onClick={() => selectAnswer(questionIndex, optionIndex)}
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
                      answers[questionIndex] === question.answer
                        ? "text-emerald-400"
                        : "text-amber-400"
                    }`}>
                      {answers[questionIndex] === question.answer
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
                    {answeredCount} of 5 questions answered
                  </p>
                </div>

                <button
                  type="button"
                  onClick={submitAssessment}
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
                    ? "Excellent work! You demonstrated a strong understanding of Windows processes."
                    : score >= 4
                      ? "Well done! You passed this assessment. Review the explanations to strengthen your knowledge."
                      : "You have not reached the passing score yet. Review the lesson content and explanations, then try again. You need at least 4 out of 5."}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={resetAssessment}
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
              href="/academy/foundations/computer-systems/modules/02/lessons/04"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ← Previous: Windows Services
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/02/lessons/06"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Filesystems and Permissions →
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

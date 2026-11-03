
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
    title: "Introduction to Windows Services",
    paragraphs: [
      "A Windows service is a type of application or system component designed to perform specific functions in the background. Services can operate without requiring a user to interact with them through a normal desktop window.",
      "Windows uses services to support important functions such as networking, printing, security, updates and other system operations.",
      "Some services start automatically when Windows starts, while others start when required or when an authorised user or application requests them."
    ],
    points: [
      "Services perform background tasks",
      "Many operate without a visible application window",
      "Support important Windows functions",
      "Can start automatically or on demand",
      "May operate under specific service accounts"
    ]
  },
  {
    number: "02",
    title: "How Windows Services Operate",
    paragraphs: [
      "Windows services are managed through the Service Control Manager (SCM). The Service Control Manager is responsible for starting, stopping and managing services and their configuration.",
      "A service can be configured to start during system startup, start automatically after a delay, start when requested or remain disabled.",
      "Services can also have dependencies. This means one service may require another service to be running before it can operate correctly.",
      "Understanding these relationships helps administrators troubleshoot system behaviour and helps security analysts interpret unexpected service activity."
    ],
    points: [
      "Service Control Manager (SCM)",
      "Service startup and shutdown",
      "Service dependencies",
      "Service configuration",
      "Background execution"
    ]
  },
  {
    number: "03",
    title: "Service Startup Types",
    paragraphs: [
      "Windows services have startup configurations that determine when they are started.",
      "Automatic services are configured to start during system startup. Some services use delayed automatic startup so that they begin after other startup activities have progressed.",
      "Manual services are not started automatically during normal startup, but they can be started when required by Windows, an application or an authorised administrator.",
      "Disabled services are prevented from starting until their startup configuration is changed by an authorised user or system process.",
      "The exact options and behaviour can vary with Windows versions and service configuration."
    ],
    points: [
      "Automatic",
      "Automatic (Delayed Start)",
      "Manual",
      "Disabled",
      "Startup configuration affects service availability"
    ]
  },
  {
    number: "04",
    title: "Running and Stopped Services",
    paragraphs: [
      "A service may be running, stopped or in another transitional state while Windows processes a start or stop request.",
      "A running service is currently active. A stopped service is not currently running. Some services are started only when a particular feature or application needs them.",
      "Administrators can inspect service status to troubleshoot problems and confirm whether required services are operating.",
      "A stopped service is not automatically suspicious. Its status must be interpreted according to its purpose, configuration and expected operating behaviour."
    ],
    points: [
      "Running: service is active",
      "Stopped: service is not currently active",
      "Start pending: a start operation is in progress",
      "Stop pending: a stop operation is in progress",
      "Status should be interpreted in context"
    ]
  },
  {
    number: "05",
    title: "Inspecting and Managing Services",
    paragraphs: [
      "Windows provides several built-in tools for inspecting and managing services. The Services management console provides a graphical view of installed services, their descriptions, status and startup configuration.",
      "Task Manager and other administrative utilities can also provide information about service activity.",
      "PowerShell provides commands for examining services and their properties. For example, Get-Service can list services and display their current status.",
      "Administrative actions such as changing service configuration or stopping important services should only be performed when authorised and when the operational impact is understood."
    ],
    points: [
      "Services management console (services.msc)",
      "Task Manager",
      "PowerShell Get-Service",
      "Service properties and descriptions",
      "Authorised service administration"
    ]
  },
  {
    number: "06",
    title: "Windows Services in Cybersecurity Investigations",
    paragraphs: [
      "Windows services can be relevant to cybersecurity investigations because legitimate services support normal system operation, while attackers may also attempt to abuse service mechanisms.",
      "An unexpected service, an unusual service executable path or an unexplained configuration change may justify further investigation.",
      "Analysts should examine the service name, description, executable path, startup type, account context, creation or modification history and related system events where available.",
      "A service that appears unfamiliar is not automatically malicious. Some services belong to legitimate software or hardware components. Investigators should establish context and preserve relevant evidence before taking action."
    ],
    points: [
      "Identify unfamiliar or unexpected services",
      "Review executable paths and service configuration",
      "Examine service account context",
      "Investigate unexpected changes",
      "Correlate findings with other system evidence"
    ]
  }
];

const questions = [
  {
    question: "What is a Windows service primarily designed to do?",
    options: [
      "Display desktop wallpapers",
      "Perform background functions that support Windows or applications",
      "Replace the computer's processor",
      "Store every user's personal documents"
    ],
    answer: 1,
    explanation:
      "Windows services perform background functions that support the operating system and applications. They can operate without requiring a normal desktop application window."
  },
  {
    question: "Which Windows component manages the starting and stopping of services?",
    options: [
      "File Explorer",
      "Recycle Bin",
      "Service Control Manager (SCM)",
      "Display Settings"
    ],
    answer: 2,
    explanation:
      "The Service Control Manager manages Windows services, including starting, stopping and handling service configuration."
  },
  {
    question: "What does a Disabled startup type mean?",
    options: [
      "The service starts automatically after every restart",
      "The service is prevented from starting until its configuration is changed",
      "The service is always running",
      "The service has been permanently deleted"
    ],
    answer: 1,
    explanation:
      "A disabled service is prevented from starting until an authorised user or system process changes its startup configuration."
  },
  {
    question: "Which PowerShell command can be used to list Windows services?",
    options: [
      "Get-Service",
      "Get-Wallpaper",
      "Open-Desktop",
      "Show-Documents"
    ],
    answer: 0,
    explanation:
      "Get-Service is a PowerShell command used to retrieve information about Windows services, including their names and status."
  },
  {
    question: "An unfamiliar Windows service is discovered during an investigation. What should the analyst do first?",
    options: [
      "Immediately delete the service",
      "Assume every unfamiliar service is malware",
      "Disable all Windows services",
      "Examine its configuration, executable path, context and supporting evidence"
    ],
    answer: 3,
    explanation:
      "An unfamiliar service should be investigated rather than immediately treated as malicious. Its configuration, executable path, account context and related evidence help establish whether it is legitimate or suspicious."
  }
];

export default function WindowsServicesLesson() {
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
        const previousScore = progress["04"]?.score ?? 0;

        progress["04"] = {
          completed: true,
          score: Math.max(score, previousScore)
        };

        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Unable to save Lesson 04 progress:", error);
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
            <span className="text-cyan-400">Lesson 04</span>
          </nav>

          {/* Lesson Header */}
          <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] to-[#0b1526] p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                MODULE 02
              </span>
              <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                LESSON 04
              </span>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              Windows Operating Systems
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Windows Services
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
              Understand how Windows services operate, how they are managed,
              how startup configurations work and how service activity can
              support cybersecurity investigations.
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
                "Explain what Windows services are.",
                "Describe the role of the Service Control Manager.",
                "Identify common service startup types.",
                "Understand running and stopped service states.",
                "Identify tools used to inspect Windows services.",
                "Recognise suspicious service behaviour."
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
                Understanding Windows services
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
              Imagine a Windows workstation where a previously unknown service
              appears after an unusual software installation. Its executable
              is located in an unexpected directory and its startup
              configuration has recently changed.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              An analyst should examine the service's purpose, executable
              location, account context, configuration history and related
              events. These observations should be correlated with other
              evidence before deciding whether the service is legitimate
              or suspicious.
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
                    ? "Excellent work! You demonstrated a strong understanding of Windows services."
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
              href="/academy/foundations/computer-systems/modules/02/lessons/03"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ← Previous: Administrative Privileges
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/02/lessons/05"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Windows Processes →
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

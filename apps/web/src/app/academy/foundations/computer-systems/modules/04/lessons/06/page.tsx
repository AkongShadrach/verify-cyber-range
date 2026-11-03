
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
    title: "Understanding System Troubleshooting",
    paragraphs: [
      "System troubleshooting is the process of identifying, diagnosing and resolving problems affecting a computer or operating system. Problems may involve hardware, software, system configuration, services, processes or network connectivity.",
      "Effective troubleshooting requires a structured approach. Administrators should first understand the symptoms, collect relevant information, identify possible causes and test appropriate solutions.",
      "Troubleshooting should be performed carefully to avoid creating additional problems. Changes should be documented, and important evidence should be preserved when a problem may have security implications.",
    ],
    points: [
      "Identify and understand the reported symptoms.",
      "Collect relevant system information before making changes.",
      "Determine possible causes of the problem.",
      "Test solutions in a controlled manner.",
      "Confirm whether the problem has been resolved.",
      "Document findings and corrective actions.",
    ],
  },
  {
    number: "02",
    title: "Identifying Common System Problems",
    paragraphs: [
      "System problems can appear in different forms. A computer may become unusually slow, applications may stop responding, services may fail to start or users may experience unexpected errors.",
      "Some problems are caused by insufficient resources, incorrect configuration, software faults or hardware failures. Others may be associated with unauthorized changes or suspicious activity.",
      "Administrators should distinguish between symptoms and underlying causes. For example, slow performance is a symptom; excessive memory consumption by a particular process may be one possible cause.",
    ],
    points: [
      "Slow system performance.",
      "Applications freezing or crashing.",
      "Services failing to start or stopping unexpectedly.",
      "Insufficient disk space.",
      "Unexpected system errors or warnings.",
      "User authentication or permission problems.",
      "Unusual system activity that requires investigation.",
    ],
  },
  {
    number: "03",
    title: "Windows Troubleshooting Tools",
    paragraphs: [
      "Windows provides several tools for diagnosing system problems. Task Manager helps administrators examine running processes and resource consumption, while Event Viewer provides access to recorded system, application and security events.",
      "Device Manager helps identify hardware and driver-related problems. Windows Services can be examined when background services fail or behave unexpectedly.",
      "PowerShell provides additional diagnostic capabilities. Administrators can use commands such as Get-Service and Get-Process to inspect service and process activity.",
    ],
    points: [
      "Task Manager examines process activity and resource usage.",
      "Event Viewer provides system, application and security event records.",
      "Device Manager helps identify hardware and driver problems.",
      "Services management helps investigate service failures.",
      "Get-Process displays running processes in PowerShell.",
      "Get-Service displays information about installed services.",
      "Diagnostic findings should be correlated across relevant tools.",
    ],
  },
  {
    number: "04",
    title: "Linux Troubleshooting Tools",
    paragraphs: [
      "Linux provides command-line utilities for examining system activity and diagnosing problems. Administrators can use system monitoring commands, service management tools and system logs to identify possible causes.",
      "The systemctl status command examines the state of a systemd-managed service. The journalctl command provides access to systemd journal records, which may contain useful information about system and service failures.",
      "Other commands provide information about processes, storage and memory. Using these tools together helps administrators develop a clearer understanding of system behaviour.",
    ],
    points: [
      "systemctl status service-name examines service status.",
      "journalctl displays systemd journal records.",
      "journalctl -b displays journal records from the current boot.",
      "ps aux displays running processes.",
      "top provides live process and resource information.",
      "df -h displays file system storage usage.",
      "free -h displays memory usage.",
      "Use relevant command output to support troubleshooting conclusions.",
    ],
  },
  {
    number: "05",
    title: "A Structured Troubleshooting Process",
    paragraphs: [
      "A consistent troubleshooting process helps administrators avoid random changes and unnecessary system disruption. The process begins with understanding the problem and collecting relevant information.",
      "After identifying possible causes, administrators should test the most appropriate explanation using available evidence. Any corrective action should be authorized and applied carefully.",
      "Once a change has been made, the system should be checked again to confirm whether the problem has been resolved. If the issue remains, the investigation should continue using the information already collected.",
    ],
    points: [
      "Step 1: Identify the problem and its symptoms.",
      "Step 2: Collect diagnostic information.",
      "Step 3: Identify possible causes.",
      "Step 4: Test a suitable solution.",
      "Step 5: Apply an authorized corrective action.",
      "Step 6: Verify the result.",
      "Step 7: Document the problem and resolution.",
    ],
  },
  {
    number: "06",
    title: "Security Considerations During Troubleshooting",
    paragraphs: [
      "System troubleshooting can reveal information that is important to cybersecurity investigations. Unexpected service failures, unusual process activity, unauthorized configuration changes and suspicious system errors may require further examination.",
      "Administrators should avoid immediately deleting unfamiliar files, terminating unknown processes or clearing system logs. Such actions may destroy evidence or interfere with an investigation.",
      "When a problem appears security-related, relevant information should be preserved and the appropriate security team notified through established organizational procedures.",
    ],
    points: [
      "Examine unusual system changes and unexpected failures.",
      "Preserve relevant system and application records.",
      "Avoid destroying potential evidence during troubleshooting.",
      "Use approved procedures before making significant changes.",
      "Escalate suspected security incidents appropriately.",
      "Record diagnostic steps and corrective actions.",
      "Do not assume that every system error indicates malicious activity.",
    ],
  },
];

const questions = [
  {
    question: "What is the primary purpose of system troubleshooting?",
    options: [
      "To remove all installed applications",
      "To identify, diagnose and resolve system problems",
      "To replace the operating system regularly",
      "To disable all background services",
    ],
    answer: 1,
    explanation:
      "System troubleshooting is a structured process for identifying, diagnosing and resolving problems affecting computers and operating systems.",
  },
  {
    question: "Which Windows tool provides access to system, application and security event records?",
    options: [
      "File Explorer",
      "Paint",
      "Event Viewer",
      "Calculator",
    ],
    answer: 2,
    explanation:
      "Event Viewer provides access to Windows event records, including system, application and security logs.",
  },
  {
    question: "Which Linux command examines the status of a systemd-managed service?",
    options: [
      "systemctl status",
      "mkdir",
      "chmod",
      "whoami",
    ],
    answer: 0,
    explanation:
      "systemctl status service-name displays information about a systemd-managed service, including its current state and relevant status information.",
  },
  {
    question: "Why should administrators document troubleshooting actions?",
    options: [
      "To make system problems more difficult to investigate",
      "To remove the need for diagnostic tools",
      "To prevent other administrators from accessing the system",
      "To maintain a record of findings, changes and resolutions",
    ],
    answer: 3,
    explanation:
      "Documentation provides a record of the problem, diagnostic steps, changes made and final outcome. This supports accountability and future troubleshooting.",
  },
  {
    question: "During troubleshooting, an administrator discovers an unfamiliar process that may be related to a security incident. What should happen?",
    options: [
      "Immediately delete the process and its files",
      "Preserve relevant evidence and investigate using approved procedures",
      "Clear all system logs",
      "Ignore the process because it is unfamiliar",
    ],
    answer: 1,
    explanation:
      "Potential security evidence should be preserved. The process should be examined using appropriate diagnostic methods and escalated when necessary.",
  },
];

export default function SystemTroubleshootingPage() {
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
            <span className="text-cyan-400">Lesson 06</span>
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
                  LESSON 06
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  System Administration Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  System Troubleshooting
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Develop a structured approach to identifying and resolving
                Windows and Linux system problems. Learn to use diagnostic
                tools, examine system activity and preserve relevant
                information during troubleshooting.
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
                "Explain the purpose of system troubleshooting.",
                "Identify common Windows and Linux system problems.",
                "Recognise Windows diagnostic tools.",
                "Use basic Linux troubleshooting commands.",
                "Apply a structured troubleshooting process.",
                "Understand evidence preservation during security-related troubleshooting.",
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
                Explore system troubleshooting.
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
              Why system troubleshooting matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              System troubleshooting can reveal security-relevant
              information. Unexpected service failures, unusual process
              behaviour, unauthorized configuration changes and suspicious
              system activity may be important during an investigation.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              A SOC analyst should preserve relevant information, examine
              available system records and document findings. Potential
              incidents should be escalated through approved procedures
              rather than being treated as ordinary technical faults
              without further investigation.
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
                    ? "Excellent work! You demonstrated a strong understanding of system troubleshooting."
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
              href="/academy/foundations/computer-systems/modules/04/lessons/05"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Monitoring System Resources
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/04/lessons/07"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Understanding Administrative Activity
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

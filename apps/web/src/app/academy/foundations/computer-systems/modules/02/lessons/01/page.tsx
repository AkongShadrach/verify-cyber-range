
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

const questions = [
  {
    question: "What is the primary responsibility of an operating system?",
    options: [
      "To design computer hardware",
      "To manage hardware resources and provide services for applications",
      "To replace the computer processor",
      "To create internet connections automatically",
    ],
    answer: 1,
    explanation:
      "An operating system manages resources such as the CPU, memory, storage and connected devices. It also provides services that allow applications to run.",
  },
  {
    question: "Which Windows component is responsible for core operating system functions?",
    options: [
      "The Windows kernel",
      "The desktop wallpaper",
      "The Recycle Bin",
      "The web browser",
    ],
    answer: 0,
    explanation:
      "The Windows kernel is a central component of the operating system. It manages essential system operations, including scheduling, memory management and interactions with hardware.",
  },
  {
    question: "What is the purpose of user mode in Windows?",
    options: [
      "To give every application unrestricted hardware access",
      "To provide an environment where applications run with restricted access",
      "To disable operating system security",
      "To replace the Windows kernel",
    ],
    answer: 1,
    explanation:
      "User mode provides a restricted execution environment for applications. This separation helps protect critical operating system components from application failures and unauthorised access.",
  },
  {
    question: "What is the purpose of the Windows Registry?",
    options: [
      "To store only photographs",
      "To manage network cables",
      "To store configuration settings for Windows and applications",
      "To replace the computer's RAM",
    ],
    answer: 2,
    explanation:
      "The Windows Registry is a hierarchical database containing configuration information used by Windows and many installed applications.",
  },
  {
    question: "Why is understanding Windows architecture important to a cybersecurity analyst?",
    options: [
      "It removes the need to examine security events",
      "It helps the analyst understand system components and recognise unusual behaviour",
      "It guarantees that malware cannot execute",
      "It automatically blocks all suspicious users",
    ],
    answer: 1,
    explanation:
      "Understanding Windows architecture helps analysts interpret system activity, investigate processes and services, and recognise behaviour that may require further investigation.",
  },
];

const sections = [
  {
    number: "01",
    title: "Introduction to Windows Architecture",
    content: [
      "Windows is an operating system developed by Microsoft. It provides the environment through which users interact with computers and applications.",
      "An operating system coordinates the activities of hardware and software. It manages resources, controls access to system components and provides services that applications depend on.",
      "For cybersecurity professionals, understanding this structure is important because suspicious activity often involves operating system components, processes, services or configuration changes.",
    ],
    points: [
      "Hardware resource management",
      "Application execution",
      "Memory and process management",
      "File and device access",
      "Security and access control",
    ],
  },
  {
    number: "02",
    title: "The Windows Kernel",
    content: [
      "The Windows kernel is a central component of the operating system. It operates at a highly privileged level and is responsible for essential system functions.",
      "The kernel helps manage processor scheduling, memory operations, hardware interactions and communication between important operating system components.",
      "Because the kernel is critical to system stability and security, unauthorised changes or exploitation of kernel-level components can have serious consequences.",
    ],
    points: [
      "Manages processor scheduling",
      "Supports memory management",
      "Coordinates low-level system operations",
      "Supports hardware interaction",
      "Provides essential operating system services",
    ],
  },
  {
    number: "03",
    title: "User Mode and Kernel Mode",
    content: [
      "Windows separates execution into different privilege levels, including user mode and kernel mode.",
      "Applications generally operate in user mode. This restricts their direct access to critical operating system resources.",
      "Kernel mode provides privileged execution for core operating system components and authorised drivers. Code running at this level has much greater access to system resources.",
      "This separation helps isolate application activity from critical operating system operations.",
    ],
    points: [
      "User mode: restricted application execution",
      "Kernel mode: privileged operating system execution",
      "Controlled transitions between execution modes",
      "Protection of critical system resources",
    ],
  },
  {
    number: "04",
    title: "Windows System Components",
    content: [
      "Windows consists of several components that work together to provide a functioning operating environment.",
      "These include the kernel, system services, device drivers, system processes, libraries and user-interface components.",
      "Each component has a role in managing resources, supporting applications or enabling communication between software and hardware.",
    ],
    points: [
      "Kernel and executive components",
      "Device drivers",
      "System services",
      "System processes",
      "Application programming interfaces",
    ],
  },
  {
    number: "05",
    title: "Windows System Directories",
    content: [
      "Windows organises operating system files, application files and user data into directories.",
      "The Windows directory commonly contains important operating system files. The System32 directory contains many essential system components and executable files.",
      "The Program Files directories commonly contain installed application files, while user profiles contain individual users' settings and personal data.",
      "Understanding these locations helps analysts investigate file activity and recognise unexpected changes.",
    ],
    points: [
      "C:\\Windows — Windows operating system directory",
      "C:\\Windows\\System32 — important system components",
      "C:\\Program Files — commonly installed application files",
      "C:\\Users — user profiles and personal data",
      "C:\\ProgramData — application data shared across users",
    ],
  },
  {
    number: "06",
    title: "Why Windows Architecture Matters in Cybersecurity",
    content: [
      "A cybersecurity analyst must understand how a normal Windows system operates before determining whether observed activity is suspicious.",
      "For example, an unfamiliar process, an unexpected system configuration change or unusual access to a protected directory may require further examination.",
      "However, an unfamiliar file or process is not automatically malicious. Analysts must gather evidence, establish context and investigate before drawing conclusions.",
      "This knowledge provides the foundation for later lessons on Windows accounts, administrative privileges, services, processes and Event Viewer.",
    ],
    points: [
      "Understand normal system behaviour",
      "Recognise unusual process activity",
      "Investigate unexpected configuration changes",
      "Understand access to protected directories",
      "Use evidence before making security conclusions",
    ],
  },
];

export default function WindowsArchitectureLesson() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = answers.every((answer) => answer !== -1);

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
        const previousScore = progress["01"]?.score ?? 0;

        progress["01"] = {
          completed: true,
          score: Math.max(score, previousScore),
        };

        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Unable to save Lesson 01 progress:", error);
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
            <span className="text-cyan-400">Lesson 01</span>
          </nav>

          {/* Lesson header */}
          <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] to-[#0b1526] p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                MODULE 02
              </span>
              <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                LESSON 01
              </span>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              Windows Operating Systems
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Windows Architecture
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
              Understand how Windows is structured, how its core components
              operate and how the operating system manages hardware,
              applications and system resources.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                ["06", "Learning sections"],
                ["05", "Assessment questions"],
                ["04/05", "Passing score"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="mt-1 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Learning objectives */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Learning Objectives
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
              By the end of this lesson, you should be able to:
            </h2>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                "Explain the purpose of Windows as an operating system.",
                "Describe the role of the Windows kernel.",
                "Distinguish user mode from kernel mode.",
                "Identify important Windows system components.",
                "Recognise common Windows system directories.",
                "Explain why Windows architecture matters in cybersecurity.",
              ].map((objective) => (
                <li key={objective} className="flex gap-3 text-sm leading-7 text-slate-300">
                  <span className="mt-1 text-cyan-400">✓</span>
                  {objective}
                </li>
              ))}
            </ul>
          </section>

          {/* Lesson content */}
          <section className="space-y-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-cyan-400">
                Lesson Content
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Explore Windows architecture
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
                  {section.content.map((paragraph, index) => (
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

          {/* Professional insight */}
          <section className="rounded-2xl border border-blue-500/20 bg-[#0c192c] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Cybersecurity Perspective
            </p>

            <h2 className="mt-3 text-xl font-bold text-white">
              Think like a security analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              Imagine an organisation's Windows workstation suddenly begins
              running an unfamiliar executable from an unusual directory.
              A security analyst should understand where the file is located,
              which account launched it, what process created it and whether
              its activity is consistent with normal system behaviour.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              The presence of an unfamiliar executable alone does not prove
              malicious activity. A proper investigation requires evidence
              and context.
            </p>
          </section>

          {/* Assessment */}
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
                    <p className={`text-sm font-bold ${answers[questionIndex] === question.answer ? "text-emerald-400" : "text-amber-400"}`}>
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
                    {answers.filter((answer) => answer !== -1).length} of 5 questions answered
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
                    ? "Excellent work! You demonstrated a strong understanding of Windows architecture."
                    : score >= 4
                      ? "Well done! You passed this assessment. Review the explanations to strengthen your knowledge."
                      : "You have not reached the passing score yet. Review the lesson content and explanations, then try again. You need at least 4 out of 5."}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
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

          {/* Lesson navigation */}
          <section className="flex flex-col justify-between gap-4 border-y border-slate-800 py-7 sm:flex-row sm:items-center">
            <Link
              href="/academy/foundations/computer-systems/modules/02"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ← Back to Module 02
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/02/lessons/02"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Windows User Accounts →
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

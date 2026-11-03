
"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";

const PROGRESS_KEY = "vcr-foundation-course01-module01-progress";

type LessonProgress = {
  completed: boolean;
  score: number;
};

type ModuleProgress = Record<string, LessonProgress>;

const objectives = [
  "Explain the difference between application software and system software.",
  "Understand the difference between a program and a process.",
  "Explain how applications are loaded and executed.",
  "Understand system processes and background activities.",
  "Identify the computer resources used by running applications.",
  "Explain why process monitoring matters in cybersecurity.",
];

const sections = [
  {
    number: "01",
    title: "Understanding Applications",
    description:
      "An application is software designed to help users perform specific tasks. Applications operate within the environment provided by an operating system.",
    points: [
      "Web browsers allow users to access websites and web applications.",
      "Word processors allow users to create and edit documents.",
      "Media players play audio and video files.",
      "Email applications allow users to send, receive and manage messages.",
      "Security applications help protect and monitor computer systems.",
    ],
    example:
      "When you open a web browser to access your email, the browser is the application helping you perform that task. The operating system provides the resources and services the browser needs.",
  },
  {
    number: "02",
    title: "Application Software and System Software",
    description:
      "Computer software can be broadly understood through two important categories: application software and system software.",
    points: [
      "Application software helps users perform specific tasks.",
      "System software manages the computer and provides the environment applications need.",
      "The operating system is an important example of system software.",
      "Device drivers help the operating system communicate with hardware devices.",
      "Utility software performs maintenance, protection and management tasks.",
    ],
    example:
      "A web browser is application software. Windows or Linux is system software. The browser depends on the operating system to access memory, storage and network services.",
  },
  {
    number: "03",
    title: "Programs and Processes",
    description:
      "A program is a set of instructions stored as software. A process is an instance of a program that is currently executing.",
    points: [
      "A program can exist as a file stored on a computer.",
      "When the operating system loads and executes a program, a process is created.",
      "A running process has its own execution state and allocated resources.",
      "One application may create multiple processes.",
      "Processes can start, run, pause and terminate.",
    ],
    example:
      "A browser installed on your computer is a program. When you launch it, the operating system creates one or more running processes to execute its instructions.",
  },
  {
    number: "04",
    title: "System Processes and Background Activities",
    description:
      "Not every process exists to serve an application directly. Operating systems also run processes that support essential system activities.",
    points: [
      "Some processes support operating system functions.",
      "Background processes can perform tasks without a visible application window.",
      "System services may support networking, updates and other computer functions.",
      "Some applications also run background processes.",
      "Unexpected or suspicious processes may require investigation.",
    ],
    example:
      "Your computer may be checking for updates or managing network connections even when you are not actively interacting with those activities.",
  },
  {
    number: "05",
    title: "How Applications Use Computer Resources",
    description:
      "Running applications depend on computer resources. The operating system coordinates access to these resources.",
    points: [
      "CPU: executes application instructions.",
      "RAM: holds data and instructions needed by running applications.",
      "Storage: holds application files and information.",
      "Network resources: allow applications to communicate with remote systems.",
      "Operating system services: provide controlled access to hardware and other system functions.",
    ],
    example:
      "A browser with many open tabs may use considerable memory and processor resources. The operating system manages these demands while allowing other applications to continue running.",
  },
  {
    number: "06",
    title: "Why Processes Matter in Cybersecurity",
    description:
      "Security professionals examine running processes to understand what is happening on a computer and identify activity that may require investigation.",
    points: [
      "Unusual processes may indicate suspicious software activity.",
      "Unexpected resource consumption may justify investigation.",
      "Unknown applications may need to be identified and verified.",
      "Process activity can provide useful evidence during incident investigation.",
      "A process should not be considered malicious simply because its name is unfamiliar.",
    ],
    example:
      "If a computer suddenly begins using excessive CPU resources and an unfamiliar process appears, an analyst may investigate its location, publisher, behaviour and associated network activity before deciding whether it is suspicious.",
  },
];

const questions = [
  {
    question: "What is an application?",
    options: [
      "A physical computer component",
      "Software designed to help users perform specific tasks",
      "A type of computer memory",
      "A network cable",
    ],
    answer: 1,
    explanation:
      "An application is software designed to help users perform tasks such as browsing, writing documents or managing information.",
  },
  {
    question: "What is the difference between a program and a process?",
    options: [
      "They always mean exactly the same thing.",
      "A program is hardware, while a process is software.",
      "A program is stored software, while a process is an executing instance of a program.",
      "A process is a storage device.",
    ],
    answer: 2,
    explanation:
      "A program contains instructions. When the operating system executes it, a running instance is called a process.",
  },
  {
    question: "Which statement about background processes is correct?",
    options: [
      "They always require a visible application window.",
      "They can perform tasks without direct user interaction.",
      "They cannot use computer resources.",
      "They only exist when a computer is switched off.",
    ],
    answer: 1,
    explanation:
      "Background processes can perform system or application tasks without displaying a window for the user.",
  },
  {
    question: "Which resource is primarily used to hold data and instructions for running applications?",
    options: ["RAM", "Monitor", "Keyboard", "Printer"],
    answer: 0,
    explanation:
      "RAM provides working memory for running applications and processes.",
  },
  {
    question: "An unfamiliar process appears on a computer. What should a security analyst do?",
    options: [
      "Immediately delete it.",
      "Assume it is harmless.",
      "Investigate its identity, location and behaviour.",
      "Switch off every computer on the network.",
    ],
    answer: 2,
    explanation:
      "An unfamiliar process is not automatically malicious. Analysts should gather evidence and investigate its identity and behaviour before taking action.",
  },
];

export default function ApplicationsAndProcessesLessonPage() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = answers.filter((answer) => answer !== -1).length;

  const allAnswered = answeredCount === questions.length;

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  function selectAnswer(questionIndex: number, optionIndex: number) {
    if (submitted) return;

    setAnswers((previous) => {
      const updated = [...previous];
      updated[questionIndex] = optionIndex;
      return updated;
    });
  }

  function resetAssessment() {
    setAnswers(Array(questions.length).fill(-1));
    setSubmitted(false);
  }

  function submitAssessment() {
  if (!allAnswered) return;

  setSubmitted(true);

  if (score >= 4) {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);

      const progress: ModuleProgress = saved
        ? JSON.parse(saved)
        : {};

      const previousScore = progress["06"]?.score ?? 0;

      progress["06"] = {
        completed: true,
        score: Math.max(score, previousScore),
      };

      localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error("Unable to save Lesson 06 progress:", error);
    }
  }
}

  return (
    <AppShell>
      <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl">

          {/* Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Link href="/academy" className="transition hover:text-cyan-400">
              Academy
            </Link>
            <span>/</span>
            <Link href="/academy/foundations" className="transition hover:text-cyan-400">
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
              href="/academy/foundations/computer-systems/modules/01"
              className="transition hover:text-cyan-400"
            >
              Module 01
            </Link>
            <span>/</span>
            <span className="text-cyan-400">Lesson 06</span>
          </div>

          {/* Hero */}
          <section className="relative mb-8 overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] via-[#0c2035] to-[#091522] p-7 sm:p-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Foundation Academy
                </span>
                <span className="text-xs font-medium text-slate-400">
                  COURSE 01 · MODULE 01 · LESSON 06
                </span>
              </div>

              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Computer Systems and Operating Systems
              </p>

              <h1 className="max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Applications and System Processes
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                Understand how applications work, how programs become running
                processes, and how operating systems manage the activities
                happening inside a computer.
              </p>

              <div className="mt-7 flex flex-wrap gap-5 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  Beginner Level
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  6 Learning Sections
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  Knowledge Assessment
                </span>
              </div>
            </div>
          </section>

          {/* Learning objectives */}
          <section className="mb-8 rounded-2xl border border-white/10 bg-[#101f30] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Before you begin
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
              Learning Objectives
            </h2>

            <p className="mt-2 text-sm leading-7 text-slate-400">
              By the end of this lesson, you should be able to:
            </p>

            <div className="mt-6 space-y-4">
              {objectives.map((objective, index) => (
                <div key={objective} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-xs font-bold text-cyan-300">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-7 text-slate-300">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Introduction */}
          <section className="mb-8 rounded-2xl border border-white/10 bg-[#101f30] p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-xl">
                💡
              </span>
              <h2 className="text-xl font-bold text-white">Introduction</h2>
            </div>

            <p className="text-sm leading-8 text-slate-300">
              Every time you open a browser, launch a document editor, play
              music or run a security application, your computer performs
              several activities behind the scenes.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              Applications depend on the operating system to execute their
              instructions and access computer resources. The operating system
              also runs background activities that keep the computer working.
              Understanding these activities is an important foundation for
              anyone entering cybersecurity.
            </p>
          </section>

          {/* Main learning sections */}
          <div className="mb-8 space-y-6">
            {sections.map((section) => (
              <section
                key={section.number}
                className="rounded-2xl border border-white/10 bg-[#101f30] p-6 sm:p-8"
              >
                <div className="mb-5 flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-sm font-bold text-cyan-300">
                    {section.number}
                  </span>

                  <div>
                    <h2 className="text-xl font-bold text-white">
                      {section.title}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {section.description}
                    </p>
                  </div>
                </div>

                <div className="mb-5 space-y-3">
                  {section.points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <p className="text-sm leading-7 text-slate-300">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-cyan-400/10 bg-[#0b1a29] p-5">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Practical Example
                  </p>
                  <p className="text-sm leading-7 text-slate-300">
                    {section.example}
                  </p>
                </div>
              </section>
            ))}
          </div>

          {/* Program vs process comparison */}
          <section className="mb-8 rounded-2xl border border-white/10 bg-[#101f30] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Important distinction
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
              Program vs Process
            </h2>

            <p className="mt-2 text-sm leading-7 text-slate-400">
              These two terms are closely related, but they describe different
              things.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-cyan-400/20 bg-[#0b1a29] p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Program
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">
                  Stored Instructions
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  A program is software containing instructions that can be
                  executed by a computer.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-400/20 bg-[#0b1a29] p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Process
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">
                  Running Instance
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  A process is an executing instance of a program, with its
                  own execution state and resource requirements.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-black/10 p-5">
              <p className="text-sm leading-7 text-slate-300">
                <strong className="text-white">Remember:</strong> Installing
                an application does not mean it is currently running. The
                application becomes an executing process when it is launched.
              </p>
            </div>
          </section>

          {/* Cybersecurity connection */}
          <section className="mb-8 rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-[#101f30] p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-2xl">🛡️</span>
              <h2 className="text-xl font-bold text-white">
                Why This Matters in Cybersecurity
              </h2>
            </div>

            <p className="text-sm leading-8 text-slate-300">
              Cybersecurity professionals examine applications and running
              processes to understand system behaviour and investigate
              suspicious activity.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Identifying unfamiliar running processes.",
                "Investigating unexpected resource consumption.",
                "Understanding application behaviour.",
                "Recognising potentially suspicious background activity.",
                "Gathering evidence during security investigations.",
                "Building a foundation for endpoint monitoring.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/10 p-4"
                >
                  <span className="text-emerald-400">✓</span>
                  <p className="text-sm leading-6 text-slate-300">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-5">
              <p className="text-sm font-semibold text-amber-300">
                Professional Reminder
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                An unfamiliar process is not automatically malware. A
                professional analyst investigates its identity, origin,
                behaviour and supporting evidence before making a decision.
              </p>
            </div>
          </section>

          {/* Knowledge assessment */}
          <section
            id="assessment"
            className="mb-8 rounded-2xl border border-cyan-400/20 bg-[#101f30] p-6 sm:p-8"
          >
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Test your understanding
              </p>

              <h2 className="mt-2 text-2xl font-bold text-white">
                Lesson Assessment
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Answer all five questions to evaluate your understanding of
                applications and system processes.
              </p>
            </div>

            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm text-slate-400">
                Questions answered
              </span>
              <span className="text-sm font-semibold text-cyan-300">
                {answeredCount} / {questions.length}
              </span>
            </div>

            <div className="mb-8 h-2 overflow-hidden rounded-full bg-slate-700/60">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all duration-300"
                style={{
                  width: `${(answeredCount / questions.length) * 100}%`,
                }}
              />
            </div>

            <div className="space-y-8">
              {questions.map((question, questionIndex) => (
                <div
                  key={question.question}
                  className="border-b border-white/10 pb-7 last:border-0 last:pb-0"
                >
                  <div className="mb-4 flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-300">
                      {questionIndex + 1}
                    </span>

                    <h3 className="pt-1 text-base font-semibold leading-7 text-white">
                      {question.question}
                    </h3>
                  </div>

                  <div className="space-y-3 pl-0 sm:pl-11">
                    {question.options.map((option, optionIndex) => {
                      const selected =
                        answers[questionIndex] === optionIndex;
                      const correct = question.answer === optionIndex;

                      let optionStyle =
                        "border-white/10 bg-[#0b1a29] text-slate-300 hover:border-cyan-400/40";

                      if (!submitted && selected) {
                        optionStyle =
                          "border-cyan-400 bg-cyan-400/10 text-white";
                      }

                      if (submitted && correct) {
                        optionStyle =
                          "border-emerald-400/50 bg-emerald-400/10 text-emerald-300";
                      } else if (submitted && selected && !correct) {
                        optionStyle =
                          "border-red-400/50 bg-red-400/10 text-red-300";
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            selectAnswer(questionIndex, optionIndex)
                          }
                          className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${optionStyle} ${
                            submitted ? "cursor-default" : "cursor-pointer"
                          }`}
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 text-xs font-bold">
                            {String.fromCharCode(65 + optionIndex)}
                          </span>

                          <span className="flex-1 leading-6">
                            {option}
                          </span>

                          {submitted && correct && (
                            <span className="font-bold text-emerald-400">
                              ✓
                            </span>
                          )}

                          {submitted && selected && !correct && (
                            <span className="font-bold text-red-400">
                              ✕
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="ml-0 mt-4 rounded-xl border border-white/10 bg-[#0b1a29] p-4 sm:ml-11">
                      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-cyan-400">
                        Explanation
                      </p>

                      <p className="text-sm leading-7 text-slate-300">
                        {question.explanation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!submitted ? (
              <button
                type="button"
                disabled={!allAnswered}
               onClick={submitAssessment}
                className="mt-8 w-full rounded-xl bg-emerald-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400 sm:w-auto"
              >
                Submit Assessment →
              </button>
            ) : (
              <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b1a29] p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Assessment Results
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-4xl font-bold text-white">
                      {score}/{questions.length}
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      {Math.round((score / questions.length) * 100)}% score
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      score >= 4
                        ? "bg-emerald-400/10 text-emerald-400"
                        : "bg-amber-400/10 text-amber-300"
                    }`}
                  >
                    {score >= 4 ? "Good understanding" : "Keep practising"}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {score >= 4
  ? score === 5
    ? "Excellent work! You passed this lesson and demonstrated a strong understanding of applications and system processes."
    : "Well done! You passed this lesson. Review the explanations to strengthen your understanding."
  : "You have not yet reached the passing score of 4/5. Review the lesson sections and explanations, then try again."}
                </p>

                <button
                  type="button"
                  onClick={resetAssessment}
                  className="mt-6 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  Retry Assessment ↻
                </button>
              </div>
            )}
          </section>

          {/* Summary */}
          <section className="mb-8 rounded-2xl border border-white/10 bg-[#101f30] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Key Takeaways
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
              What You Should Remember
            </h2>

            <div className="mt-6 space-y-4">
              {[
                "Applications are software designed to perform specific tasks.",
                "System software provides the environment in which applications operate.",
                "A program is stored software, while a process is an executing instance.",
                "Operating systems run background processes to support system activities.",
                "Applications use CPU, RAM, storage and network resources.",
                "Security analysts investigate suspicious processes using evidence rather than assumptions.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 text-emerald-400">✓</span>
                  <p className="text-sm leading-7 text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Module completion navigation */}
          <div className="flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/05"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:bg-white/10"
            >
              ← Previous Lesson
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/01"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-400"
            >
              Complete Module →
            </Link>
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-slate-500">
            VERIFY CYBER RANGE · Foundation Academy · Learn. Investigate.
            Simulate. Master.
          </p>
        </div>
      </main>
    </AppShell>
  );
}

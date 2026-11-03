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
  "Explain what an operating system is and why computers need one.",
  "Understand how an operating system connects hardware and software.",
  "Identify the major responsibilities of an operating system.",
  "Recognise different categories of operating systems.",
  "Understand the basic relationship between users, applications and system resources.",
];

const sections = [
  {
    number: "01",
    title: "What Is an Operating System?",
    description:
      "An operating system (OS) is the core software that manages a computer's hardware and software resources. It provides the environment in which applications run and allows users to interact with the computer.",
    points: [
      "It acts as an intermediary between the computer's hardware and application software.",
      "It manages resources such as the processor, memory and storage.",
      "It provides an environment for applications to execute.",
      "It helps users interact with the computer.",
    ],
    example:
      "When you switch on a laptop, the operating system loads and prepares the computer for use. It allows you to open applications, save files, connect to networks and interact with the device.",
  },
  {
    number: "02",
    title: "The Operating System as a Bridge",
    description:
      "Applications generally do not communicate directly with every hardware component. The operating system provides services that allow applications to request and use hardware resources.",
    points: [
      "The user interacts with an application.",
      "The application requests a service from the operating system.",
      "The operating system coordinates access to the required hardware.",
      "The hardware performs the requested operation.",
      "The result is returned through the operating system to the application.",
    ],
    example:
      "When you print a document, the application requests printing services. The operating system coordinates communication with the printer so the document can be printed.",
  },
  {
    number: "03",
    title: "Managing Computer Resources",
    description:
      "A computer has limited resources. The operating system coordinates how these resources are used so that multiple applications and users can work efficiently.",
    points: [
      "Processor management: coordinates how programs use CPU time.",
      "Memory management: allocates and manages RAM for running programs.",
      "Storage management: organises how information is stored and retrieved.",
      "Device management: coordinates communication with connected hardware.",
      "Application management: provides the environment in which software runs.",
    ],
    example:
      "You may have a browser, music player and document editor open simultaneously. The operating system coordinates their use of the processor and memory.",
  },
  {
    number: "04",
    title: "Files and Data Organisation",
    description:
      "Operating systems provide ways to organise, store, retrieve and manage information on storage devices.",
    points: [
      "Files contain information such as documents, images and application data.",
      "Folders help organise files into meaningful groups.",
      "File systems define how information is organised on storage devices.",
      "Applications use operating system services to access and save information.",
    ],
    example:
      "When you save a document inside a folder, the operating system coordinates the storage operation and makes the document available when you need it again.",
  },
  {
    number: "05",
    title: "User Interaction",
    description:
      "Operating systems provide interfaces through which people interact with computers.",
    points: [
      "Graphical User Interface (GUI): uses windows, icons, menus and visual controls.",
      "Command-Line Interface (CLI): allows users to interact through typed commands.",
      "Both interfaces provide ways to access operating system functions.",
      "Different operating systems may provide different combinations of interfaces.",
    ],
    example:
      "Opening a folder by double-clicking its icon is a graphical interaction. Accessing the same folder by typing a command in a terminal is a command-line interaction.",
  },
  {
    number: "06",
    title: "Types of Operating Systems",
    description:
      "Operating systems are designed for different devices and computing environments. Their capabilities depend on the purpose for which they are built.",
    points: [
      "Desktop operating systems: designed for personal computers and workstations.",
      "Server operating systems: designed to support services and resources for other computers.",
      "Mobile operating systems: designed for smartphones and tablets.",
      "Embedded operating systems: designed for specialised devices and equipment.",
    ],
    example:
      "A smartphone, a business server and a desktop computer may use different operating systems because their hardware and intended responsibilities are different.",
  },
];

const questions = [
  {
    question: "What is the primary purpose of an operating system?",
    options: [
      "To create computer hardware",
      "To manage hardware and software resources",
      "To replace application software",
      "To provide internet access only",
    ],
    answer: 1,
    explanation:
      "An operating system manages computer resources and provides the environment in which applications run.",
  },
  {
    question:
      "Which statement best describes the relationship between an operating system and hardware?",
    options: [
      "The operating system acts as an intermediary between applications and hardware.",
      "The operating system is a physical computer component.",
      "Applications always control hardware without an operating system.",
      "Hardware does not require resource management.",
    ],
    answer: 0,
    explanation:
      "The operating system coordinates hardware resources and provides services that applications can use.",
  },
  {
    question: "Which resource is primarily managed by memory management?",
    options: ["RAM", "Monitor brightness", "Keyboard layout", "Internet subscription"],
    answer: 0,
    explanation:
      "Memory management coordinates the allocation and use of RAM by running programs.",
  },
  {
    question: "Which interface uses windows, icons and menus?",
    options: [
      "Command-Line Interface",
      "Graphical User Interface",
      "Network Interface",
      "Storage Interface",
    ],
    answer: 1,
    explanation:
      "A Graphical User Interface uses visual elements such as windows, icons, menus and buttons.",
  },
  {
    question: "Which operating system category is designed for smartphones?",
    options: [
      "Server operating system",
      "Embedded operating system only",
      "Mobile operating system",
      "Desktop operating system",
    ],
    answer: 2,
    explanation:
      "Mobile operating systems are designed for smartphones and tablets.",
  },
];

export default function OperatingSystemsLessonPage() {
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const answeredCount = answers.filter((answer) => answer !== -1).length;

  const selectAnswer = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;

    setAnswers((previous) => {
      const updated = [...previous];
      updated[questionIndex] = optionIndex;
      return updated;
    });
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

      const progress: ModuleProgress = saved
        ? JSON.parse(saved)
        : {};

      const previousScore = progress["05"]?.score ?? 0;

      progress["05"] = {
        completed: true,
        score: Math.max(score, previousScore),
      };

      localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error("Unable to save Lesson 05 progress:", error);
    }
  }
};

const allAnswered = answers.every((answer) => answer !== -1);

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
              href="/academy/foundations/computer-systems/modules/01"
              className="transition hover:text-cyan-400"
            >
              Module 01
            </Link>
            <span>/</span>
            <span className="text-cyan-400">Lesson 05</span>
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
                  COURSE 01 · MODULE 01 · LESSON 05
                </span>
              </div>

              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Computer Systems and Operating Systems
              </p>

              <h1 className="max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Operating Systems
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                Discover the software that makes computers usable. Learn how
                operating systems coordinate hardware, manage resources and
                provide the environment for applications to work.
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
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Before you begin
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Learning Objectives
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                By the end of this lesson, you should be able to:
              </p>
            </div>

            <div className="space-y-4">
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
              <h2 className="text-xl font-bold text-white">
                Introduction
              </h2>
            </div>

            <p className="text-sm leading-8 text-slate-300">
              Imagine switching on a computer that has no operating system.
              The hardware may be present, but you would not have the familiar
              environment needed to open applications, organise files or
              interact with the device conveniently.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              The operating system provides that essential environment. It
              coordinates the computer&apos;s resources and helps applications
              communicate with the hardware. Understanding operating systems
              is important in cybersecurity because security professionals
              investigate activity that takes place within these environments.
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

          {/* Cybersecurity connection */}
          <section className="mb-8 rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-[#101f30] p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-2xl">🛡️</span>
              <h2 className="text-xl font-bold text-white">
                Why This Matters in Cybersecurity
              </h2>
            </div>

            <p className="text-sm leading-8 text-slate-300">
              Cybersecurity professionals work with operating systems every
              day. Security events, application activity, user interactions and
              system resources all exist within an operating system
              environment.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Understanding where applications execute.",
                "Recognising the importance of system resources.",
                "Understanding where files and information are organised.",
                "Building the foundation for Windows and Linux security.",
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
                operating systems.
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
                      const selected = answers[questionIndex] === optionIndex;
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

                          <span className="flex-1 leading-6">{option}</span>

                          {submitted && correct && (
                            <span className="font-bold text-emerald-400">
                              ✓
                            </span>
                          )}

                          {submitted && selected && !correct && (
                            <span className="font-bold text-red-400">✕</span>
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
                disabled={answeredCount !== questions.length}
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
    ? "Excellent work! You passed this lesson and demonstrated a strong understanding of RAM and memory."
    : "Well done! You passed this lesson. Review the explanations to strengthen your understanding."
  : "You have not yet reached the passing score of 4/5. Review the lesson material and try again."}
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

          {/* Lesson summary */}
          <section className="mb-8 rounded-2xl border border-white/10 bg-[#101f30] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Key Takeaways
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
              What You Should Remember
            </h2>

            <div className="mt-6 space-y-4">
              {[
                "An operating system manages computer hardware and software resources.",
                "It provides an environment for applications to run.",
                "It coordinates processor, memory, storage and connected devices.",
                "It provides interfaces through which users interact with computers.",
                "Understanding operating systems is an important foundation for cybersecurity.",
              ].map((item, index) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 text-emerald-400">✓</span>
                  <p className="text-sm leading-7 text-slate-300">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Navigation */}
          <div className="flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/04"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:bg-white/10"
            >
              ← Previous Lesson
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/06"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-400"
            >
              Next Lesson: Applications and System.. →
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
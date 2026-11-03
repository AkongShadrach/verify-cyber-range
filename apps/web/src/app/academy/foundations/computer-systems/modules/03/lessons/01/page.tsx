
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
    title: "Understanding Linux",
    paragraphs: [
      "Linux is an operating system platform used to manage computer hardware and software resources. It provides the environment in which applications run, files are organised and users interact with computer systems.",
      "Linux is widely used in servers, enterprise infrastructure, cloud platforms, embedded devices and cybersecurity environments. Its reliability, flexibility and command-line capabilities make it particularly important in professional IT operations.",
      "Unlike an application that performs one specific task, an operating system coordinates the activities of the entire computer system.",
    ],
    points: [
      "Linux is an operating system platform.",
      "It manages hardware and software resources.",
      "It supports applications and system processes.",
      "It is widely used in servers and enterprise environments.",
    ],
  },
  {
    number: "02",
    title: "The Origins and Development of Linux",
    paragraphs: [
      "Linux began in 1991 as a project by Linus Torvalds. It developed into a widely used operating system kernel supported by a large international community of developers.",
      "Linux is closely associated with the open-source software movement. Its source code can be examined, modified and redistributed under the applicable licence terms.",
      "Over time, Linux became an important foundation for servers, supercomputers, cloud infrastructure, mobile platforms and many other computing environments.",
    ],
    points: [
      "Linux development began in 1991.",
      "Linus Torvalds initiated the Linux kernel project.",
      "Linux is developed through collaborative contributions.",
      "Open-source licensing allows permitted inspection and modification.",
    ],
  },
  {
    number: "03",
    title: "The Linux Operating System Environment",
    paragraphs: [
      "A Linux environment contains several components working together. These include the kernel, system utilities, libraries, applications and interfaces through which users interact with the computer.",
      "The kernel is responsible for managing important system resources, including processor time, memory, devices and communication between running processes and hardware.",
      "Other system components provide services and tools that allow users and applications to perform everyday computing activities.",
    ],
    points: [
      "The kernel manages core operating system resources.",
      "System utilities provide essential administrative functions.",
      "Libraries support application operations.",
      "Applications perform user and organizational tasks.",
    ],
  },
  {
    number: "04",
    title: "Understanding the Linux Kernel",
    paragraphs: [
      "The Linux kernel is the central component responsible for coordinating communication between software and computer hardware.",
      "It manages processes, memory, device drivers, filesystems and system calls. When an application requires a system resource, it relies on operating system mechanisms to request that resource.",
      "Understanding the kernel is important because system behaviour, resource usage and certain security events are closely connected to how the operating system manages these activities.",
    ],
    points: [
      "The kernel is the core of the Linux operating system.",
      "It manages memory and process scheduling.",
      "It supports hardware and device interaction.",
      "It provides mechanisms through which applications request system resources.",
    ],
  },
  {
    number: "05",
    title: "The Linux Command-Line Interface",
    paragraphs: [
      "The command-line interface provides a text-based way to interact with a Linux system. Users enter commands into a shell, which interprets those commands and requests the appropriate operations.",
      "The terminal is the interface commonly used to access a shell. Through it, users can navigate directories, examine files, inspect processes and perform administrative tasks.",
      "The command line is especially important in cybersecurity and system administration because it allows analysts to examine system information directly and perform repeatable investigative tasks.",
    ],
    points: [
      "A terminal provides access to a command-line environment.",
      "A shell interprets commands entered by the user.",
      "Commands can inspect and manage system resources.",
      "Command-line skills are important for technical investigations.",
    ],
  },
  {
    number: "06",
    title: "Linux in Cybersecurity Operations",
    paragraphs: [
      "Linux is an important platform in cybersecurity operations. Security teams use Linux systems for infrastructure monitoring, log analysis, security tooling, network administration and incident investigation.",
      "A SOC analyst may encounter Linux servers, authentication records, running processes, system services and network-related activity during an investigation.",
      "Understanding the Linux environment helps analysts recognise normal system behaviour, examine unusual activity and collect relevant information before drawing conclusions.",
    ],
    points: [
      "Linux is widely used in organizational infrastructure.",
      "Security tools and monitoring systems frequently run on Linux.",
      "Analysts may examine processes, services and authentication activity.",
      "System observations should be interpreted in context.",
    ],
  },
];

const questions = [
  {
    question: "What is Linux primarily?",
    options: [
      "A word-processing application",
      "An operating system platform",
      "A web browser",
      "A database management application",
    ],
    answer: 1,
    explanation:
      "Linux is an operating system platform that manages computer hardware and software resources and provides an environment for applications.",
  },
  {
    question: "Who initiated the Linux kernel project in 1991?",
    options: [
      "Bill Gates",
      "Steve Jobs",
      "Linus Torvalds",
      "Tim Berners-Lee",
    ],
    answer: 2,
    explanation:
      "Linus Torvalds initiated the Linux kernel project in 1991. It subsequently developed through contributions from a worldwide developer community.",
  },
  {
    question: "What is the primary responsibility of the Linux kernel?",
    options: [
      "Designing website layouts",
      "Managing core system resources",
      "Creating presentation slides",
      "Sending email messages",
    ],
    answer: 1,
    explanation:
      "The Linux kernel manages essential resources such as memory, processes, hardware interaction and system operations.",
  },
  {
    question: "What is the purpose of a shell in Linux?",
    options: [
      "To physically protect computer hardware",
      "To replace the computer processor",
      "To interpret commands entered by a user",
      "To manufacture storage devices",
    ],
    answer: 2,
    explanation:
      "A shell interprets commands entered by the user and requests the corresponding operations from the operating system.",
  },
  {
    question: "Why is Linux knowledge important to a SOC analyst?",
    options: [
      "It eliminates the need for security investigations",
      "It allows analysts to examine system activity and investigate suspicious behaviour",
      "It automatically proves every security alert is malicious",
      "It prevents all cybersecurity incidents",
    ],
    answer: 1,
    explanation:
      "Linux knowledge helps SOC analysts examine system activity, processes, services and records that may be relevant to security investigations.",
  },
];

export default function IntroductionToLinuxPage() {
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

        const previousScore = progress["01"]?.score ?? 0;

        progress["01"] = {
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
            <Link
              href="/academy/foundations/computer-systems/modules/03"
              className="transition hover:text-cyan-400"
            >
              Module 03
            </Link>
            <span>/</span>
            <span className="text-cyan-400">Lesson 01</span>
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
                  LESSON 01
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Linux Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Introduction to Linux
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand Linux, its architecture, kernel, command-line
                environment and importance in professional cybersecurity
                operations.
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
                "Explain what Linux is and why it is important.",
                "Understand the development and open-source nature of Linux.",
                "Identify the main components of a Linux environment.",
                "Explain the role of the Linux kernel.",
                "Understand the purpose of the terminal and shell.",
                "Recognise how Linux supports cybersecurity operations.",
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
                Explore the Linux environment.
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
              Why Linux knowledge matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Linux systems frequently support organizational servers,
              applications and infrastructure. During an investigation, a SOC
              analyst may need to examine a Linux host, understand its normal
              operation and identify activity that requires further review.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Knowledge of the operating system provides the foundation for
              examining users, permissions, processes, services and logs in
              subsequent lessons. Suspicious activity must always be evaluated
              using appropriate evidence and context.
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
          ? "Excellent work! You demonstrated a strong understanding of Linux fundamentals."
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
              href="/academy/foundations/computer-systems/modules/03"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Back to Module 03
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/03/lessons/02"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Linux Distributions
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

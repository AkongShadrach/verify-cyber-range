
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
    title: "Understanding the Linux Filesystem",
    paragraphs: [
      "The Linux filesystem provides a structured way to organise and access files and directories. Unlike systems that organise storage around separate drive letters, Linux presents its filesystem through a single directory hierarchy.",
      "Every file and directory belongs somewhere within this hierarchy. The structure helps users, applications and system services locate information and access resources.",
      "Understanding this structure is important for system administration and cybersecurity investigations because configuration files, application data, user information and system logs are stored in different locations.",
    ],
    points: [
      "Linux uses a hierarchical filesystem structure.",
      "Files and directories are organised beneath a common root.",
      "Directories group related files and resources.",
      "Filesystem knowledge supports system administration and investigations.",
    ],
  },
  {
    number: "02",
    title: "The Root Directory",
    paragraphs: [
      "The root directory is represented by a forward slash (/). It is the starting point of the Linux filesystem hierarchy, and all other directories and files are located beneath it.",
      "The root directory should not be confused with the root user account. The root directory is a filesystem location, while the root user is an administrative account with extensive privileges.",
      "Important system directories such as /etc, /home, /var, /usr and /tmp are organised beneath the root directory.",
    ],
    points: [
      "The forward slash (/) represents the root directory.",
      "All filesystem paths originate from the root directory.",
      "The root directory is different from the root user account.",
      "Important system directories exist beneath the root.",
    ],
  },
  {
    number: "03",
    title: "Important Linux System Directories",
    paragraphs: [
      "Linux uses standard directories to organise operating system files, applications, configuration information and temporary data.",
      "The /etc directory contains system-wide configuration files. The /var directory stores variable data such as logs and other information that changes during system operation.",
      "The /usr directory contains many user-space applications, libraries and shared resources. The /bin directory provides essential user commands, while /sbin contains important system administration utilities. On many modern distributions, these directories may be linked to locations under /usr.",
      "The /tmp directory is used for temporary files, while /dev provides interfaces to device files.",
    ],
    points: [
      "/etc — system configuration files.",
      "/var — variable data, including many system logs.",
      "/usr — user-space programs, libraries and resources.",
      "/bin and /sbin — essential commands and system utilities.",
      "/tmp — temporary files.",
      "/dev — device interfaces.",
    ],
  },
  {
    number: "04",
    title: "Home Directories and User Data",
    paragraphs: [
      "The /home directory normally contains individual home directories for regular users. For example, a user named analyst may have a home directory at /home/analyst.",
      "A user's home directory commonly stores personal files, documents, downloads and user-specific configuration. The shell may represent the current user's home directory using the tilde character (~).",
      "The root user's home directory is normally /root rather than a directory inside /home. This distinction is useful when examining account activity and user-specific files.",
    ],
    points: [
      "/home contains home directories for regular users.",
      "A user may have a directory such as /home/analyst.",
      "The tilde (~) commonly represents the current user's home directory.",
      "/root is the home directory normally used by the root account.",
    ],
  },
  {
    number: "05",
    title: "Navigating the Filesystem",
    paragraphs: [
      "Linux provides command-line tools for navigating directories and examining files. The pwd command displays the current working directory, while ls lists directory contents.",
      "The cd command changes the current directory. For example, cd /etc moves to the system configuration directory, while cd .. moves to the parent directory.",
      "The ls -la command displays detailed directory information, including hidden entries. Linux hidden filenames commonly begin with a period.",
      "These commands help administrators and analysts explore a system without relying on a graphical interface.",
    ],
    points: [
      "pwd — display the current working directory.",
      "ls — list directory contents.",
      "ls -la — show detailed information, including hidden entries.",
      "cd — change the current directory.",
      "cd .. — move to the parent directory.",
      "A leading period commonly identifies hidden filenames.",
    ],
  },
  {
    number: "06",
    title: "Filesystem Awareness in Security Investigations",
    paragraphs: [
      "A SOC analyst may need to examine filesystem locations while investigating suspicious activity. Configuration files, user directories, application data and system logs can provide important evidence.",
      "For example, examining /var/log may help identify authentication activity or service errors, while reviewing relevant configuration files under /etc may help an analyst understand how a service is configured.",
      "Filesystem locations alone do not prove malicious activity. Analysts must examine timestamps, ownership, permissions, file contents and related events before reaching conclusions.",
    ],
    points: [
      "/var/log commonly contains system and application logs.",
      "/etc contains configuration information that may be relevant to investigations.",
      "Home directories may contain user-related files and activity.",
      "File timestamps and ownership can support investigations.",
      "Evidence should be interpreted alongside other relevant records.",
    ],
  },
];

const questions = [
  {
    question: "What symbol represents the root directory in Linux?",
    options: [".", "~", "/", "\\"],
    answer: 2,
    explanation:
      "The forward slash (/) represents the root directory. It is the starting point of the Linux filesystem hierarchy.",
  },
  {
    question: "Which directory commonly stores system-wide configuration files?",
    options: ["/home", "/etc", "/tmp", "/dev"],
    answer: 1,
    explanation:
      "The /etc directory contains system-wide configuration files used by the operating system and installed services.",
  },
  {
    question: "Where are home directories for regular users normally located?",
    options: ["/var", "/usr", "/home", "/bin"],
    answer: 2,
    explanation:
      "The /home directory normally contains individual home directories for regular users, such as /home/analyst.",
  },
  {
    question: "Which command displays the current working directory?",
    options: ["ls", "pwd", "mkdir", "grep"],
    answer: 1,
    explanation:
      "The pwd command displays the current working directory, helping users identify their current location in the filesystem.",
  },
  {
    question: "Which Linux directory commonly contains system log files?",
    options: ["/var/log", "/home", "/dev", "/bin"],
    answer: 0,
    explanation:
      "The /var/log directory commonly contains system and application logs that can support troubleshooting and security investigations.",
  },
];

export default function LinuxFilesystemPage() {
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

        const previousScore = progress["03"]?.score ?? 0;

        progress["03"] = {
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
            <span className="text-cyan-400">Lesson 03</span>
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
                  LESSON 03
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Linux Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Linux Filesystem Structure
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand how Linux organises files and directories,
                explore important system locations and learn to navigate
                the filesystem using essential commands.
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
                "Explain the hierarchical structure of the Linux filesystem.",
                "Identify the purpose of the root directory.",
                "Recognise important Linux system directories.",
                "Understand home directories and user data locations.",
                "Navigate directories using pwd, ls and cd.",
                "Identify filesystem locations relevant to security investigations.",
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
                Explore the Linux filesystem.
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
              Why filesystem knowledge matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              During a Linux investigation, an analyst may need to examine
              configuration files, user directories, system logs and
              application locations. Knowing where these resources are
              normally stored helps make investigations more efficient.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Unexpected files, unusual locations, suspicious changes and
              unexpected permissions may deserve further investigation.
              However, an unusual file location alone does not prove
              malicious activity. Always examine the surrounding evidence.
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
                    ? "Excellent work! You demonstrated a strong understanding of the Linux filesystem."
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
              href="/academy/foundations/computer-systems/modules/03/lessons/02"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Linux Distributions
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/03/lessons/04"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Linux Users and Groups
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

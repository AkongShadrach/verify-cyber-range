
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
    title: "Understanding Linux File Permissions",
    paragraphs: [
      "Linux uses a permission system to control how users and groups interact with files and directories. Permissions help protect information and prevent unauthorized modification or execution.",
      "The three basic permission types are read, write and execute. These permissions determine what actions an account can perform on a particular resource.",
      "Linux permissions are assigned to three categories: the file owner, the associated group and other users. This structure allows administrators to control access at different levels.",
    ],
    points: [
      "Read (r) — allows reading file contents or listing directory entries.",
      "Write (w) — allows modifying a file or changing directory entries.",
      "Execute (x) — allows executing a file or accessing a directory.",
      "Permissions apply to owner, group and others.",
    ],
  },
  {
    number: "02",
    title: "Understanding Permission Notation",
    paragraphs: [
      "Linux permissions can be displayed using symbolic characters or numerical values. The symbolic representation uses r for read, w for write and x for execute.",
      "When you run ls -l, the permission field displays ten characters. The first character identifies the file type, while the remaining nine characters represent permissions for the owner, group and others.",
      "For example, -rwxr-xr-- describes a regular file whose owner can read, write and execute it, whose group can read and execute it, and whose other users can only read it.",
    ],
    points: [
      "r represents read permission.",
      "w represents write permission.",
      "x represents execute permission.",
      "The first character identifies the file type.",
      "The remaining nine characters represent three permission groups.",
    ],
  },
  {
    number: "03",
    title: "Numeric Permission Values",
    paragraphs: [
      "Linux also represents permissions using numerical values. Read permission has a value of 4, write permission has a value of 2 and execute permission has a value of 1.",
      "These values are added together to create a permission number for each category. For example, 7 represents read, write and execute because 4 + 2 + 1 equals 7.",
      "The permission 755 gives the owner full permissions, while the group and other users receive read and execute permissions. The permission 644 gives the owner read and write permissions while the group and other users receive read-only access.",
    ],
    points: [
      "Read (r) = 4.",
      "Write (w) = 2.",
      "Execute (x) = 1.",
      "7 = read, write and execute.",
      "5 = read and execute.",
      "4 = read only.",
      "755 and 644 are common permission examples.",
    ],
  },
  {
    number: "04",
    title: "File Ownership and Group Ownership",
    paragraphs: [
      "Every Linux file and directory has an associated owner and group. Ownership determines which user and group are evaluated when access permissions are applied.",
      "The ls -l command displays ownership information alongside file permissions. This allows administrators to identify which account owns a resource and which group is associated with it.",
      "The chown command is used to change file ownership and group ownership. Such changes should be performed carefully because incorrect ownership can expose sensitive information or interrupt legitimate system operations.",
    ],
    points: [
      "Files have an associated owner.",
      "Files also have an associated group.",
      "ls -l displays ownership and permission information.",
      "chown changes ownership and group ownership.",
      "Ownership changes should follow approved administrative procedures.",
    ],
  },
  {
    number: "05",
    title: "Managing Permissions with chmod",
    paragraphs: [
      "The chmod command changes file and directory permissions. Administrators can use symbolic notation or numerical notation to define the access rights granted to users.",
      "For example, chmod 755 script.sh gives the owner read, write and execute permissions while the group and other users receive read and execute permissions.",
      "The command chmod 644 report.txt gives the owner read and write permissions while the group and other users receive read-only permissions.",
      "Permissions should follow the principle of least privilege. Users and applications should receive only the access necessary to perform their intended tasks.",
    ],
    points: [
      "chmod changes file and directory permissions.",
      "chmod 755 script.sh assigns 755 permissions.",
      "chmod 644 report.txt assigns 644 permissions.",
      "Symbolic and numeric permission methods are supported.",
      "Avoid granting unnecessary write or execute permissions.",
    ],
  },
  {
    number: "06",
    title: "Linux Permissions in Security Investigations",
    paragraphs: [
      "Incorrect permissions can expose sensitive information, allow unauthorized modification or make it possible to execute files that should not be executable by ordinary users.",
      "During investigations, a SOC analyst may examine permissions on configuration files, scripts, application directories and sensitive data. Unexpected ownership or excessive permissions may require further examination.",
      "For example, a sensitive configuration file that is writable by every user may create a security concern. An executable script in an unexpected location may also deserve investigation.",
      "However, permissions must be interpreted in context. Some files intentionally require broader access, and an unusual permission setting alone does not prove malicious activity.",
    ],
    points: [
      "Excessive permissions can expose sensitive information.",
      "Unexpected ownership may require investigation.",
      "World-writable files can create security risks.",
      "Examine permissions alongside ownership and file location.",
      "Apply least privilege when evaluating access requirements.",
      "Correlate findings with other evidence before reaching conclusions.",
    ],
  },
];

const questions = [
  {
    question: "Which Linux permission allows a user to modify a file?",
    options: ["Read (r)", "Write (w)", "Execute (x)", "None of the above"],
    answer: 1,
    explanation:
      "Write permission (w) allows a user to modify a file. On directories, write permission allows changes to directory entries, subject to other access controls.",
  },
  {
    question: "What numerical value represents read permission?",
    options: ["1", "2", "4", "7"],
    answer: 2,
    explanation:
      "Read permission has a numerical value of 4. Write is 2 and execute is 1.",
  },
  {
    question: "What does the permission 755 represent?",
    options: [
      "Everyone has read and write permissions",
      "The owner has full permissions; group and others have read and execute",
      "Only the owner can read the file",
      "Everyone has execute permission only",
    ],
    answer: 1,
    explanation:
      "755 means the owner receives read, write and execute permissions (7), while group and others receive read and execute permissions (5 each).",
  },
  {
    question: "Which command changes Linux file permissions?",
    options: ["chown", "pwd", "chmod", "whoami"],
    answer: 2,
    explanation:
      "The chmod command changes file and directory permissions. The chown command changes ownership.",
  },
  {
    question: "A sensitive configuration file is writable by every user. What should a SOC analyst do?",
    options: [
      "Assume the file is safe",
      "Immediately delete the file",
      "Ignore the permissions",
      "Investigate the exposure and determine whether the permissions are authorized",
    ],
    answer: 3,
    explanation:
      "A sensitive file writable by every user may create a security risk. The analyst should examine its purpose, ownership, required access and change history before recommending corrective action.",
  },
];

export default function LinuxPermissionsPage() {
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

        const previousScore = progress["05"]?.score ?? 0;

        progress["05"] = {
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
            <span className="text-cyan-400">Lesson 05</span>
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
                  LESSON 05
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Linux Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Linux Permissions
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Learn how Linux controls access through read, write and
                execute permissions, ownership and access management.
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
                "Explain the purpose of Linux file permissions.",
                "Identify read, write and execute permissions.",
                "Interpret symbolic and numerical permission notation.",
                "Understand file and group ownership.",
                "Use chmod and chown appropriately.",
                "Recognise permission-related security risks.",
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
                Explore Linux access permissions.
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
              Why permissions matter to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Linux permissions determine which users and groups can access
              system resources. Excessive permissions may expose sensitive
              information, allow unauthorized changes or create opportunities
              for misuse.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              During investigations, examine file permissions, ownership,
              locations and relevant change records. Use the principle of
              least privilege when evaluating whether access is appropriate.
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
                    ? "Excellent work! You demonstrated a strong understanding of Linux permissions."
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
              href="/academy/foundations/computer-systems/modules/03/lessons/04"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Linux Users and Groups
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/03/lessons/06"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Linux Processes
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

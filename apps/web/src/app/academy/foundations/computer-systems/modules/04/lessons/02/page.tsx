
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
    title: "Understanding File and Resource Permissions",
    paragraphs: [
      "Permissions determine what an account can do with a file, folder or other system resource. They help protect information from unauthorized viewing, modification or deletion.",
      "Operating systems use permission controls to separate user activities and restrict access. A user may be allowed to read a file without being allowed to modify or delete it.",
      "Permissions work together with user accounts and groups to establish who can access organizational resources and what actions they are authorized to perform.",
    ],
    points: [
      "Read permission allows users to view file contents or directory information.",
      "Write permission allows users to modify files or directory contents.",
      "Execute permission allows users to run executable files or access directories.",
      "Permissions restrict unauthorized access to system resources.",
      "Access should reflect the responsibilities of each user.",
    ],
  },
  {
    number: "02",
    title: "Understanding Linux Permissions",
    paragraphs: [
      "Linux uses a permission model based on three categories: the file owner, the associated group and other users. Each category can receive read, write and execute permissions.",
      "When an administrator runs ls -l, Linux displays a permission string alongside the file ownership information. This helps administrators understand how access is configured.",
      "Linux also uses numeric permission values. Read is represented by 4, write by 2 and execute by 1. These values can be combined to establish the permissions assigned to each category.",
    ],
    points: [
      "The file owner is the user associated with the file.",
      "The group represents users assigned to the file's group.",
      "Other refers to users who are neither the owner nor members of the associated group.",
      "Read = 4, Write = 2 and Execute = 1.",
      "The ls -l command displays permissions, ownership and group information.",
      "Permission settings should be interpreted together with file ownership.",
    ],
  },
  {
    number: "03",
    title: "Changing Linux File Permissions",
    paragraphs: [
      "Linux administrators use the chmod command to change file and directory permissions. Permissions can be assigned using numeric values or symbolic notation.",
      "For example, chmod 750 script.sh gives the owner read, write and execute permissions, gives the group read and execute permissions, and gives other users no permissions.",
      "Administrators can also use symbolic notation to make specific changes. The command chmod u+x script.sh adds execute permission for the file owner.",
    ],
    points: [
      "chmod changes file and directory permissions.",
      "chmod 644 report.txt gives the owner read and write access while the group and others receive read access.",
      "chmod 750 script.sh gives the owner full access and the group read and execute access.",
      "chmod u+x script.sh adds execute permission for the owner.",
      "Use ls -l to verify permission changes.",
      "Avoid granting excessive permissions to resolve access problems.",
    ],
  },
  {
    number: "04",
    title: "File Ownership and Administrative Access",
    paragraphs: [
      "Linux files and directories have an owner and an associated group. These ownership details determine which user and group permission rules apply to a resource.",
      "The chown command allows authorized administrators to change file ownership. Administrative privileges may be required when changing ownership of protected system files or resources belonging to another user.",
      "The id and groups commands can help administrators inspect account identity and group membership information.",
    ],
    points: [
      "The owner is the account associated with a file or directory.",
      "The associated group determines which group permissions apply.",
      "chown changes file ownership.",
      "chown analyst:security report.txt changes the owner and group when authorized.",
      "The id command displays user and group identity information.",
      "Elevated privileges should only be used when necessary and authorized.",
    ],
  },
  {
    number: "05",
    title: "Windows Permissions and Access Control",
    paragraphs: [
      "Windows uses access control mechanisms to determine who can access files, folders and other protected resources. NTFS permissions are commonly used to manage access to files and directories.",
      "Windows permissions include Full Control, Modify, Read and Execute, List Folder Contents, Read and Write. These permissions can be assigned to individual users or groups.",
      "Access Control Lists, commonly called ACLs, contain entries that specify which security principals are allowed or denied access to a resource.",
    ],
    points: [
      "Read allows users to view file contents.",
      "Write allows users to create or modify files where authorized.",
      "Modify generally allows reading, writing and deleting resources.",
      "Full Control includes the ability to change permissions and take ownership where authorized.",
      "ACLs define access rules for users and groups.",
      "Windows permissions should be reviewed when access requirements change.",
    ],
  },
  {
    number: "06",
    title: "Least Privilege and Permission Reviews",
    paragraphs: [
      "The principle of least privilege means that users and services should receive only the access necessary to perform their assigned responsibilities.",
      "Excessive permissions increase the potential impact of compromised accounts, accidental changes and insider misuse. Organizations should therefore review access arrangements regularly.",
      "When employees change roles or leave an organization, their permissions should be reviewed and adjusted through approved administrative procedures. Unexpected permission changes may also require investigation.",
    ],
    points: [
      "Avoid using administrator accounts for routine activities.",
      "Remove unnecessary access when responsibilities change.",
      "Review access to sensitive folders and resources.",
      "Investigate unexpected permission and ownership changes.",
      "Review privileged group membership.",
      "Document and authorize administrative permission changes.",
    ],
  },
];

const questions = [
  {
    question: "What is the primary purpose of file and resource permissions?",
    options: [
      "To increase processor performance",
      "To control who can access and perform actions on resources",
      "To automatically remove unused files",
      "To replace user authentication",
    ],
    answer: 1,
    explanation:
      "Permissions control the actions users and groups can perform on files, folders and other protected resources.",
  },
  {
    question: "In Linux permissions, what does the numeric value 4 represent?",
    options: ["Write", "Execute", "Read", "Full Control"],
    answer: 2,
    explanation:
      "Linux numeric permission values are read = 4, write = 2 and execute = 1.",
  },
  {
    question: "Which Linux command changes the permissions of a file?",
    options: ["chmod", "whoami", "pwd", "grep"],
    answer: 0,
    explanation:
      "The chmod command changes file and directory permissions. For example, chmod 750 script.sh applies the specified permission values.",
  },
  {
    question: "What does the Windows NTFS permission Modify generally allow?",
    options: [
      "Only viewing file contents",
      "Reading, writing and deleting resources",
      "Changing the computer's IP address",
      "Creating new user accounts automatically",
    ],
    answer: 1,
    explanation:
      "Modify generally allows a user to read, write and delete resources, subject to the effective permissions and other controls.",
  },
  {
    question: "An employee no longer needs access to a sensitive folder after changing roles. What should an administrator do?",
    options: [
      "Give the employee Full Control",
      "Leave the permissions unchanged permanently",
      "Remove or adjust unnecessary access",
      "Disable permissions for every employee",
    ],
    answer: 2,
    explanation:
      "The principle of least privilege requires access to be adjusted when it is no longer needed for a person's responsibilities.",
  },
];

export default function ManagingPermissionsPage() {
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

        const previousScore = progress["02"]?.score ?? 0;

        progress["02"] = {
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
            <span className="text-cyan-400">Lesson 02</span>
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
                  LESSON 02
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  System Administration Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Managing Permissions
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand how Windows and Linux control access to files,
                folders and system resources. Learn how permissions,
                ownership and the principle of least privilege support
                organizational security.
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
                "Explain the purpose of file and resource permissions.",
                "Understand the Linux permission model.",
                "Recognise how Linux permissions are changed.",
                "Understand file ownership and administrative access.",
                "Explain Windows NTFS permissions and access control.",
                "Apply the principle of least privilege.",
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
                Explore system permission management.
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
              Why permission management matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Excessive permissions can expose sensitive information,
              enable unauthorized modifications or allow compromised
              accounts to access resources beyond their legitimate
              responsibilities. Unexpected permission changes and
              ownership changes may therefore be relevant during
              security investigations.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              During investigations, a SOC analyst may examine file
              permissions, ownership, privileged group membership and
              administrative records to determine whether access changes
              were legitimate. Findings should be interpreted in context
              and supported by relevant evidence.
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
                    ? "Excellent work! You demonstrated a strong understanding of system permission management."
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
              href="/academy/foundations/computer-systems/modules/04/lessons/01"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Managing Users
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/04/lessons/03"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Managing Services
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

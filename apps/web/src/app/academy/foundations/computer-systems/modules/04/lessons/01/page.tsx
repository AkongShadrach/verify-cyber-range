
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
    title: "Understanding User Accounts",
    paragraphs: [
      "A user account represents an identity that allows an individual or service to interact with a computer system. Operating systems use accounts to identify users, manage access and associate activity with a particular identity.",
      "Organizations commonly create separate accounts for employees, administrators, contractors and services. Each account should have a defined purpose and only the access required for its responsibilities.",
      "User accounts help administrators establish accountability. When users perform actions while authenticated, system records can associate those actions with the relevant account.",
    ],
    points: [
      "A user account represents an identity within a computer system.",
      "Accounts allow operating systems to identify users.",
      "Accounts are used to control access to system resources.",
      "Separate accounts support accountability.",
      "Every account should have a legitimate purpose.",
    ],
  },
  {
    number: "02",
    title: "Types of User Accounts",
    paragraphs: [
      "Operating systems support different types of accounts for different responsibilities. A standard user account is generally intended for everyday activities without unrestricted administrative control.",
      "An administrator account has elevated privileges that allow approved changes to system configuration, software and other protected resources. Administrative access should be restricted to trusted individuals who require it.",
      "Service accounts are identities used by applications and system services to perform specific tasks. They should be configured carefully because an unnecessarily privileged service account can create significant security exposure.",
      "Windows and Linux implement account management differently, but both systems use user identities and permissions to control access.",
    ],
    points: [
      "Standard accounts support ordinary user activities.",
      "Administrator accounts have elevated privileges.",
      "Service accounts support applications and system services.",
      "Accounts should be separated according to their responsibilities.",
      "Administrative access should be limited to authorized users.",
    ],
  },
  {
    number: "03",
    title: "Creating and Managing User Accounts",
    paragraphs: [
      "System administrators create user accounts when individuals or approved services require access to organizational resources. Account creation should follow an established process that confirms the identity, authorization and access requirements of the requester.",
      "In Windows, administrators can manage local accounts through Settings, Computer Management and other administrative utilities. PowerShell also provides commands such as New-LocalUser for managing local users.",
      "In Linux, administrators commonly use commands such as useradd to create accounts and usermod to modify account properties. The adduser command is also available on many Linux distributions.",
      "Account creation should include appropriate account names, authentication arrangements, group membership and access permissions. Administrators should avoid creating accounts without a documented operational requirement.",
    ],
    points: [
      "Confirm authorization before creating an account.",
      "Windows provides graphical and PowerShell account management tools.",
      "Linux provides commands such as useradd and usermod.",
      "Assign accounts to appropriate groups.",
      "Document account creation and changes.",
      "Avoid creating unnecessary accounts.",
    ],
  },
  {
    number: "04",
    title: "Managing Users and Groups",
    paragraphs: [
      "Groups allow administrators to organize users according to their roles and responsibilities. Instead of assigning permissions individually to every account, administrators can assign access to a group and manage membership.",
      "Windows uses local groups and directory-based groups to organize users and control access. Linux also supports groups, with account and group information maintained through system account databases.",
      "Linux administrators can use commands such as groups to examine group membership, id to display user and group identity information, and groupadd to create groups.",
      "Group membership must be reviewed carefully. Adding an ordinary user to a privileged group can grant access that the user does not need.",
    ],
    points: [
      "Groups organize accounts according to shared responsibilities.",
      "Group permissions simplify access administration.",
      "Linux groups can be examined using groups and id.",
      "The groupadd command creates a group on Linux systems.",
      "Privileged group membership requires careful review.",
      "Group membership should be reviewed when responsibilities change.",
    ],
  },
  {
    number: "05",
    title: "Account Lifecycle and Access Reviews",
    paragraphs: [
      "User accounts have a lifecycle that begins when access is approved and ends when the account is no longer required. Account management must continue throughout this lifecycle.",
      "When an employee joins an organization, an account may be created with permissions appropriate to the employee's role. When responsibilities change, access should be reviewed and updated.",
      "When an employee leaves an organization, access should be disabled or removed according to organizational procedures. Accounts belonging to contractors and temporary personnel should also have appropriate review dates.",
      "Inactive accounts, forgotten accounts and accounts belonging to former employees can become security risks if they remain enabled without a legitimate reason.",
    ],
    points: [
      "Account creation should follow an approval process.",
      "Access should change when job responsibilities change.",
      "Departing users should lose access through approved procedures.",
      "Inactive accounts should be reviewed.",
      "Temporary accounts should have appropriate expiry or review arrangements.",
      "Account lifecycle activities should be documented.",
    ],
  },
  {
    number: "06",
    title: "User Account Security and Monitoring",
    paragraphs: [
      "User accounts are important security boundaries. Compromised or poorly managed accounts can provide unauthorized access to organizational systems and information.",
      "Administrators and security teams should monitor account creation, account disabling, password changes, group membership changes and privilege assignments. Unexpected account activity may require further investigation.",
      "Shared accounts reduce accountability because multiple individuals may use the same identity. Where possible, individuals should have separate accounts so that their actions can be attributed appropriately.",
      "Account monitoring must consider context. A new account or group membership change may be legitimate when performed through an approved process. The presence of an administrative event alone does not prove malicious activity.",
    ],
    points: [
      "Monitor account creation and modification.",
      "Review unexpected group membership changes.",
      "Investigate unusual privilege assignments.",
      "Avoid shared accounts where individual identities are practical.",
      "Correlate account activity with authorization records.",
      "Preserve relevant records when investigating suspicious changes.",
    ],
  },
];

const questions = [
  {
    question: "What is the primary purpose of a user account?",
    options: [
      "To increase processor performance",
      "To represent an identity and control access to system resources",
      "To replace the operating system",
      "To automatically remove security threats",
    ],
    answer: 1,
    explanation:
      "A user account represents an identity within a computer system. It allows the operating system to identify users, manage access and associate activities with an account.",
  },
  {
    question: "Which account type normally has elevated privileges for approved system administration?",
    options: [
      "Guest account",
      "Standard user account",
      "Administrator account",
      "Temporary browser account",
    ],
    answer: 2,
    explanation:
      "An administrator account has elevated privileges that allow approved changes to system configuration and protected resources. These privileges should be restricted.",
  },
  {
    question: "Which Linux command can be used to create a new user account?",
    options: ["useradd", "pwd", "grep", "journalctl"],
    answer: 0,
    explanation:
      "The useradd command is used to create user accounts on Linux systems. Its available options and default behaviour can vary by distribution.",
  },
  {
    question: "Why do administrators organize users into groups?",
    options: [
      "To eliminate the need for authentication",
      "To make every user an administrator",
      "To prevent all system logging",
      "To simplify the assignment and management of permissions",
    ],
    answer: 3,
    explanation:
      "Groups allow administrators to assign access according to shared responsibilities instead of managing every permission individually for every user.",
  },
  {
    question: "An employee leaves an organization, but their account remains active. What should the security team do?",
    options: [
      "Ignore the account if it has not been used recently",
      "Review the account and ensure access is disabled or removed through approved procedures",
      "Give the account administrator privileges",
      "Share the account with another employee",
    ],
    answer: 1,
    explanation:
      "Accounts belonging to departing employees should be disabled or removed through approved procedures. Unnecessary active accounts can create opportunities for unauthorized access.",
  },
];

export default function ManagingUsersPage() {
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
            <span className="text-cyan-400">Lesson 01</span>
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
                  LESSON 01
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  System Administration Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Managing Users
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand how Windows and Linux user accounts are created,
                organized, managed and secured. Learn how account
                administration supports access control and accountability
                within organizational systems.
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
                "Explain the purpose of user accounts.",
                "Differentiate standard, administrator and service accounts.",
                "Understand how accounts are created and managed.",
                "Explain how groups organize users and permissions.",
                "Understand the user account lifecycle.",
                "Recognise security risks associated with account management.",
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
                Explore user account administration.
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
              Why user management matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              User accounts are central to organizational security.
              Unauthorized account creation, unexpected privilege
              assignments, unusual group membership changes and
              accounts that remain active after employees leave can
              expose systems to unauthorized access.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              During investigations, a SOC analyst may examine account
              activity, administrative records and authorization
              information to determine whether a change was legitimate.
              Findings should be interpreted in context and supported
              by relevant evidence.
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
                    ? "Excellent work! You demonstrated a strong understanding of user account administration."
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
              Previous: Linux Fundamentals
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/04/lessons/02"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Managing Permissions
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

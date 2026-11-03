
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
    title: "Understanding Linux User Accounts",
    paragraphs: [
      "Linux is a multi-user operating system. This means several users can have accounts on the same system, each with an identity and permissions that determine which resources they can access.",
      "A user account provides an identity through which a person or process interacts with the operating system. User accounts help administrators control access, assign ownership and maintain accountability.",
      "Linux systems also use service accounts for applications and background services. These accounts allow services to operate with specific permissions without requiring them to use a regular human administrator account.",
    ],
    points: [
      "Linux supports multiple user accounts.",
      "Each account has an identity on the system.",
      "User accounts help control access to resources.",
      "Service accounts support applications and background services.",
    ],
  },
  {
    number: "02",
    title: "User Identification and UID",
    paragraphs: [
      "Linux identifies users internally through numerical User Identifiers, commonly called UIDs. A username is the human-readable identity, while the UID is the numerical identifier used by the operating system.",
      "The UID 0 is associated with the root account, which has extensive administrative privileges. Regular users generally have different UID values, while system accounts may use ranges defined by the distribution.",
      "The id command displays a user's UID, primary group and supplementary group memberships. The whoami command displays the effective username associated with the current shell context.",
    ],
    points: [
      "UID means User Identifier.",
      "UID 0 belongs to the root account.",
      "Usernames provide readable account identities.",
      "The id command displays user and group identity information.",
      "The whoami command displays the effective username.",
    ],
  },
  {
    number: "03",
    title: "Linux Groups and Membership",
    paragraphs: [
      "Groups allow administrators to assign permissions to collections of users instead of managing access separately for every individual account.",
      "Every Linux user has a primary group. Users may also belong to supplementary groups that provide additional access to files, directories and other resources.",
      "For example, an organization may create a group for its security team. Approved team members can then receive access to shared resources through their group membership.",
      "Group membership should be reviewed regularly because unnecessary memberships can give users access beyond their job responsibilities.",
    ],
    points: [
      "Groups organise users for access management.",
      "Each user has a primary group.",
      "Users may belong to additional supplementary groups.",
      "Group membership can provide access to shared resources.",
      "Unnecessary group memberships can increase security risk.",
    ],
  },
  {
    number: "04",
    title: "Important User and Group Information Files",
    paragraphs: [
      "Linux stores important account and group information in standard system files. These files help the operating system manage identities and group memberships.",
      "The /etc/passwd file contains user account information such as usernames, UIDs, primary group IDs, home directories and login shells. Despite its name, modern systems generally do not store actual password hashes in this file.",
      "The /etc/shadow file stores password-related information and is normally restricted to privileged access. The /etc/group file contains group definitions and membership information.",
      "These files are important during system administration and security investigations. Their contents should be examined carefully and accessed only with appropriate authorization.",
    ],
    points: [
      "/etc/passwd — user account information.",
      "/etc/shadow — protected password-related information.",
      "/etc/group — group definitions and membership information.",
      "Modern systems normally keep password hashes out of /etc/passwd.",
      "Access to sensitive account files should be restricted.",
    ],
  },
  {
    number: "05",
    title: "Inspecting Users and Groups",
    paragraphs: [
      "Linux provides commands that help administrators inspect user identities, group memberships and account information.",
      "The id command displays a user's UID, primary group and supplementary groups. The groups command displays the groups associated with a user.",
      "The getent passwd command retrieves user account entries through the system's configured account databases. Similarly, getent group retrieves group information.",
      "The /etc/passwd and /etc/group files can also be inspected using appropriate read-only commands. Administrative changes should be performed carefully and through approved procedures.",
    ],
    points: [
      "id — display UID and group identity information.",
      "whoami — display the effective username.",
      "groups — display group memberships.",
      "getent passwd — retrieve user account entries.",
      "getent group — retrieve group entries.",
      "Use authorized and appropriate inspection methods.",
    ],
  },
  {
    number: "06",
    title: "User and Group Analysis in Security Investigations",
    paragraphs: [
      "SOC analysts may investigate unusual account creation, unexpected group membership changes, unfamiliar service accounts or suspicious use of privileged identities.",
      "An unexpected user account may require investigation, particularly if it was created near the time of a security incident. Similarly, a regular user unexpectedly added to an administrative group may indicate a configuration problem or possible privilege escalation.",
      "Analysts should correlate account information with authentication logs, system events, change records and other available evidence before reaching conclusions.",
      "A legitimate administrative change may explain an unusual account or group membership. Investigation should therefore consider authorization, timing, ownership and business context.",
    ],
    points: [
      "Identify unfamiliar or unexpected user accounts.",
      "Review changes to privileged group membership.",
      "Investigate unexpected service accounts.",
      "Correlate account changes with authentication and system logs.",
      "Verify whether changes were authorized.",
      "Do not treat an unusual account as proof of compromise without supporting evidence.",
    ],
  },
];

const questions = [
  {
    question: "What does UID mean in Linux?",
    options: [
      "Universal Internet Directory",
      "User Identifier",
      "Unified Installation Device",
      "User Information Database",
    ],
    answer: 1,
    explanation:
      "UID means User Identifier. Linux uses numerical UIDs to identify accounts internally, while usernames provide readable account names.",
  },
  {
    question: "Which UID is associated with the root account?",
    options: ["UID 1000", "UID 500", "UID 0", "UID 9999"],
    answer: 2,
    explanation:
      "UID 0 is associated with the root account, which has extensive administrative privileges on a Linux system.",
  },
  {
    question: "What is the primary purpose of Linux groups?",
    options: [
      "To replace all user accounts",
      "To automatically encrypt every file",
      "To organise users and manage shared access permissions",
      "To manage network connections",
    ],
    answer: 2,
    explanation:
      "Groups allow administrators to manage access for collections of users rather than assigning every permission individually.",
  },
  {
    question: "Which file contains Linux user account information?",
    options: ["/etc/passwd", "/etc/network", "/var/log", "/home/users"],
    answer: 0,
    explanation:
      "The /etc/passwd file contains user account information, including usernames, UIDs, primary group IDs, home directories and login shells.",
  },
  {
    question: "A regular user has unexpectedly been added to an administrative group. What should a SOC analyst do?",
    options: [
      "Immediately assume the system is compromised",
      "Ignore the change",
      "Delete every user account",
      "Investigate the change and correlate it with authorization records and system logs",
    ],
    answer: 3,
    explanation:
      "Unexpected privileged group membership should be investigated. Analysts should examine who made the change, when it occurred and whether it was authorized, while correlating available evidence.",
  },
];

export default function LinuxUsersGroupsPage() {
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

        const previousScore = progress["04"]?.score ?? 0;

        progress["04"] = {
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
            <span className="text-cyan-400">Lesson 04</span>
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
                  LESSON 04
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Linux Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Linux Users and Groups
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand Linux user accounts, user identification,
                group membership and how account information supports
                system administration and security investigations.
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
                "Explain the purpose of Linux user accounts.",
                "Understand UIDs and the root account.",
                "Explain primary and supplementary groups.",
                "Identify important user and group information files.",
                "Use commands to inspect user and group information.",
                "Recognise suspicious account and group changes during investigations.",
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
                Explore Linux identity management.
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
              Why account management matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              User and group information helps analysts understand who
              can access a Linux system and which privileges they possess.
              Unexpected account creation or administrative group membership
              changes may indicate a security concern.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              During investigations, correlate account information with
              authentication logs, system activity and approved change
              records. This helps distinguish legitimate administration
              from suspicious account activity.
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
                    ? "Excellent work! You demonstrated a strong understanding of Linux users and groups."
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
              href="/academy/foundations/computer-systems/modules/03/lessons/03"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Linux Filesystem Structure
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/03/lessons/05"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Linux Permissions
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

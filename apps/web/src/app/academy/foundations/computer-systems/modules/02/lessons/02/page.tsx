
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

const sections = [
  {
    number: "01",
    title: "Introduction to Windows User Accounts",
    paragraphs: [
      "A Windows user account represents an identity that allows an individual or service to interact with a computer. Accounts help Windows determine who is accessing the system and what resources that identity is permitted to use.",
      "When someone signs in, Windows uses the account identity and its associated security information to establish an authenticated session. The permissions associated with that identity influence what the user can access and which actions they can perform.",
      "In an organisation, user accounts are important for accountability. They help administrators manage access and allow security teams to investigate which account performed a particular activity."
    ],
    points: [
      "Identifies a user or account identity",
      "Supports authentication and sign-in",
      "Helps control access to resources",
      "Supports accountability and auditing"
    ]
  },
  {
    number: "02",
    title: "Local User Accounts",
    paragraphs: [
      "A local user account is created and managed on an individual Windows computer. Its account information is maintained locally rather than being dependent on a Microsoft account for sign-in.",
      "Local accounts are commonly used on standalone computers and can also be used in organisational environments where local account management is appropriate.",
      "A local account can have its own username, password and assigned permissions. Administrators should manage these accounts carefully, particularly on computers shared by multiple people."
    ],
    points: [
      "Created on an individual computer",
      "Managed locally on that device",
      "Can have standard or administrative privileges",
      "Should be protected with appropriate credentials"
    ]
  },
  {
    number: "03",
    title: "Microsoft Accounts",
    paragraphs: [
      "A Microsoft account is an online identity provided by Microsoft. It can be used to sign in to supported Windows environments and access compatible Microsoft services.",
      "Depending on the configuration and services being used, a Microsoft account can support synchronisation of certain settings and integration with Microsoft services.",
      "A Microsoft account is different from a local account because its identity is associated with Microsoft's online account system. The distinction matters when examining how a user authenticates and manages access."
    ],
    points: [
      "Associated with Microsoft's online account system",
      "Can be used with supported Windows sign-in experiences",
      "Provides access to compatible Microsoft services",
      "May support synchronisation of selected settings"
    ]
  },
  {
    number: "04",
    title: "Standard User Accounts",
    paragraphs: [
      "A standard user account is designed for everyday computer use without automatically granting full administrative control over the operating system.",
      "Standard users can perform permitted activities such as running applications, creating personal files and changing settings within the boundaries of their assigned permissions.",
      "When an operation requires elevated privileges, Windows may request administrator approval or credentials through User Account Control, depending on the action and system configuration.",
      "Using standard accounts for routine activities helps reduce the risk associated with unnecessary administrative access."
    ],
    points: [
      "Designed for everyday activities",
      "Has restricted administrative capabilities",
      "Can access resources permitted by its permissions",
      "Supports the principle of least privilege"
    ]
  },
  {
    number: "05",
    title: "User Account Management",
    paragraphs: [
      "Windows provides tools for creating, modifying and managing user accounts. These tools allow authorised administrators to manage identities and control access to a computer.",
      "Account management activities can include creating accounts, changing passwords, disabling accounts and reviewing account membership or privileges.",
      "In an organisational environment, account management should follow established procedures. When an employee leaves an organisation or no longer requires access, their account should be reviewed and handled according to the organisation's access management policy.",
      "Administrators should avoid sharing accounts because individual accounts make it easier to associate actions with the responsible identity."
    ],
    points: [
      "Create and configure user accounts",
      "Review account permissions",
      "Disable accounts that should no longer be used",
      "Manage credentials securely",
      "Maintain individual accountability"
    ]
  },
  {
    number: "06",
    title: "User Accounts in Cybersecurity Investigations",
    paragraphs: [
      "User account information is valuable during security investigations. Analysts may need to establish which account was used to access a computer, whether the account had administrative privileges and whether its activity was expected.",
      "For example, an account that normally performs routine office work may suddenly be associated with unusual administrative activity. This observation may justify further investigation, but it does not independently prove that the account has been compromised.",
      "An analyst should examine relevant logs, account permissions, sign-in context and other available evidence before reaching a conclusion.",
      "Understanding user accounts provides the foundation for the next lesson on administrative privileges."
    ],
    points: [
      "Identify the account associated with an activity",
      "Understand the account's assigned permissions",
      "Review unexpected account activity",
      "Investigate possible unauthorised access",
      "Use supporting evidence before drawing conclusions"
    ]
  }
];

const questions = [
  {
    question: "What is the primary purpose of a Windows user account?",
    options: [
      "To increase the computer's processing speed",
      "To identify a user and help control access to system resources",
      "To replace the Windows operating system",
      "To automatically remove malicious software"
    ],
    answer: 1,
    explanation: "A Windows user account represents an identity. It helps the operating system authenticate users and determine which resources and actions they are permitted to access."
  },
  {
    question: "Where is a local Windows user account primarily managed?",
    options: [
      "On the individual computer",
      "Only on Microsoft's online servers",
      "Inside the computer's web browser",
      "On an unrelated external website"
    ],
    answer: 0,
    explanation: "A local account is created and managed on an individual Windows computer. Its identity is maintained locally on that device."
  },
  {
    question: "What distinguishes a Microsoft account from a local account?",
    options: [
      "A Microsoft account cannot be used to sign in",
      "A Microsoft account is associated with Microsoft's online account system",
      "A Microsoft account always has administrator privileges",
      "A Microsoft account does not require authentication"
    ],
    answer: 1,
    explanation: "A Microsoft account is an online identity associated with Microsoft's account system and compatible services. A local account is managed on the individual computer."
  },
  {
    question: "Why are standard user accounts recommended for everyday activities?",
    options: [
      "They prevent users from running any applications",
      "They automatically encrypt every file",
      "They reduce unnecessary administrative privileges",
      "They remove the need for passwords"
    ],
    answer: 2,
    explanation: "Standard accounts restrict routine access to administrative capabilities. This supports least privilege and reduces the risks associated with unnecessary elevated access."
  },
  {
    question: "During an investigation, an account performs an unusual administrative action. What should the analyst do?",
    options: [
      "Immediately conclude that the account is malicious",
      "Delete the account without collecting evidence",
      "Ignore the activity because the account is registered",
      "Review account permissions, logs and surrounding activity"
    ],
    answer: 3,
    explanation: "Unusual activity requires investigation. Analysts should review permissions, relevant logs and surrounding context before determining whether the activity is authorised or suspicious."
  }
];

export default function WindowsUserAccountsLesson() {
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

  const answeredCount = answers.filter((answer) => answer !== -1).length;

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
        const previousScore = progress["02"]?.score ?? 0;

        progress["02"] = {
          completed: true,
          score: Math.max(score, previousScore)
        };

        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Unable to save Lesson 02 progress:", error);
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
            <span className="text-cyan-400">Lesson 02</span>
          </nav>

          {/* Header */}
          <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] to-[#0b1526] p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                MODULE 02
              </span>
              <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                LESSON 02
              </span>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              Windows Operating Systems
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Windows User Accounts
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
              Explore Windows user identities, local and Microsoft accounts,
              standard user access and the importance of account management
              in a secure computing environment.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                ["06", "Learning sections"],
                ["05", "Assessment questions"],
                ["04/05", "Passing score"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="mt-1 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Objectives */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Learning Objectives
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
              By the end of this lesson, you should be able to:
            </h2>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                "Explain the purpose of Windows user accounts.",
                "Distinguish local accounts from Microsoft accounts.",
                "Understand standard user accounts.",
                "Explain basic account management activities.",
                "Understand why individual user identities matter.",
                "Recognise account-related security concerns."
              ].map((objective) => (
                <li key={objective} className="flex gap-3 text-sm leading-7 text-slate-300">
                  <span className="mt-1 text-cyan-400">✓</span>
                  {objective}
                </li>
              ))}
            </ul>
          </section>

          {/* Lesson Content */}
          <section className="space-y-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-cyan-400">
                Lesson Content
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Understanding Windows user identities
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
                  {section.paragraphs.map((paragraph, index) => (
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

          {/* Professional Insight */}
          <section className="rounded-2xl border border-blue-500/20 bg-[#0c192c] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Cybersecurity Perspective
            </p>

            <h2 className="mt-3 text-xl font-bold text-white">
              Think like a security analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              Imagine a workstation used by several employees. An account
              that belongs to a former employee is still active and can
              access company resources. This creates a potential access
              control concern.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              An analyst or administrator should establish whether the
              account is still authorised, review its permissions and
              follow the organisation's account management procedures.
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
                    <p className={`text-sm font-bold ${
                      answers[questionIndex] === question.answer
                        ? "text-emerald-400"
                        : "text-amber-400"
                    }`}>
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
                    {answeredCount} of 5 questions answered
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
                    ? "Excellent work! You demonstrated a strong understanding of Windows user accounts."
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

          {/* Navigation */}
          <section className="flex flex-col justify-between gap-4 border-y border-slate-800 py-7 sm:flex-row sm:items-center">
            <Link
              href="/academy/foundations/computer-systems/modules/02/lessons/01"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ← Previous: Windows Architecture
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/02/lessons/03"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Administrative Privileges →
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

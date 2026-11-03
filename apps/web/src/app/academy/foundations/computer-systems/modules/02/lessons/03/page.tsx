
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
    title: "Understanding Administrative Privileges",
    paragraphs: [
      "Administrative privileges are elevated permissions that allow an authorised user to perform tasks that affect the configuration, security and operation of a computer.",
      "On Windows systems, administrators may be permitted to install software, modify system settings, manage user accounts, configure security controls and perform other privileged operations.",
      "These capabilities are necessary for system administration, but they must be controlled carefully because administrative access can also be misused."
    ],
    points: [
      "Manage important system configurations",
      "Install and remove authorised software",
      "Create and manage user accounts",
      "Configure security settings",
      "Perform privileged maintenance activities"
    ]
  },
  {
    number: "02",
    title: "Standard Users Versus Administrators",
    paragraphs: [
      "Windows distinguishes between standard user access and administrative access. A standard user can perform ordinary permitted activities without automatically receiving unrestricted control over the computer.",
      "An administrator account has broader permissions. Depending on the system configuration, an administrator can perform operations that affect other users and important operating system components.",
      "The distinction is important because routine activities do not normally require the highest level of access. Users should operate with only the permissions necessary for their responsibilities."
    ],
    points: [
      "Standard users have restricted permissions",
      "Administrators can perform elevated operations",
      "Permissions determine which actions are allowed",
      "Different accounts can have different responsibilities",
      "Administrative access should be controlled"
    ]
  },
  {
    number: "03",
    title: "User Account Control (UAC)",
    paragraphs: [
      "User Account Control, commonly called UAC, is a Windows security feature designed to help prevent unauthorised changes to the computer.",
      "When an action requires elevated privileges, UAC can display a prompt requesting approval or administrator credentials, depending on the account type and system configuration.",
      "For example, installing certain applications or changing protected system settings may require elevation.",
      "UAC does not guarantee that every harmful action will be prevented. It is one layer of protection within a broader security approach."
    ],
    points: [
      "Helps control elevation of privileges",
      "Can request administrator approval",
      "May request administrator credentials",
      "Helps prevent unintended system changes",
      "Works alongside other security controls"
    ]
  },
  {
    number: "04",
    title: "The Principle of Least Privilege",
    paragraphs: [
      "The principle of least privilege means giving users, applications and services only the permissions necessary to perform their legitimate tasks.",
      "For example, an employee whose responsibility is preparing reports may need access to business documents but may not need permission to install software or modify operating system security settings.",
      "Applying least privilege reduces the number of accounts and applications that can make sensitive changes.",
      "It also limits the potential damage if an account is compromised or an application behaves maliciously."
    ],
    points: [
      "Grant only necessary permissions",
      "Avoid unnecessary administrator access",
      "Review privileges regularly",
      "Remove permissions that are no longer required",
      "Limit the potential impact of compromised accounts"
    ]
  },
  {
    number: "05",
    title: "Risks of Excessive Administrative Access",
    paragraphs: [
      "Excessive administrative access creates unnecessary security exposure. If an attacker compromises an account with elevated permissions, the attacker may be able to make more extensive changes than would be possible through a restricted account.",
      "Malware running with elevated privileges may also gain greater ability to modify system settings, interfere with security controls or access protected resources.",
      "This is why organisations should carefully assign administrative permissions, protect privileged credentials and monitor sensitive administrative activity.",
      "Administrative access should never be granted simply because it is convenient."
    ],
    points: [
      "Greater impact if an account is compromised",
      "Increased potential for unauthorised system changes",
      "Possible interference with security controls",
      "Greater exposure of protected resources",
      "Need for privileged account monitoring"
    ]
  },
  {
    number: "06",
    title: "Administrative Privileges in Security Investigations",
    paragraphs: [
      "When investigating suspicious Windows activity, a cybersecurity analyst should determine whether the affected account had administrative privileges and whether the observed actions were authorised.",
      "For example, an ordinary employee account suddenly performing unexpected privileged operations may deserve further investigation.",
      "The analyst should examine the account identity, relevant event records, timing, system context and available evidence before reaching a conclusion.",
      "An administrative action is not automatically malicious. System administrators routinely perform legitimate privileged operations. Context and evidence are essential."
    ],
    points: [
      "Identify accounts performing privileged actions",
      "Review unexpected permission changes",
      "Examine relevant security records",
      "Establish whether activity was authorised",
      "Preserve evidence and document findings"
    ]
  }
];

const questions = [
  {
    question: "What are administrative privileges?",
    options: [
      "Permissions that only allow users to view photographs",
      "Elevated permissions for managing important system operations",
      "A method of increasing internet speed",
      "A type of computer hardware"
    ],
    answer: 1,
    explanation:
      "Administrative privileges provide elevated permissions that allow authorised users to perform important system operations, such as managing accounts, installing software and changing protected settings."
  },
  {
    question: "What is a major difference between a standard user and an administrator?",
    options: [
      "A standard user always has more permissions",
      "An administrator has broader permissions to perform privileged operations",
      "Administrators cannot install software",
      "Standard users do not have user accounts"
    ],
    answer: 1,
    explanation:
      "Administrators have broader permissions for system management. Standard users have more restricted permissions intended to support ordinary activities."
  },
  {
    question: "What is the purpose of User Account Control (UAC)?",
    options: [
      "To increase processor performance",
      "To automatically remove every virus",
      "To help control elevation when an action requires administrative privileges",
      "To create a new Windows account every day"
    ],
    answer: 2,
    explanation:
      "UAC helps control privileged operations by requesting approval or administrator credentials when an action requires elevation, depending on system configuration."
  },
  {
    question: "What does the principle of least privilege mean?",
    options: [
      "Give every employee administrator access",
      "Give users and applications only the permissions they need",
      "Disable all user accounts",
      "Allow applications to change any system setting"
    ],
    answer: 1,
    explanation:
      "Least privilege means limiting permissions to what is necessary for legitimate tasks. This reduces unnecessary access and limits potential damage if an account or application is compromised."
  },
  {
    question: "An ordinary employee account unexpectedly performs a privileged system change. What should a security analyst do?",
    options: [
      "Immediately assume the employee is responsible for an attack",
      "Ignore the event because Windows allowed it",
      "Delete all system logs",
      "Investigate the account, permissions, event records and surrounding activity"
    ],
    answer: 3,
    explanation:
      "Unexpected privileged activity should be investigated using available evidence. The analyst must establish whether the action was authorised and understand its surrounding context before making a conclusion."
  }
];

export default function AdministrativePrivilegesLesson() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = answers.every((answer) => answer !== -1);

  const answeredCount = answers.filter(
    (answer) => answer !== -1
  ).length;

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
        const previousScore = progress["03"]?.score ?? 0;

        progress["03"] = {
          completed: true,
          score: Math.max(score, previousScore)
        };

        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Unable to save Lesson 03 progress:", error);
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
            <span className="text-cyan-400">Lesson 03</span>
          </nav>

          {/* Lesson Header */}
          <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] to-[#0b1526] p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                MODULE 02
              </span>
              <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                LESSON 03
              </span>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              Windows Operating Systems
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Administrative Privileges
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
              Understand Windows administrative access, elevated permissions,
              User Account Control and the security importance of applying
              the principle of least privilege.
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

          {/* Learning Objectives */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Learning Objectives
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
              By the end of this lesson, you should be able to:
            </h2>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                "Explain the meaning of administrative privileges.",
                "Distinguish standard users from administrators.",
                "Explain the purpose of User Account Control.",
                "Understand the principle of least privilege.",
                "Recognise risks associated with excessive privileges.",
                "Investigate suspicious privileged account activity."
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
                Understanding administrative access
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

          {/* Cybersecurity Perspective */}
          <section className="rounded-2xl border border-blue-500/20 bg-[#0c192c] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Cybersecurity Perspective
            </p>

            <h2 className="mt-3 text-xl font-bold text-white">
              Think like a security analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              Imagine that an employee who normally uses a standard account
              suddenly performs a system-level configuration change.
              The organisation's security team needs to establish how the
              action was performed and whether the access was authorised.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              The investigation may involve reviewing the account's
              permissions, relevant security events, approval procedures
              and surrounding system activity. The objective is to establish
              what happened using evidence rather than assumptions.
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
                    ? "Excellent work! You demonstrated a strong understanding of Windows administrative privileges."
                    : score >= 4
                      ? "Well done! You passed this assessment. Review the explanations to strengthen your knowledge."
                      : "You have not reached the passing score yet. Review the lesson content and explanations, then try again. You need at least 4 out of 5."}
                </p>

                <div className="mt-6">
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

          {/* Lesson Navigation */}
          <section className="flex flex-col justify-between gap-4 border-y border-slate-800 py-7 sm:flex-row sm:items-center">
            <Link
              href="/academy/foundations/computer-systems/modules/02/lessons/02"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ← Previous: Windows User Accounts
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/02/lessons/04"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Windows Services →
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

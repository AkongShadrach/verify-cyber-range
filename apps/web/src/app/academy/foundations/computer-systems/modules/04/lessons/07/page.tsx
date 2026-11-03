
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
    title: "Understanding Administrative Activity",
    paragraphs: [
      "Administrative activity refers to actions performed to configure, manage, maintain and control computer systems. These activities may be carried out by system administrators, IT support personnel, security teams or authorised automated processes.",
      "Examples include creating user accounts, changing permissions, installing software, restarting services, modifying system configurations and reviewing system logs.",
      "Administrative activity is important to cybersecurity because privileged actions can affect the confidentiality, integrity and availability of systems and data.",
    ],
    points: [
      "User and group account changes.",
      "Permission and access-control modifications.",
      "Software installation and configuration changes.",
      "Starting, stopping or modifying system services.",
      "System maintenance and security updates.",
    ],
  },
  {
    number: "02",
    title: "Privileged Accounts and Administrative Access",
    paragraphs: [
      "Privileged accounts have permissions that allow users to perform sensitive operations beyond ordinary user activities. These accounts may be able to install software, change security settings, manage other users and access protected system resources.",
      "On Windows systems, administrators commonly use accounts belonging to the Administrators group. On Linux systems, privileged operations may be performed through the root account or controlled privilege elevation using sudo.",
      "Because privileged accounts can make significant system changes, their activities require careful monitoring. An attacker who gains administrative access may be able to disable security controls, create accounts, modify configurations or access sensitive information.",
    ],
    points: [
      "Identify accounts with elevated privileges.",
      "Understand why administrator access is sensitive.",
      "Review when privileged access is used.",
      "Avoid unnecessary use of administrative accounts.",
      "Investigate unexpected privilege changes.",
    ],
  },
  {
    number: "03",
    title: "Auditing Administrative Actions",
    paragraphs: [
      "Auditing is the process of recording and reviewing activities performed on a system. Audit records help organisations understand who performed an action, what happened, when it happened and sometimes where or how the action originated.",
      "Windows provides security auditing and event records that can help investigators examine account activity, authentication events, policy changes and other security-related actions.",
      "Linux systems can record administrative and security activity through authentication logs, system logs, audit services and command execution records where configured.",
      "An audit record does not automatically prove that an action was malicious. Investigators must examine the surrounding evidence, the user's role, the time of the activity and whether the action was authorised.",
    ],
    points: [
      "Identify the account associated with an event.",
      "Establish the event timestamp.",
      "Understand the recorded action.",
      "Check whether the activity was authorised.",
      "Correlate records from different sources.",
    ],
  },
  {
    number: "04",
    title: "Recognising Suspicious Administrative Activity",
    paragraphs: [
      "Not all administrative activity is suspicious. System administrators routinely make changes as part of normal operations. Security analysts must identify activity that is unusual, unexpected, unauthorised or inconsistent with established procedures.",
      "Examples include an ordinary user suddenly receiving administrator privileges, an unfamiliar account being created, security software being disabled without an approved reason or a privileged account being used at an unusual time.",
      "A single unusual event may have a legitimate explanation. Analysts should avoid jumping to conclusions and instead investigate the evidence and relevant operational context.",
    ],
    points: [
      "Unexpected administrator account creation.",
      "Unapproved changes to user privileges.",
      "Unusual use of privileged accounts.",
      "Unexpected changes to security configurations.",
      "Attempts to disable monitoring or protection tools.",
    ],
  },
  {
    number: "05",
    title: "Correlating Administrative Events",
    paragraphs: [
      "Event correlation involves comparing related records from different sources to understand a sequence of activities. This helps analysts move beyond isolated events and develop a clearer picture of what happened.",
      "For example, an investigation may reveal a successful login, followed shortly by a privilege change, the creation of a new account and the modification of a security setting.",
      "When these events are examined together, they may indicate a legitimate maintenance operation or a possible compromise. The analyst must establish the sequence, identify the accounts involved and compare the activity against approved change records.",
    ],
    points: [
      "Build a timeline of related events.",
      "Compare timestamps across available records.",
      "Identify accounts and systems involved.",
      "Look for relationships between actions.",
      "Compare activity with approved maintenance records.",
    ],
  },
  {
    number: "06",
    title: "Documenting and Reporting Administrative Activity",
    paragraphs: [
      "Professional security investigations require clear and accurate documentation. Analysts should record what they observed, where the evidence came from, when the activity occurred and what conclusions can reasonably be drawn.",
      "A useful investigation record distinguishes confirmed facts from assumptions. If the available evidence does not establish whether an action was malicious, the report should state that the activity requires further investigation.",
      "Documentation should also preserve relevant timestamps, event identifiers, account names, affected systems and references to supporting evidence. Sensitive information should be handled according to organisational policies.",
    ],
    points: [
      "Record the relevant event details.",
      "Preserve original evidence and timestamps.",
      "Identify affected accounts and systems.",
      "Separate observations from conclusions.",
      "Escalate suspicious activity through approved procedures.",
    ],
  },
];

const questions = [
  {
    question:
      "What is the primary purpose of reviewing administrative activity during a security investigation?",
    options: [
      "To identify and understand sensitive system changes",
      "To increase the number of administrator accounts",
      "To replace all system maintenance procedures",
      "To prevent users from accessing ordinary applications",
    ],
    answer: 0,
    explanation:
      "Reviewing administrative activity helps analysts identify sensitive actions, understand system changes and investigate potentially unauthorised operations.",
  },
  {
    question:
      "Which situation should raise a security analyst's concern?",
    options: [
      "An administrator applies an approved security update",
      "An authorised technician documents routine maintenance",
      "An unfamiliar account unexpectedly receives administrator privileges",
      "A user changes their password through the approved process",
    ],
    answer: 2,
    explanation:
      "Unexpected privilege assignment may indicate unauthorised access or privilege escalation and should be investigated.",
  },
  {
    question:
      "Which Linux mechanism can be used to perform authorised administrative commands without continuously using the root account?",
    options: [
      "grep",
      "sudo",
      "pwd",
      "ls",
    ],
    answer: 1,
    explanation:
      "sudo allows an authorised user to execute commands with elevated privileges according to the system's configuration.",
  },
  {
    question:
      "What does event correlation help an analyst establish?",
    options: [
      "The colour and appearance of system interfaces",
      "The sequence and relationship between related events",
      "The physical location of every computer component",
      "The number of applications installed on a system",
    ],
    answer: 1,
    explanation:
      "Event correlation connects related records to establish timelines, identify relationships and understand the broader sequence of activity.",
  },
  {
    question:
      "How should an analyst document an administrative action when the available evidence does not establish whether it was malicious?",
    options: [
      "Report it as confirmed malicious activity",
      "Delete the event to prevent confusion",
      "Ignore the activity because its purpose is unknown",
      "Record the evidence and state that further investigation is required",
    ],
    answer: 3,
    explanation:
      "Professional reporting distinguishes confirmed facts from assumptions. Uncertain activity should be documented accurately and escalated when appropriate.",
  },
];

export default function UnderstandingAdministrativeActivityPage() {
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

        const previousScore = progress["07"]?.score ?? 0;

        progress["07"] = {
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
            <span className="text-cyan-400">Lesson 07</span>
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
                  LESSON 07
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  System Administration Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Understanding Administrative Activity
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand how administrative actions are recorded,
                monitored and investigated. Learn to recognise suspicious
                privileged activity, correlate system events and document
                security-relevant findings.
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
                "Explain what administrative activity means.",
                "Identify privileged accounts and sensitive actions.",
                "Understand the purpose of system auditing.",
                "Recognise suspicious administrative behaviour.",
                "Correlate related events during an investigation.",
                "Document and report administrative activity professionally.",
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
                Explore administrative activity.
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
              Why administrative activity matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Administrative activity can provide important evidence during
              security investigations. Unexpected account creation, privilege
              changes, unusual administrator logins and modifications to
              security settings may indicate suspicious behaviour.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              A SOC analyst should examine available records, correlate
              related events and establish whether the activity was
              authorised. Findings should be documented accurately, with
              confirmed facts separated from assumptions. Suspicious activity
              should be escalated through approved procedures.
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
                    ? "Excellent work! You demonstrated a strong understanding of administrative activity and security monitoring."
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
              href="/academy/foundations/computer-systems/modules/04/lessons/06"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: System Troubleshooting
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/04"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Complete Module 04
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

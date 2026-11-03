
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
    title: "Introduction to Windows Security",
    paragraphs: [
      "Windows security refers to the technologies, configurations and administrative practices used to protect Windows computers, user accounts, applications and information.",
      "A secure Windows environment requires multiple layers of protection. These include authentication, access control, security updates, endpoint protection and appropriate system configuration.",
      "Security is not achieved through one feature alone. Administrators must combine technical controls with responsible user practices and continuous monitoring."
    ],
    points: [
      "Protect operating system resources",
      "Control access to user accounts and information",
      "Reduce exposure to security vulnerabilities",
      "Monitor system activity",
      "Apply multiple layers of protection"
    ]
  },
  {
    number: "02",
    title: "Windows Authentication and Account Security",
    paragraphs: [
      "Authentication is the process of verifying the identity of a user or system before access is granted.",
      "Windows supports different authentication mechanisms, including passwords, Windows Hello and other supported authentication methods.",
      "Strong authentication helps prevent unauthorised access. Organisations may also use multifactor authentication (MFA), which requires additional evidence of identity beyond a password.",
      "Security administrators should monitor account activity, protect privileged accounts and ensure that authentication policies are appropriate for the organisation."
    ],
    points: [
      "Verify user identities before granting access",
      "Use strong and unique passwords",
      "Apply multifactor authentication where supported",
      "Protect privileged accounts",
      "Monitor unusual authentication activity"
    ]
  },
  {
    number: "03",
    title: "Windows Defender and Endpoint Protection",
    paragraphs: [
      "Microsoft Defender Antivirus is a security component designed to help protect Windows devices against malicious software and other threats.",
      "It provides capabilities such as real-time protection, malware detection, security intelligence updates and scanning.",
      "Windows Security provides an interface through which users can review important security areas, including virus and threat protection, firewall and network protection, and device security.",
      "Endpoint protection is most effective when security intelligence is maintained, protection features are appropriately configured and alerts are investigated."
    ],
    points: [
      "Microsoft Defender Antivirus",
      "Real-time protection",
      "Malware scanning and detection",
      "Security intelligence updates",
      "Windows Security monitoring"
    ]
  },
  {
    number: "04",
    title: "Windows Firewall and Network Protection",
    paragraphs: [
      "Windows Defender Firewall helps control network traffic entering and leaving a Windows computer according to configured rules.",
      "Firewall rules can allow or block network connections based on factors such as application, port, protocol and network profile.",
      "Windows commonly provides Domain, Private and Public network profiles. Each profile can have different firewall configurations.",
      "A firewall is an important security layer, but it does not replace other protections such as endpoint security, secure configuration and network monitoring."
    ],
    points: [
      "Control inbound network traffic",
      "Control outbound network traffic",
      "Understand firewall rules",
      "Distinguish Domain, Private and Public profiles",
      "Review unexpected network access"
    ]
  },
  {
    number: "05",
    title: "Windows Updates and Security Configuration",
    paragraphs: [
      "Software vulnerabilities can expose Windows computers to unauthorised access, malicious code execution and other security risks.",
      "Windows Update provides updates that may include security fixes, reliability improvements and other software changes.",
      "Security configuration also includes disabling unnecessary services, applying appropriate permissions, using secure authentication and limiting administrative privileges.",
      "Administrators should establish a consistent patch management process to identify, test and deploy relevant updates while considering operational requirements."
    ],
    points: [
      "Install relevant security updates",
      "Monitor patch status",
      "Remove unnecessary exposure",
      "Apply secure configuration settings",
      "Review administrative privileges"
    ]
  },
  {
    number: "06",
    title: "Windows Security in Cybersecurity Investigations",
    paragraphs: [
      "Security analysts examine Windows security controls and system activity when investigating potential compromises.",
      "Relevant investigation areas may include unusual account activity, changes to privileged access, disabled security protection, unexpected firewall changes and suspicious executable activity.",
      "An analyst should examine available event records, security configuration, account information and other supporting evidence to understand what happened.",
      "Professional investigations require evidence preservation, careful documentation and correlation across multiple sources. A single unusual setting or event should not automatically be treated as proof of compromise."
    ],
    points: [
      "Investigate unusual account activity",
      "Review privileged access changes",
      "Check endpoint protection status",
      "Examine unexpected firewall changes",
      "Preserve and correlate investigation evidence"
    ]
  }
];

const questions = [
  {
    question: "What is the primary purpose of Windows authentication?",
    options: [
      "To increase processor speed",
      "To verify the identity of a user or system",
      "To automatically install applications",
      "To manage storage capacity"
    ],
    answer: 1,
    explanation:
      "Authentication verifies identity before access is granted to a system or protected resource."
  },
  {
    question: "What additional protection does multifactor authentication provide?",
    options: [
      "It requires additional evidence of identity beyond a password",
      "It removes the need for account monitoring",
      "It automatically encrypts every file",
      "It disables all network connections"
    ],
    answer: 0,
    explanation:
      "Multifactor authentication requires additional evidence of identity, making a stolen password alone less likely to be sufficient for access."
  },
  {
    question: "Which Windows security component provides antivirus and malware protection capabilities?",
    options: [
      "Task Scheduler",
      "Microsoft Defender Antivirus",
      "Disk Management",
      "Device Manager"
    ],
    answer: 1,
    explanation:
      "Microsoft Defender Antivirus provides capabilities including real-time protection, malware detection and scanning."
  },
  {
    question: "What is the purpose of Windows Defender Firewall?",
    options: [
      "To create user passwords",
      "To manage processor scheduling",
      "To control network traffic according to configured rules",
      "To automatically repair damaged files"
    ],
    answer: 2,
    explanation:
      "Windows Defender Firewall controls inbound and outbound network traffic based on configured firewall rules."
  },
  {
    question: "A security analyst discovers that endpoint protection has unexpectedly been disabled on a workstation. What should the analyst do?",
    options: [
      "Immediately format the workstation",
      "Ignore the change if the computer is still operating",
      "Assume the user intentionally disabled it",
      "Investigate the change, preserve relevant evidence and examine supporting security records"
    ],
    answer: 3,
    explanation:
      "Unexpectedly disabled endpoint protection may indicate misconfiguration or malicious activity. The analyst should investigate the change and correlate supporting evidence before reaching a conclusion."
  }
];

export default function WindowsSecurityFundamentalsLesson() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = answers.every((answer) => answer !== -1);
  const answeredCount = answers.filter((answer) => answer !== -1).length;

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
        const previousScore = progress["08"]?.score ?? 0;

        progress["08"] = {
          completed: true,
          score: Math.max(score, previousScore)
        };

        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Unable to save Lesson 08 progress:", error);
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
            <span className="text-cyan-400">Lesson 08</span>
          </nav>

          {/* Lesson Header */}
          <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] to-[#0b1526] p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                MODULE 02
              </span>
              <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                LESSON 08
              </span>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              Windows Operating Systems
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Windows Security Fundamentals
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
              Understand the essential security features of Windows,
              including authentication, endpoint protection, firewall
              controls and security updates. Learn how to recognise
              security weaknesses during endpoint investigations.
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
                "Explain the purpose of Windows security controls.",
                "Understand authentication and multifactor authentication.",
                "Describe Microsoft Defender Antivirus.",
                "Explain Windows Defender Firewall.",
                "Understand security updates and secure configuration.",
                "Recognise Windows security issues during investigations."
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
                Understanding Windows security controls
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
              Imagine that a workstation has an unexpectedly disabled
              antivirus protection feature and an unusual firewall rule
              allowing an application to communicate across the network.
              These changes may deserve further examination.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              An analyst should review the security configuration,
              identify when the changes occurred, examine relevant
              account activity and inspect available event records.
              The investigation should establish whether the changes
              were authorised, accidental or potentially malicious.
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
                    ? "Excellent work! You demonstrated a strong understanding of Windows security fundamentals."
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
              href="/academy/foundations/computer-systems/modules/02/lessons/07"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ← Previous: Windows Event Viewer
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/02"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Complete Module 02 →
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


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
    title: "Understanding System Services",
    paragraphs: [
      "A system service is a background program or process that provides functionality to an operating system or other applications. Services commonly perform tasks without requiring direct interaction from a user.",
      "Organizations depend on services for essential activities such as network communication, authentication, file sharing, database operations, printing and application hosting.",
      "Services may start automatically when a computer boots, start when requested or run according to a configured schedule. Administrators must understand which services are required and how they affect system operations.",
    ],
    points: [
      "Services perform background tasks within an operating system.",
      "Services support networking, authentication and application functionality.",
      "Some services start automatically during system startup.",
      "Other services start manually or when required.",
      "Unnecessary services may increase the system's attack surface.",
      "Service activity should be monitored and documented.",
    ],
  },
  {
    number: "02",
    title: "Windows Services",
    paragraphs: [
      "Windows uses the Service Control Manager (SCM) to manage services. It is responsible for starting, stopping and maintaining information about services installed on the system.",
      "Administrators can inspect Windows services through the Services management console. The console displays information such as service names, descriptions, status and startup type.",
      "PowerShell also provides commands for service administration. Get-Service can list services and display their current status, while Start-Service, Stop-Service and Restart-Service perform corresponding service management operations when authorized.",
    ],
    points: [
      "The Service Control Manager coordinates Windows service operations.",
      "The Services console provides a graphical management interface.",
      "Get-Service displays information about installed services.",
      "Start-Service starts a service when authorized.",
      "Stop-Service stops a running service when authorized.",
      "Restart-Service restarts a service.",
      "Service configuration changes should follow organizational procedures.",
    ],
  },
  {
    number: "03",
    title: "Linux Services and systemd",
    paragraphs: [
      "Linux distributions commonly use systemd to initialize the operating system and manage system services. It provides a consistent way to start, stop, restart and inspect services.",
      "The systemctl command is the primary command-line interface used to interact with systemd. Administrators can use it to examine service status and manage service behaviour.",
      "Linux service units describe how services are managed. Their configuration determines details such as startup behaviour, dependencies and execution requirements.",
    ],
    points: [
      "systemd is a widely used Linux initialization and service management system.",
      "systemctl status ssh examines the status of the SSH service where that unit exists.",
      "systemctl start service-name starts a service.",
      "systemctl stop service-name stops a service.",
      "systemctl restart service-name restarts a service.",
      "systemctl enable service-name configures a service to start automatically at boot.",
      "systemctl disable service-name prevents automatic startup at boot.",
    ],
  },
  {
    number: "04",
    title: "Service Startup Types and Dependencies",
    paragraphs: [
      "Service startup configuration determines when and how a service begins operating. Administrators must understand startup behaviour because unnecessary or unexpected services can affect system security and availability.",
      "Windows services have startup configurations such as Automatic, Automatic (Delayed Start), Manual and Disabled. These settings determine whether a service starts during system startup or when requested.",
      "Linux systemd services may be enabled, disabled or configured with other activation mechanisms. Services may also depend on other services or system resources before they can operate correctly.",
    ],
    points: [
      "Automatic Windows services are configured to start during system startup.",
      "Delayed start allows selected Windows services to start after other automatic services.",
      "Manual services can be started when required.",
      "Disabled services are prevented from starting normally.",
      "Linux systemd units can have dependencies on other units.",
      "Unexpected startup configuration changes may require investigation.",
    ],
  },
  {
    number: "05",
    title: "Monitoring and Troubleshooting Services",
    paragraphs: [
      "Administrators monitor services to ensure that essential system functions remain available. A service that unexpectedly stops may interrupt business operations or indicate a technical or security problem.",
      "Windows administrators can inspect service status through the Services console or PowerShell. Linux administrators can use systemctl status to inspect a service and journalctl to examine relevant system logs.",
      "Service troubleshooting involves examining the service status, configuration, dependencies and available error information. Administrators should identify the underlying cause rather than repeatedly restarting a failing service without investigation.",
    ],
    points: [
      "Check whether a service is running, stopped or experiencing errors.",
      "Review service startup configuration.",
      "Inspect relevant Windows or Linux event records.",
      "Use systemctl status to examine Linux service status.",
      "Use journalctl to investigate relevant systemd logs.",
      "Identify dependencies and related failures.",
      "Document troubleshooting actions and findings.",
    ],
  },
  {
    number: "06",
    title: "Service Security and Administrative Control",
    paragraphs: [
      "Services can introduce security risks when they are unnecessary, poorly configured or operated with excessive privileges. A compromised service may provide an attacker with opportunities to access resources or maintain unauthorized activity.",
      "Administrators should ensure that services run with only the permissions required for their functions. Unnecessary services should be reviewed and disabled through approved change procedures.",
      "Security teams may investigate unexpected services, unusual service startup behaviour, unauthorized configuration changes and services running under unexpected accounts. These findings must be evaluated alongside supporting evidence and legitimate administrative activity.",
    ],
    points: [
      "Disable unnecessary services only after assessing operational impact and obtaining authorization.",
      "Avoid running services with excessive privileges.",
      "Review services that listen on network interfaces.",
      "Monitor unexpected service creation and configuration changes.",
      "Investigate unusual service accounts and execution paths.",
      "Preserve relevant logs during security investigations.",
      "Document approved service changes.",
    ],
  },
];

const questions = [
  {
    question: "What is the primary purpose of a system service?",
    options: [
      "To replace all user accounts",
      "To perform background tasks that support operating systems and applications",
      "To automatically delete temporary files",
      "To increase the physical memory of a computer",
    ],
    answer: 1,
    explanation:
      "System services perform background tasks that support operating system functions, networking, authentication and applications.",
  },
  {
    question: "Which Windows component manages the starting and stopping of services?",
    options: [
      "Windows Defender",
      "Task Scheduler",
      "Service Control Manager",
      "File Explorer",
    ],
    answer: 2,
    explanation:
      "The Windows Service Control Manager coordinates service operations, including starting, stopping and maintaining service information.",
  },
  {
    question: "Which Linux command is commonly used to inspect the status of a systemd service?",
    options: [
      "systemctl status",
      "mkdir",
      "chmod",
      "whoami",
    ],
    answer: 0,
    explanation:
      "systemctl status service-name displays information about a systemd-managed service, including its current state and relevant status details.",
  },
  {
    question: "What does systemctl enable ssh generally configure on a Linux system?",
    options: [
      "It permanently deletes the SSH service",
      "It changes the SSH password",
      "It stops all network connections",
      "It configures the SSH service to start automatically during boot",
    ],
    answer: 3,
    explanation:
      "systemctl enable configures a systemd service to start automatically during system boot. It does not necessarily start the service immediately.",
  },
  {
    question: "A SOC analyst discovers an unfamiliar service running on an organizational server. What is the appropriate response?",
    options: [
      "Immediately delete every unfamiliar service",
      "Investigate its purpose, configuration, account and authorization records",
      "Ignore it if the server is functioning",
      "Give it administrator privileges",
    ],
    answer: 1,
    explanation:
      "An unfamiliar service should be investigated using available evidence and organizational records. Its presence alone does not prove malicious activity.",
  },
];

export default function ManagingServicesPage() {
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
            <span className="text-cyan-400">Lesson 03</span>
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
                  LESSON 03
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  System Administration Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Managing Services
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand how Windows and Linux services operate,
                how administrators manage background processes and
                how service monitoring supports system security,
                availability and organizational operations.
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
                "Explain the purpose of system services.",
                "Understand how Windows services are managed.",
                "Understand Linux services and systemd.",
                "Differentiate service startup configurations.",
                "Recognise how services are monitored and troubleshot.",
                "Identify security risks associated with service management.",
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
                Explore system service administration.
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
              Why service management matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              System services are important to organizational operations,
              but unauthorized services or unexpected service changes may
              create security risks. A malicious or compromised service
              could be used to maintain unauthorized activity or access
              protected resources.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              During investigations, a SOC analyst may examine service
              status, startup configuration, execution accounts and
              administrative records. Unexpected service creation or
              configuration changes should be investigated and compared
              with approved organizational activity.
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
                    ? "Excellent work! You demonstrated a strong understanding of system service administration."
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
              href="/academy/foundations/computer-systems/modules/04/lessons/02"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Managing Permissions
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/04/lessons/04"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Managing Processes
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

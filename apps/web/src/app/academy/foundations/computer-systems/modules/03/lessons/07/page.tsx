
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
    title: "Understanding Linux Services",
    paragraphs: [
      "A service is a program or background process that performs a specific function for a Linux system or its users. Services commonly operate without requiring continuous interaction from a user.",
      "Examples include web servers, database services, networking services, remote access services and system logging services.",
      "Linux services are important because they support the normal operation of the operating system and the applications running on it.",
    ],
    points: [
      "Services provide specific functions to the operating system or applications.",
      "Many services operate in the background.",
      "Services may start automatically during system startup.",
      "Examples include SSH, web servers and database services.",
      "Unnecessary services can increase a system's attack surface.",
    ],
  },
  {
    number: "02",
    title: "Understanding systemd and Service Management",
    paragraphs: [
      "Many modern Linux distributions use systemd as their system and service manager. It is responsible for initializing the system and managing services and other system units.",
      "The systemctl command is commonly used to inspect, start, stop, restart and enable services managed by systemd.",
      "Understanding systemd helps administrators determine which services are running, which are configured to start automatically and whether a service has experienced problems.",
    ],
    points: [
      "systemd manages system startup and services on many Linux distributions.",
      "systemctl is the primary command-line tool for interacting with systemd.",
      "systemctl status service_name — checks a service's status.",
      "systemctl start service_name — starts a service.",
      "systemctl stop service_name — stops a service.",
      "systemctl restart service_name — restarts a service.",
    ],
  },
  {
    number: "03",
    title: "Service States and Startup Behaviour",
    paragraphs: [
      "Linux services can have different states depending on their current condition and configuration. A service may be active, inactive, failed or in another transitional state.",
      "A service that is enabled is configured to start automatically under its associated startup conditions. A disabled service is not configured for automatic startup through that mechanism.",
      "It is important to distinguish between a service being active and being enabled. A service can be running now without being configured to start automatically after a reboot.",
    ],
    points: [
      "Active — the service is currently running or active.",
      "Inactive — the service is not currently active.",
      "Failed — the service encountered an error and failed.",
      "Enabled — configured to start automatically under its configured conditions.",
      "Disabled — not configured for automatic startup through its normal enablement mechanism.",
      "Active and enabled describe different aspects of a service.",
    ],
  },
  {
    number: "04",
    title: "Inspecting and Managing Linux Services",
    paragraphs: [
      "Administrators use service management commands to inspect system activity and control services. The systemctl list-units command can display loaded units, while systemctl list-unit-files helps examine installed unit files and their enablement states.",
      "The journalctl command can be used to inspect logs associated with a particular service. This is useful when a service fails to start or behaves unexpectedly.",
      "Service management should be performed carefully. Stopping an important service may interrupt applications, network access or other system operations.",
    ],
    points: [
      "systemctl status ssh — checks the SSH service status on systems using that service name.",
      "systemctl list-units --type=service — lists loaded service units.",
      "systemctl list-unit-files --type=service — lists installed service unit files.",
      "systemctl enable service_name — enables automatic startup.",
      "systemctl disable service_name — disables automatic startup.",
      "journalctl -u service_name — displays journal entries for a service.",
    ],
  },
  {
    number: "05",
    title: "Linux Services and System Security",
    paragraphs: [
      "Every service running on a Linux system may expose functionality that users or other systems can access. If a service is unnecessary, incorrectly configured or vulnerable, it may introduce security risks.",
      "For example, an exposed remote access service may become a target for unauthorized login attempts. An outdated web service may contain vulnerabilities that attackers could exploit.",
      "Administrators should review services, apply updates, restrict access and ensure that services operate with appropriate permissions.",
    ],
    points: [
      "Identify services that are unnecessary or unauthorized.",
      "Review services exposed to external networks.",
      "Keep service software updated.",
      "Apply appropriate access restrictions.",
      "Use least privilege when configuring service accounts.",
      "Monitor service activity for unexpected changes.",
    ],
  },
  {
    number: "06",
    title: "Linux Services in Security Investigations",
    paragraphs: [
      "SOC analysts may investigate Linux services when examining unusual system behaviour, unauthorized access or possible persistence mechanisms.",
      "An unexpected service, an unfamiliar service account or a service configured to start automatically may deserve further examination. Analysts should inspect its unit configuration, executable location, ownership, status and related logs.",
      "For example, a newly installed service that runs an unfamiliar executable from an unusual directory may indicate unauthorized activity. However, an unfamiliar service alone does not prove compromise.",
      "Analysts should correlate service information with process activity, authentication records and other evidence before drawing conclusions.",
    ],
    points: [
      "Review unfamiliar or unexpected services.",
      "Examine service configuration and executable paths.",
      "Investigate unexpected startup configurations.",
      "Review service ownership and permissions.",
      "Correlate service activity with process and authentication logs.",
      "Preserve evidence and document findings before making changes.",
    ],
  },
];

const questions = [
  {
    question: "What is a Linux service?",
    options: [
      "A physical computer component",
      "A background program that performs a specific function",
      "A type of user password",
      "A directory containing personal files",
    ],
    answer: 1,
    explanation:
      "A Linux service is a program or background process that provides a specific function to the operating system or applications.",
  },
  {
    question: "Which command is commonly used to manage systemd services?",
    options: ["chmod", "systemctl", "mkdir", "whoami"],
    answer: 1,
    explanation:
      "The systemctl command is used to inspect and manage services and other systemd units.",
  },
  {
    question: "What does systemctl enable service_name do?",
    options: [
      "Immediately deletes the service",
      "Changes the service password",
      "Configures the service for automatic startup under its configured conditions",
      "Displays the service log only",
    ],
    answer: 2,
    explanation:
      "The enable operation configures a service to start automatically under its associated startup conditions. It does not necessarily start the service immediately.",
  },
  {
    question: "Which command displays journal entries for a particular service?",
    options: [
      "journalctl -u service_name",
      "pwd service_name",
      "chmod service_name",
      "mkdir service_name",
    ],
    answer: 0,
    explanation:
      "The journalctl -u command filters journal entries by the specified systemd unit, making it useful for examining service activity.",
  },
  {
    question: "A SOC analyst discovers an unfamiliar service configured to start automatically. What should the analyst do?",
    options: [
      "Immediately delete every service on the system",
      "Assume it is legitimate without checking",
      "Ignore the service",
      "Investigate its configuration, executable path, ownership and related activity",
    ],
    answer: 3,
    explanation:
      "An unfamiliar automatically starting service may be legitimate or suspicious. The analyst should examine its configuration, executable, ownership and related evidence before taking action.",
  },
];

export default function LinuxServicesPage() {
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
            <span className="text-cyan-400">Lesson 07</span>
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
                  LESSON 07
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Linux Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Linux Services
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand how Linux services operate, manage background
                processes, inspect service configurations and investigate
                suspicious service activity.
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
                "Explain the purpose of Linux services.",
                "Understand systemd and service management.",
                "Distinguish between service states and startup behaviour.",
                "Use systemctl to inspect and manage services.",
                "Recognise security risks associated with services.",
                "Investigate suspicious services during security incidents.",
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
                Explore Linux service management.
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
              Why services matter to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Linux services provide functionality that may be accessible
              locally or across a network. Unauthorized or incorrectly
              configured services can introduce security risks and increase
              the system's attack surface.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              During investigations, examine unfamiliar services, their
              executable paths, ownership, startup configuration and
              associated logs. Correlate findings with process and
              authentication records before deciding whether the service
              represents a security incident.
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
                    ? "Excellent work! You demonstrated a strong understanding of Linux services."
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
              href="/academy/foundations/computer-systems/modules/03/lessons/06"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Linux Processes
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/03/lessons/08"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Linux System Logs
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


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
    title: "Understanding System Resource Monitoring",
    paragraphs: [
      "System resource monitoring involves observing how a computer uses its available hardware and operating system resources. It helps administrators understand system performance, identify bottlenecks and detect unusual activity.",
      "The main resources commonly monitored include the Central Processing Unit (CPU), Random Access Memory (RAM), storage and network interfaces. Each resource contributes to the overall operation of a computer.",
      "Resource monitoring provides operational visibility. Administrators can establish normal usage patterns and compare current activity against those patterns to identify possible performance or security concerns.",
    ],
    points: [
      "CPU usage indicates how much processing capacity is being consumed.",
      "Memory usage shows how much RAM is currently being used.",
      "Disk monitoring provides information about storage activity and available capacity.",
      "Network monitoring examines traffic and interface activity.",
      "Resource trends help identify recurring performance problems.",
      "Unusual resource consumption may require further investigation.",
    ],
  },
  {
    number: "02",
    title: "Monitoring CPU and Memory Usage",
    paragraphs: [
      "The CPU executes instructions required by applications and operating system processes. High CPU usage means that a significant portion of available processing capacity is being consumed.",
      "Memory, or RAM, provides temporary working space for running applications and processes. When available memory becomes limited, the operating system may rely more heavily on storage-based virtual memory, which can affect performance.",
      "Administrators should examine which processes are consuming CPU and memory rather than relying only on overall usage percentages. A high reading may be normal during demanding workloads, software updates or scheduled operations.",
    ],
    points: [
      "CPU utilization measures processing activity.",
      "Memory utilization indicates how much RAM is in use.",
      "High CPU usage may be caused by demanding applications or unexpected processes.",
      "Low available memory may affect application responsiveness.",
      "Windows Task Manager displays CPU and memory consumption.",
      "Linux top provides a live view of CPU and memory activity.",
      "Investigate unusual usage patterns before taking corrective action.",
    ],
  },
  {
    number: "03",
    title: "Monitoring Disk and Storage Resources",
    paragraphs: [
      "Storage monitoring helps administrators understand available disk capacity, file system usage and storage activity. Insufficient disk space can prevent applications from operating correctly and may interfere with system updates or logging.",
      "Disk activity also affects system performance. Applications that perform frequent read and write operations may generate high disk utilization, particularly when storage resources are limited.",
      "Administrators should monitor both available storage capacity and disk activity. A system may have sufficient free space but still experience performance problems caused by intensive storage operations.",
    ],
    points: [
      "Available disk space indicates how much storage capacity remains.",
      "Disk utilization reflects storage activity.",
      "High disk activity can affect application performance.",
      "Windows Task Manager provides disk activity information.",
      "Linux df -h displays file system space usage.",
      "Linux lsblk displays information about block devices.",
      "Unexpected disk activity may require investigation.",
    ],
  },
  {
    number: "04",
    title: "Monitoring Network Resources",
    paragraphs: [
      "Network monitoring involves examining the activity of network interfaces and the traffic passing through them. It helps administrators understand communication patterns, identify connectivity problems and investigate unusual network behaviour.",
      "Network utilization shows how much network capacity is being used. Administrators may examine incoming and outgoing traffic, connection activity and interface statistics to understand how a system communicates.",
      "Unexpected network activity may be caused by legitimate application operations, software updates or unauthorized communication. Context and supporting evidence are necessary before drawing conclusions.",
    ],
    points: [
      "Incoming traffic represents data received by a system.",
      "Outgoing traffic represents data transmitted by a system.",
      "Network utilization indicates how much interface capacity is being used.",
      "Windows Task Manager provides network usage information.",
      "Linux ip -s link displays network interface statistics.",
      "Unusual outbound traffic may require security investigation.",
      "Network activity should be correlated with application and process information.",
    ],
  },
  {
    number: "05",
    title: "Windows and Linux Monitoring Tools",
    paragraphs: [
      "Windows provides graphical and command-line tools for monitoring system resources. Task Manager offers an overview of CPU, memory, disk and network activity. Resource Monitor provides more detailed information about how individual processes use system resources.",
      "PowerShell also provides commands for examining system information. Administrators can use Get-Process to inspect running processes and identify applications consuming resources.",
      "Linux provides several command-line monitoring utilities. The top command displays live process and resource information, free -h reports memory usage, df -h reports file system space and uptime displays system uptime and load averages.",
    ],
    points: [
      "Windows Task Manager provides an overview of system resource usage.",
      "Windows Resource Monitor provides more detailed resource information.",
      "PowerShell Get-Process lists running processes.",
      "Linux top displays live process and resource information.",
      "Linux free -h displays memory usage.",
      "Linux df -h displays file system space usage.",
      "Linux uptime displays uptime and system load averages.",
    ],
  },
  {
    number: "06",
    title: "Resource Monitoring, Troubleshooting and Security",
    paragraphs: [
      "Resource monitoring supports troubleshooting by helping administrators identify unusual consumption, performance bottlenecks and processes affecting system availability.",
      "From a cybersecurity perspective, unexpected resource consumption may indicate suspicious activity. For example, unauthorized software may consume significant CPU resources, while unusual network activity may indicate unexpected communication.",
      "However, resource usage alone does not establish that a security incident has occurred. Administrators and SOC analysts should correlate resource information with process details, system logs, network records and other relevant evidence.",
    ],
    points: [
      "Establish normal resource usage patterns.",
      "Investigate processes that consume unusually high resources.",
      "Correlate CPU and memory activity with process information.",
      "Examine unusual network activity alongside connection records.",
      "Review system logs for related errors or events.",
      "Document findings and troubleshooting actions.",
      "Do not assume that high resource usage automatically indicates malicious activity.",
    ],
  },
];

const questions = [
  {
    question: "Which of the following is a primary purpose of system resource monitoring?",
    options: [
      "To automatically replace computer hardware",
      "To observe resource usage and identify performance or operational issues",
      "To remove all background processes",
      "To prevent users from installing applications",
    ],
    answer: 1,
    explanation:
      "System resource monitoring provides visibility into CPU, memory, disk and network usage so administrators can identify performance problems and unusual activity.",
  },
  {
    question: "Which resource is responsible for executing program instructions?",
    options: ["RAM", "Hard disk", "CPU", "Network interface"],
    answer: 2,
    explanation:
      "The Central Processing Unit (CPU) executes program instructions and performs the processing operations required by applications and the operating system.",
  },
  {
    question: "Which Linux command displays available and used memory?",
    options: ["free -h", "mkdir", "chmod", "whoami"],
    answer: 0,
    explanation:
      "The free -h command displays memory usage in a human-readable format, including used and available memory.",
  },
  {
    question: "Which Linux command displays file system storage usage?",
    options: ["ps aux", "systemctl status", "ip -s link", "df -h"],
    answer: 3,
    explanation:
      "The df -h command displays file system disk space usage in a human-readable format.",
  },
  {
    question: "A SOC analyst observes unusual CPU and network activity on a workstation. What should the analyst do?",
    options: [
      "Immediately conclude that the workstation is compromised",
      "Investigate the processes and correlate the activity with other evidence",
      "Delete all running processes",
      "Ignore the activity because resource usage is normal",
    ],
    answer: 1,
    explanation:
      "Unusual resource activity requires investigation. The analyst should examine running processes, network activity and relevant logs before determining whether the activity is malicious.",
  },
];

export default function MonitoringSystemResourcesPage() {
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
            <span className="text-cyan-400">Lesson 05</span>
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
                  LESSON 05
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  System Administration Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Monitoring System Resources
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Learn how administrators monitor CPU, memory, disk and
                network resources. Understand how Windows and Linux
                monitoring tools support performance management,
                troubleshooting and cybersecurity investigations.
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
                "Explain the purpose of system resource monitoring.",
                "Understand CPU and memory utilization.",
                "Recognise disk and storage performance indicators.",
                "Understand network resource monitoring.",
                "Identify Windows and Linux resource monitoring tools.",
                "Apply resource monitoring concepts to troubleshooting and security investigations.",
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
                Explore system resource monitoring.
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
              Why resource monitoring matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Unusual system resource consumption can provide useful
              indicators during security investigations. Unexpected CPU
              activity, memory consumption or network communication may
              be associated with unauthorized software or suspicious
              processes.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              A SOC analyst should examine the processes responsible for
              unusual resource usage, review related system records and
              correlate findings with network activity. Resource
              monitoring provides investigative evidence, but unusual
              usage alone does not prove that a system is compromised.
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
                    ? "Excellent work! You demonstrated a strong understanding of system resource monitoring."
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
              href="/academy/foundations/computer-systems/modules/04/lessons/04"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Managing Processes
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/04/lessons/06"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: System Troubleshooting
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

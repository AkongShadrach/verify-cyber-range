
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
    title: "Understanding Linux Distributions",
    paragraphs: [
      "A Linux distribution, commonly called a distro, is a complete operating system built around the Linux kernel. It combines the kernel with system utilities, libraries, applications, package management tools and other software needed to operate a computer.",
      "Different distributions are designed for different users and environments. Some focus on desktop computing, while others are optimised for servers, enterprise infrastructure, cloud systems or cybersecurity activities.",
      "Although distributions may look different and use different tools, many share the same underlying Linux principles and command-line capabilities.",
    ],
    points: [
      "A distribution combines the Linux kernel with supporting software.",
      "Distributions include system utilities and applications.",
      "Different distributions serve different computing needs.",
      "Many Linux distributions share common command-line concepts.",
    ],
  },
  {
    number: "02",
    title: "Ubuntu and Debian",
    paragraphs: [
      "Ubuntu is a popular Linux distribution based on Debian. It is widely used on desktop computers, servers and cloud infrastructure.",
      "Ubuntu provides a user-friendly environment, regular software updates and extensive documentation. It is commonly encountered in development environments and organizational infrastructure.",
      "Debian is known for its community-driven development, stability and broad software package collection. It also serves as the foundation for several other Linux distributions, including Ubuntu.",
    ],
    points: [
      "Ubuntu is based on Debian.",
      "Ubuntu is commonly used on desktops, servers and cloud platforms.",
      "Debian has a strong reputation for stability.",
      "Both distributions use the APT package management ecosystem.",
    ],
  },
  {
    number: "03",
    title: "Red Hat-Based Distributions",
    paragraphs: [
      "Red Hat-based distributions are commonly used in enterprise environments. Red Hat Enterprise Linux (RHEL) is designed to support organizational workloads with enterprise support and lifecycle management.",
      "Fedora is a community-driven distribution associated with newer Linux technologies and software developments. It often serves as an environment for testing technologies that may later appear in enterprise products.",
      "Rocky Linux and AlmaLinux are examples of enterprise-oriented distributions designed to provide compatibility with the RHEL ecosystem.",
    ],
    points: [
      "Red Hat Enterprise Linux is designed for enterprise use.",
      "Fedora is associated with newer technologies.",
      "Rocky Linux and AlmaLinux target enterprise-compatible environments.",
      "Red Hat-based systems commonly use RPM packages.",
    ],
  },
  {
    number: "04",
    title: "Security-Focused Linux Distributions",
    paragraphs: [
      "Some Linux distributions are specifically designed to support cybersecurity testing, digital forensics, security research and related professional activities.",
      "Kali Linux is widely recognised for its collection of penetration testing and security assessment tools. It is used by authorised security professionals and learners in controlled environments.",
      "Parrot Security is another security-focused distribution that provides tools for penetration testing, digital forensics and privacy-related activities.",
      "These distributions do not automatically make a user a security professional. Their tools must be used responsibly, with permission and against explicitly authorised systems.",
    ],
    points: [
      "Kali Linux supports penetration testing and security assessments.",
      "Parrot Security provides security and privacy-related tools.",
      "Security distributions include specialised software collections.",
      "Testing must be performed only within authorised environments.",
    ],
  },
  {
    number: "05",
    title: "Package Management and Software Installation",
    paragraphs: [
      "Linux distributions use package management systems to install, update, remove and manage software. A package is a collection of files and information needed to install a software application or system component.",
      "Debian-based distributions commonly use APT to manage software packages. Red Hat-based distributions commonly use DNF, while lower-level package formats include DEB and RPM.",
      "Package managers help administrators maintain software consistency and obtain updates from configured repositories. Software should be installed from trusted repositories and verified sources.",
    ],
    points: [
      "Package managers install and maintain software.",
      "APT is commonly used on Debian-based systems.",
      "DNF is commonly used on modern Red Hat-based systems.",
      "Software should come from trusted repositories.",
    ],
  },
  {
    number: "06",
    title: "Choosing Distributions for Different Environments",
    paragraphs: [
      "The choice of Linux distribution depends on the intended workload, support requirements, available resources, compatibility and administrative experience.",
      "An organization may select Ubuntu Server or Red Hat Enterprise Linux for infrastructure, while a cybersecurity training environment may use Kali Linux for specialised security exercises.",
      "A SOC analyst should be able to recognise different distributions because the available tools, configuration locations, package managers and administrative procedures may vary.",
      "Identifying a distribution is therefore useful when examining unfamiliar systems, reviewing documentation or investigating security events.",
    ],
    points: [
      "Distribution selection depends on operational requirements.",
      "Enterprise servers may use enterprise-supported distributions.",
      "Security training environments may use specialised distributions.",
      "Analysts should recognise distribution differences during investigations.",
    ],
  },
];

const questions = [
  {
    question: "What is a Linux distribution?",
    options: [
      "A computer hardware component",
      "A complete operating system built around the Linux kernel",
      "A type of internet connection",
      "A programming language",
    ],
    answer: 1,
    explanation:
      "A Linux distribution combines the Linux kernel with system utilities, libraries, applications and package management tools to provide a complete operating system environment.",
  },
  {
    question: "Which Linux distribution is based on Debian?",
    options: [
      "Ubuntu",
      "Red Hat Enterprise Linux",
      "Fedora",
      "Windows Server",
    ],
    answer: 0,
    explanation:
      "Ubuntu is based on Debian and is widely used on desktop computers, servers and cloud infrastructure.",
  },
  {
    question: "Which distribution is designed primarily for enterprise workloads and support?",
    options: [
      "Kali Linux",
      "Parrot Security",
      "Red Hat Enterprise Linux",
      "Android",
    ],
    answer: 2,
    explanation:
      "Red Hat Enterprise Linux is designed for enterprise environments and provides organizational support and lifecycle management.",
  },
  {
    question: "Which Linux distribution is widely recognised for penetration testing tools?",
    options: [
      "Ubuntu Desktop",
      "Kali Linux",
      "Debian Stable",
      "Rocky Linux",
    ],
    answer: 1,
    explanation:
      "Kali Linux is a security-focused distribution containing tools commonly used for authorised penetration testing and security assessments.",
  },
  {
    question: "What is the primary purpose of a Linux package manager?",
    options: [
      "To manage computer screen brightness",
      "To replace the Linux kernel",
      "To create user passwords automatically",
      "To install, update and remove software packages",
    ],
    answer: 3,
    explanation:
      "Package managers such as APT and DNF help administrators install, update, remove and maintain software on Linux systems.",
  },
];

export default function LinuxDistributionsPage() {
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
            <span className="text-cyan-400">Lesson 02</span>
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
                  LESSON 02
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Linux Fundamentals
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Linux Distributions
                </h1>
              </div>

              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Explore popular Linux distributions, their differences,
                package management systems and applications across
                enterprise and cybersecurity environments.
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
                "Explain what a Linux distribution contains.",
                "Understand the relationship between Debian and Ubuntu.",
                "Identify common Red Hat-based distributions.",
                "Recognise security-focused Linux distributions.",
                "Understand package managers and software repositories.",
                "Identify factors that influence distribution selection.",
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
                Explore the Linux distribution ecosystem.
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
              Why distribution awareness matters to a SOC analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              SOC analysts may investigate systems running Ubuntu, Debian,
              Red Hat Enterprise Linux and other distributions. Recognising
              the distribution helps an analyst understand the available
              administrative tools, software management environment and
              relevant system documentation.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400">
              Security-focused distributions also provide specialised tools
              for authorised testing and investigation. Always confirm
              permission and scope before performing security assessments.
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
                    ? "Excellent work! You demonstrated a strong understanding of Linux distributions."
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
              href="/academy/foundations/computer-systems/modules/03/lessons/01"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <span>←</span>
              Previous: Introduction to Linux
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/03/lessons/03"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Linux Filesystem Structure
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

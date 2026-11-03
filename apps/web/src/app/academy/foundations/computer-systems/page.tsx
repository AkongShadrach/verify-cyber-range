
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const modules = [
  {
    number: "01",
    title: "Computer Architecture",
    description:
      "Understand the internal components of a computer and how hardware resources work together to execute programs and operate systems.",
    topics: [
      "Introduction to computer architecture",
      "CPU and processing",
      "RAM and memory management",
      "Storage devices",
      "Operating systems",
      "Applications and system processes",
    ],
    outcome:
      "Understand the relationship between computer hardware, operating systems and applications.",
    duration: "Module 01",
    status: "available",
  },
  {
    number: "02",
    title: "Windows Operating Systems",
    description:
      "Explore the Windows operating system, its architecture, user accounts, administrative privileges and essential security features.",
    topics: [
      "Windows architecture",
      "User accounts and administration",
      "Administrator privileges",
      "Services and processes",
      "Filesystems and permissions",
      "Event Viewer and Windows security",
    ],
    outcome:
      "Understand Windows administration and identify important operating system activities.",
    duration: "Module 02",
    status: "coming-soon",
  },
  {
    number: "03",
    title: "Linux Fundamentals",
    description:
      "Develop practical Linux skills by learning filesystem navigation, users, permissions, processes, services and system logs.",
    topics: [
      "Linux introduction and distributions",
      "Linux filesystem",
      "Users and groups",
      "File permissions",
      "Processes and services",
      "System logs and command-line tools",
    ],
    outcome:
      "Navigate and manage a Linux environment using essential terminal commands.",
    duration: "Module 03",
    status: "coming-soon",
  },
  {
    number: "04",
    title: "System Administration Fundamentals",
    description:
      "Learn how computer systems are managed, maintained and monitored through practical administrative activities.",
    topics: [
      "Managing users and accounts",
      "Managing permissions",
      "Managing system services",
      "Process management",
      "Monitoring system resources",
      "Troubleshooting system problems",
    ],
    outcome:
      "Perform basic system administration and recognise unusual administrative activity.",
    duration: "Module 04",
    status: "coming-soon",
  },
];

const learningOutcomes = [
  "Explain the main components of a computer system.",
  "Understand how operating systems manage hardware and software.",
  "Recognise the purpose of system processes and services.",
  "Understand Windows and Linux user accounts and permissions.",
  "Use essential command-line tools.",
  "Perform basic system administration and troubleshooting.",
];

export default function ComputerSystemsPage() {
  return (
    <AppShell>
      <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-9">

          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm">
            <Link href="/" className="transition hover:text-cyan-400">
              Overview
            </Link>
            <span>/</span>
            <Link
              href="/academy"
              className="transition hover:text-cyan-400"
            >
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
            <span className="text-slate-300">
              Computer Systems
            </span>
          </nav>

          {/* Course hero */}
          <section className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#102b40] via-[#111f33] to-[#101827] p-7 sm:p-10">
            <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-cyan-300 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Foundation Academy · Course 01
              </div>

              <h1 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Computer Systems and
                <span className="block text-cyan-400">
                  Operating Systems
                </span>
              </h1>

              <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                Before you can protect computer systems, investigate
                security events or analyse suspicious activity, you
                need to understand how computers work. This course
                introduces the hardware, operating systems and
                administration concepts that form the foundation
                of cybersecurity practice.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#course-modules"
                  className="inline-flex items-center justify-center rounded-xl bg-cyan-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
                >
                  Explore Course Modules →
                </a>

                <Link
                  href="/academy/foundations"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  Back to Foundations
                </Link>
              </div>
            </div>
          </section>

          {/* Course statistics */}
          <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { value: "04", label: "Course modules" },
              { value: "Windows", label: "Operating system focus" },
              { value: "Linux", label: "Command-line training" },
              { value: "Practical", label: "Learning approach" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-5"
              >
                <p className="text-xl font-bold text-white sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </section>

          {/* Course introduction */}
          <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Card padding="lg">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                About this course
              </p>

              <h2 className="mt-3 text-xl font-bold text-white">
                Understand the systems you will eventually protect.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Cybersecurity professionals regularly interact with
                operating systems, applications, files, users,
                processes and services. Understanding these
                components makes it easier to investigate problems,
                recognise suspicious behaviour and understand
                how security controls work.
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                You will progress from understanding computer
                hardware to exploring Windows and Linux environments,
                before learning the fundamentals of system
                administration.
              </p>
            </Card>

            <Card
              padding="lg"
              className="border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-[#111e30]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-xl text-emerald-400">
                <span aria-hidden="true">✓</span>
              </div>

              <h2 className="mt-4 text-lg font-bold text-white">
                Course learning outcomes
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                By the end of this course, you should be able to:
              </p>

              <ul className="mt-5 space-y-3">
                {learningOutcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2 text-xs leading-5 text-slate-300"
                  >
                    <span className="mt-1 text-emerald-400">✓</span>
                    {outcome}
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          {/* Module list */}
          <section id="course-modules" className="scroll-mt-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Course curriculum
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  Explore the Four Modules
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                  Follow the modules in sequence to develop your
                  understanding progressively.
                </p>
              </div>

              <span className="rounded-full border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-semibold text-slate-300">
                4 Modules
              </span>
            </div>

            <div className="space-y-5">
              {modules.map((module) => {
                const isAvailable = module.status === "available";

                return (
                  <article
                    key={module.number}
                    className={`rounded-2xl border ${
                      isAvailable
                        ? "border-cyan-500/25"
                        : "border-slate-700/70"
                    } bg-[#111e30] p-6 transition hover:bg-[#15243a] sm:p-7`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${
                            isAvailable
                              ? "bg-cyan-500/10 text-cyan-400"
                              : "bg-slate-800 text-slate-400"
                          }`}
                        >
                          {module.number}
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            Course Module {module.number}
                          </p>

                          <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                            {module.title}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${
                          isAvailable
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-slate-700 bg-slate-800 text-slate-400"
                        }`}
                      >
                        {isAvailable ? "Ready to build" : "Coming soon"}
                      </span>
                    </div>

                    <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-400">
                      {module.description}
                    </p>

                    <div className="mt-6">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Topics covered
                      </p>

                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {module.topics.map((topic) => (
                          <div
                            key={topic}
                            className="flex items-start gap-2 text-xs leading-5 text-slate-300"
                          >
                            <span
                              className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isAvailable
                                  ? "bg-cyan-400"
                                  : "bg-slate-500"
                              }`}
                            />
                            {topic}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-slate-700/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-300">
                          Expected learning outcome
                        </p>
                        <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">
                          {module.outcome}
                        </p>
                      </div>

                      {isAvailable ? (
                        <Link
                          href="/academy/foundations/computer-systems/modules/01"
                          className="shrink-0"
                        >
                          <Button>
                            Explore Module →
                          </Button>
                        </Link>
                      ) : (
                        <Button
                          variant="outline"
                          disabled
                          className="shrink-0"
                        >
                          Coming Soon
                        </Button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Practical learning */}
          <section className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              Practical learning
            </p>

            <h2 className="mt-3 text-xl font-bold text-white">
              Learn beyond theory.
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
              This course will combine guided explanations with
              practical activities involving computer components,
              operating system environments, command-line tools,
              users, permissions, processes and services.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "Computer environments",
                "Windows utilities",
                "Linux terminal",
                "PowerShell",
                "System troubleshooting",
              ].map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-blue-500/15 bg-slate-950/30 px-3 py-2 text-xs text-slate-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>

          {/* Course progression */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Your next learning destination
                </p>

                <h2 className="mt-2 text-lg font-bold text-white">
                  Course 02: Networking Fundamentals
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  After completing the computer systems foundation,
                  progress to understanding how computers and networks
                  communicate.
                </p>
              </div>

              <Link
                href="/academy/foundations"
                className="shrink-0"
              >
                <Button variant="outline">
                  Foundation Academy →
                </Button>
              </Link>
            </div>
          </section>

          <div className="border-t border-slate-800 pt-6 text-center">
            <p className="text-xs text-slate-500">
              VERIFY CYBER RANGE · Learn. Investigate. Simulate. Master.
            </p>
          </div>

        </div>
      </main>
    </AppShell>
  );
}

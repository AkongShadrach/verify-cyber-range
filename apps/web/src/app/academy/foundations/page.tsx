
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";

const foundationCourses = [
  {
    number: "01",
    title: "Computer Systems and Operating Systems",
    shortTitle: "Computer Systems",
    href: "/academy/foundations/computer-systems",
    description:
      "Understand how computers work, how operating systems manage resources, and how Windows and Linux environments are administered.",
    topics: [
      "Computer architecture and hardware",
      "Windows operating systems",
      "Linux fundamentals",
      "System administration",
    ],
    skills: "System administration",
    duration: "4 modules",
    color: "cyan",
  },
  {
    number: "02",
    title: "Networking Fundamentals",
    shortTitle: "Networking",
    href: "/academy/foundations/networking",
    description:
      "Build a practical understanding of networks, IP addressing, communication protocols, network devices and troubleshooting.",
    topics: [
      "Networking concepts and models",
      "IP addressing and subnetting",
      "Network protocols and services",
      "Network troubleshooting and packet analysis",
    ],
    skills: "Network analysis",
    duration: "6 modules",
    color: "blue",
  },
  {
    number: "03",
    title: "Cybersecurity Principles",
    shortTitle: "Cybersecurity Principles",
    href: "/academy/foundations/cybersecurity-principles",
    description:
      "Learn the essential security concepts behind protecting systems, identifying threats, managing risk and applying security controls.",
    topics: [
      "CIA triad and security principles",
      "Threats and vulnerabilities",
      "Security controls and risk",
      "Defence in depth and Zero Trust",
    ],
    skills: "Security fundamentals",
    duration: "4 modules",
    color: "violet",
  },
  {
    number: "04",
    title: "Programming and Scripting Fundamentals",
    shortTitle: "Programming and Scripting",
    href: "/academy/foundations/programming-scripting",
    description:
      "Develop the programming and automation skills needed to work with security data, analyse logs and automate routine tasks.",
    topics: [
      "Python programming",
      "Working with security data",
      "Bash fundamentals",
      "PowerShell fundamentals",
    ],
    skills: "Security automation",
    duration: "4 modules",
    color: "emerald",
  },
  {
    number: "05",
    title: "Security Frameworks and Professional Practice",
    shortTitle: "Frameworks and Professional Practice",
    href: "/academy/foundations/security-frameworks",
    description:
      "Understand recognised security frameworks, professional standards, ethical responsibilities and the practices expected in cybersecurity roles.",
    topics: [
      "NIST CSF and NICE framework",
      "MITRE ATT&CK and CIS Controls",
      "OWASP and ISO/IEC 27001 introduction",
      "Ethics, authorisation and documentation",
    ],
    skills: "Professional practice",
    duration: "To be structured",
    color: "amber",
  },
];

const colorStyles: Record<
  string,
  { border: string; text: string; background: string; dot: string }
> = {
  cyan: {
    border: "border-cyan-500/20",
    text: "text-cyan-400",
    background: "bg-cyan-500/10",
    dot: "bg-cyan-400",
  },
  blue: {
    border: "border-blue-500/20",
    text: "text-blue-400",
    background: "bg-blue-500/10",
    dot: "bg-blue-400",
  },
  violet: {
    border: "border-violet-500/20",
    text: "text-violet-400",
    background: "bg-violet-500/10",
    dot: "bg-violet-400",
  },
  emerald: {
    border: "border-emerald-500/20",
    text: "text-emerald-400",
    background: "bg-emerald-500/10",
    dot: "bg-emerald-400",
  },
  amber: {
    border: "border-amber-500/20",
    text: "text-amber-400",
    background: "bg-amber-500/10",
    dot: "bg-amber-400",
  },
};

export default function FoundationsPage() {
  return (
    <AppShell>
      <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-10">

          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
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
            <span className="text-slate-300">Foundation Academy</span>
          </div>

          {/* Hero */}
          <section className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#102b40] via-[#101f32] to-[#111827] p-7 sm:p-10">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Level 1 · Cybersecurity Foundations
              </div>

              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Build Your
                <span className="block text-cyan-400">
                  Cybersecurity Foundation
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Every cybersecurity professional needs a strong technical
                foundation. Develop the essential knowledge and practical
                skills required before progressing into professional
                cybersecurity specialisations.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#foundation-courses"
                  className="inline-flex items-center justify-center rounded-xl bg-cyan-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
                >
                  Explore Foundation Courses
                  <span className="ml-2">→</span>
                </a>

                <Link
                  href="/academy"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  View Career Pathways
                </Link>
              </div>
            </div>
          </section>

          {/* Overview statistics */}
          <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: "Shared foundation courses", value: "05" },
              { label: "Career pathways supported", value: "10" },
              { label: "Learning level", value: "01" },
              { label: "Progression", value: "Foundational" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-5"
              >
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </section>

          {/* Learning explanation */}
          <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-6 sm:p-7">
              <div className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">
                Your learning journey
              </div>

              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Start with the fundamentals. Progress with confidence.
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                The Foundation Academy provides a common technical
                learning experience across all professional pathways.
                You will first understand the systems, networks,
                security concepts, programming skills and professional
                practices that underpin cybersecurity work.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {[
                  "Foundations",
                  "Practitioner",
                  "Professional",
                  "Advanced",
                ].map((level, index) => (
                  <div key={level} className="flex items-center gap-2">
                    <span
                      className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                        index === 0
                          ? "border border-cyan-400/30 bg-cyan-500/15 text-cyan-300"
                          : "border border-slate-700 bg-slate-800/70 text-slate-400"
                      }`}
                    >
                      {level}
                    </span>
                    {index !== 3 && (
                      <span className="text-slate-600">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-[#111e30] p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-xl text-emerald-400">
                ✓
              </div>

              <h3 className="text-lg font-bold text-white">
                One foundation. Ten career pathways.
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                These five foundation courses are shared across the
                platform. You will not need to repeat the same
                foundational training when exploring another
                cybersecurity specialisation.
              </p>

              <p className="mt-4 text-xs font-semibold text-emerald-400">
                Designed for long-term professional progression
              </p>
            </div>
          </section>

          {/* Courses */}
          <section id="foundation-courses" className="scroll-mt-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Level 01 Curriculum
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  Your Foundation Courses
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                  Five essential learning areas that establish your
                  technical and professional cybersecurity foundation.
                </p>
              </div>

              <span className="rounded-full border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-semibold text-slate-300">
                5 Courses
              </span>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              {foundationCourses.map((course) => {
                const style = colorStyles[course.color];

                return (
                  <Link
                    key={course.number}
                    href={course.href}
                    aria-label={`Explore ${course.title}`}
                    className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080f1d]"
                  >
                    <article
                      className={`h-full rounded-2xl border ${style.border} bg-[#111e30] p-6 transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#15243a]`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${style.background} text-lg font-bold ${style.text}`}
                        >
                          {course.number}
                        </div>

                        <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Foundation Course
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-bold leading-snug text-white">
                        {course.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {course.description}
                      </p>

                      <div className="mt-5">
                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                          What you will learn
                        </p>

                        <ul className="grid gap-3 sm:grid-cols-2">
                          {course.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2 text-xs leading-5 text-slate-300"
                            >
                              <span
                                className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`}
                              />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700/70 pt-5">
                        <div className="flex flex-wrap gap-2">
                          <span className="rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-300">
                            {course.duration}
                          </span>
                          <span className="rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-300">
                            {course.skills}
                          </span>
                        </div>

                        <span className="text-xs font-semibold text-cyan-400">
                          Course structure
                          <span className="ml-1 inline-block transition group-hover:translate-x-1">
                            →
                          </span>
                        </span>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Diagnostic pathway */}
          <section className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6 sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                  Experienced IT Professionals
                </p>

                <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  Already have a technical background?
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Learners with existing IT experience may qualify for
                  an accelerated learning route through a diagnostic
                  assessment. This helps establish whether they have
                  the foundational knowledge required to progress.
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-300">
                Diagnostic assessment planned
              </span>
            </div>
          </section>

          {/* Completion note */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111e30] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-xl text-emerald-400">
                ◆
              </div>

              <div>
                <h2 className="text-lg font-bold text-white">
                  Your next destination: Professional Specialisation
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Complete the required foundational learning and
                  progress into your selected professional pathway,
                  beginning with the SOC Analyst programme.
                </p>
              </div>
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

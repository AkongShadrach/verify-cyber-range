
import AppShell from "@/components/layout/AppShell";
import Link from "next/link";

const lessons = [
  {
    number: "01",
    title: "Understanding the Security Operations Centre",
    description:
      "Explore what a SOC is, why organisations need one and how security operations support business protection.",
    duration: "25 minutes",
    type: "Core lesson",
    available: true,
  },
  {
    number: "02",
    title: "SOC Structure, Teams and Responsibilities",
    description:
      "Understand SOC roles, team structures, analyst responsibilities and how security teams collaborate.",
    duration: "30 minutes",
    type: "Core lesson",
    available: true,
  },
  {
    number: "03",
    title: "The SOC Monitoring and Detection Lifecycle",
    description:
      "Learn how security events are collected, monitored, detected, investigated and escalated.",
    duration: "30 minutes",
    type: "Core lesson",
    available: true,
  },
  {
    number: "04",
    title: "SOC Operations: A Real-World Case Study",
    description:
      "Follow a simulated security incident through the SOC workflow and understand how analysts respond.",
    duration: "35 minutes",
    type: "Case study",
    available: true,
  },
  {
    number: "05",
    title: "Module Knowledge Assessment",
    description:
      "Evaluate your understanding of SOC fundamentals through professional knowledge questions.",
    duration: "15 minutes",
    type: "Assessment",
    available: true,
  },
];

const objectives = [
  "Explain the purpose and functions of a Security Operations Centre.",
  "Identify common SOC roles and their responsibilities.",
  "Understand the difference between security monitoring, detection and response.",
  "Describe how security events become alerts and investigations.",
  "Explain how SOC analysts communicate findings and escalate incidents.",
];

const skills = [
  "SOC environment awareness",
  "Security monitoring fundamentals",
  "Incident escalation awareness",
  "Security operations workflow",
];

export default function SOCModuleOnePage() {
  return (
    <AppShell>
      <div className="min-h-screen px-6 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-9">

          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Link href="/academy" className="hover:text-cyan-400">
              Professional Academy
            </Link>
            <span>/</span>
            <Link
              href="/academy/soc-analyst"
              className="hover:text-cyan-400"
            >
              SOC Analyst
            </Link>
            <span>/</span>
            <span className="text-cyan-400">Module 01</span>
          </div>

          {/* Module Hero */}
          <section className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] via-[#0d1b30] to-[#101a2d] p-7 sm:p-10">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative max-w-3xl space-y-6">
              <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                SOC Analyst · Module 01
              </span>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Professional Academy
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Introduction to Security Operations
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                  Discover how professional Security Operations Centres
                  protect organisations, monitor digital environments,
                  identify threats and coordinate security investigations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  ["05", "Learning units"],
                  ["135 min", "Estimated duration"],
                  ["01", "Practical case study"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <p className="text-xl font-bold text-white">{value}</p>
                    <p className="text-xs text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Introduction and Objectives */}
          <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Module introduction
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white">
                Understanding the front line of cyber defence
              </h2>

              <p className="mt-4 text-sm leading-8 text-slate-400">
                A Security Operations Centre is a dedicated function within
                an organisation that monitors its digital environment,
                identifies potential security incidents and coordinates
                appropriate responses.
              </p>

              <p className="mt-3 text-sm leading-8 text-slate-400">
                SOC analysts work with security alerts, system events,
                network activity and investigation evidence to help
                organisations understand and manage cyber threats.
              </p>

              <p className="mt-3 text-sm leading-8 text-slate-400">
                This module establishes the foundation for understanding
                the people, processes and monitoring activities that make
                security operations possible.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Your learning objectives
              </p>

              <div className="mt-5 space-y-4">
                {objectives.map((objective) => (
                  <div key={objective} className="flex gap-3">
                    <span className="mt-0.5 text-cyan-400">✓</span>
                    <p className="text-sm leading-6 text-slate-300">
                      {objective}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Lesson Curriculum */}
          <section>
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Module curriculum
              </p>

              <h2 className="mt-2 text-2xl font-bold text-white">
                Lessons and learning activities
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Complete the learning units in sequence. Each unit builds
                knowledge needed for the practical investigation and
                assessment.
              </p>
            </div>

            <div className="space-y-4">
              {lessons.map((lesson) => {
                const lessonPath = `/academy/soc-analyst/modules/01/lessons/${lesson.number}`;

                const cardContent = (
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-lg font-bold ${
                        lesson.available
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                          : "border-cyan-500/20 bg-cyan-500/10 text-cyan-400"
                      }`}
                    >
                      {lesson.number}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-white">
                          {lesson.title}
                        </h3>

                        <span className="rounded-full border border-slate-700 px-2.5 py-1 text-xs text-slate-400">
                          {lesson.type}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-7 text-slate-400">
                        {lesson.description}
                      </p>

                      <p className="mt-3 text-xs text-slate-500">
                        <span>{lesson.duration}</span>
                        <span className="mx-2">·</span>
                        <span>
                          {lesson.available
                            ? "Learning content available"
                            : "Learning content being prepared"}
                        </span>
                      </p>
                    </div>

                    <div className="shrink-0">
                      {lesson.available ? (
                        <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-400">
                          <span>●</span>
                          Open lesson
                          <span>→</span>
                        </span>
                      ) : (
                        <span className="inline-flex rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-400">
                          Coming next
                        </span>
                      )}
                    </div>
                  </div>
                );

                return lesson.available ? (
                  <Link
                    key={lesson.number}
                    href={lessonPath}
                    className="block rounded-2xl border border-emerald-400/30 bg-[#111f33] transition duration-200 hover:border-emerald-400 hover:bg-[#152840] hover:shadow-lg hover:shadow-emerald-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    {cardContent}
                  </Link>
                ) : (
                  <div
                    key={lesson.number}
                    aria-disabled="true"
                    className="rounded-2xl border border-white/10 bg-[#111f33] transition hover:border-cyan-500/30"
                  >
                    {cardContent}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Skills and Practical Application */}
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Skills developed
              </p>

              <h2 className="mt-2 text-xl font-bold text-white">
                Your professional foundation
              </h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3 py-2 text-xs text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Practical application
              </p>

              <h2 className="mt-2 text-xl font-bold text-white">
                Think like a SOC analyst
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                You will examine how an organisation detects unusual
                activity, how an analyst reviews an alert, what evidence
                should be collected and when an incident should be
                escalated.
              </p>

              <p className="mt-3 text-xs leading-6 text-slate-500">
                Practical exercises will use controlled training scenarios
                and authorised environments.
              </p>
            </div>
          </section>

          {/* Navigation */}
          <div className="flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6">
            <Link
              href="/academy/soc-analyst"
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
            >
              ← Back to SOC Analyst
            </Link>

            <span className="rounded-xl bg-cyan-500/10 px-5 py-3 text-sm font-medium text-cyan-300">
              Module 01 · Learning dashboard
            </span>
          </div>

        </div>
      </div>
    </AppShell>
  );
}

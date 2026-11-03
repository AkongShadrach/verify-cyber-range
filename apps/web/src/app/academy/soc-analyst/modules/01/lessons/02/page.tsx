
"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import Link from "next/link";

const objectives = [
  "Explain common SOC organisational and operating models.",
  "Distinguish Tier 1, Tier 2 and Tier 3 analyst responsibilities.",
  "Identify the responsibilities of SOC managers and security engineers.",
  "Understand incident escalation and team collaboration.",
  "Explain the importance of shift handovers and investigation documentation.",
];

const questions = [
  {
    question: "What is the primary responsibility of a Tier 1 SOC analyst?",
    options: [
      "Designing the organisation's entire security architecture",
      "Monitoring alerts, performing initial triage and escalating suspicious activity",
      "Managing the organisation's financial department",
      "Approving all software development projects",
    ],
    answer: 1,
    explanation:
      "Tier 1 analysts commonly monitor security alerts, validate initial information, prioritise potential threats and escalate cases requiring deeper investigation.",
  },
  {
    question: "An alert requires detailed examination of multiple log sources and possible attack activity. Who would commonly handle this investigation?",
    options: [
      "A Tier 2 analyst",
      "A receptionist",
      "A human resources officer",
      "A procurement officer",
    ],
    answer: 0,
    explanation:
      "Tier 2 analysts commonly perform deeper investigations, correlate evidence, determine scope and support incident response activities.",
  },
  {
    question: "What is a typical responsibility of a Tier 3 SOC specialist?",
    options: [
      "Only acknowledge incoming alerts",
      "Delete every suspicious email without investigation",
      "Perform advanced threat hunting and complex security analysis",
      "Schedule employee holidays",
    ],
    answer: 2,
    explanation:
      "Tier 3 specialists commonly handle complex investigations, advanced threat hunting, detection improvement and specialist security analysis.",
  },
  {
    question: "Why are SOC shift handovers important?",
    options: [
      "They eliminate the need for investigation records",
      "They ensure ongoing investigations and important security information are communicated between shifts",
      "They allow analysts to ignore unresolved alerts",
      "They replace incident response procedures",
    ],
    answer: 1,
    explanation:
      "A structured handover helps maintain continuity, communicate outstanding investigations, identify urgent work and prevent important information from being lost.",
  },
  {
    question: "A Tier 1 analyst identifies evidence of possible account compromise. What is the appropriate next step?",
    options: [
      "Ignore the finding until the next shift",
      "Make unauthorised changes to the employee's account",
      "Document the findings and escalate through the approved incident procedure",
      "Delete the authentication logs",
    ],
    answer: 2,
    explanation:
      "Analysts should preserve relevant evidence, document their findings and follow the organisation's authorised escalation and response procedures.",
  },
];

const tiers = [
  {
    number: "01",
    name: "Tier 1 — Security Monitoring and Triage",
    role: "Initial detection and alert review",
    description:
      "Tier 1 analysts are commonly the first point of review for security alerts. They monitor incoming notifications, validate basic information, assess priority and determine whether an alert requires further investigation.",
    responsibilities: [
      "Monitor security alerts and dashboards.",
      "Review alert context and available evidence.",
      "Identify potential false positives.",
      "Prioritise alerts using established procedures.",
      "Document findings and escalate suspicious cases.",
    ],
    tools: ["SIEM dashboards", "Alert queues", "Basic log searches"],
  },
  {
    number: "02",
    name: "Tier 2 — Security Investigation and Analysis",
    role: "Detailed investigation and incident analysis",
    description:
      "Tier 2 analysts investigate escalated cases in greater depth. They correlate events across systems, examine suspicious activity, establish timelines and help determine the extent and impact of potential incidents.",
    responsibilities: [
      "Conduct detailed security investigations.",
      "Correlate endpoint, network and authentication logs.",
      "Identify affected accounts and systems.",
      "Develop investigation timelines.",
      "Recommend or coordinate appropriate escalation.",
    ],
    tools: ["SIEM queries", "EDR platforms", "Network analysis tools"],
  },
  {
    number: "03",
    name: "Tier 3 — Advanced Threat Analysis",
    role: "Complex investigations and threat hunting",
    description:
      "Tier 3 specialists handle advanced or particularly complex security problems. Their work may include proactive threat hunting, malware analysis, advanced forensic investigation and improving detection capabilities.",
    responsibilities: [
      "Conduct advanced threat hunting.",
      "Investigate complex security incidents.",
      "Analyse sophisticated attack techniques.",
      "Develop and improve detection rules.",
      "Provide specialist guidance to other analysts.",
    ],
    tools: ["Threat hunting platforms", "Forensic tools", "Advanced detection engineering"],
  },
];

const supportingRoles = [
  {
    title: "SOC Manager",
    description:
      "Oversees SOC operations, staffing, performance, service quality, reporting and alignment with organisational security objectives.",
  },
  {
    title: "Security Engineer",
    description:
      "Deploys, maintains and improves security technologies, integrations, monitoring infrastructure and detection capabilities.",
  },
  {
    title: "Incident Response Specialist",
    description:
      "Coordinates structured incident response activities, including investigation, containment, eradication and recovery in collaboration with authorised teams.",
  },
  {
    title: "Threat Intelligence Analyst",
    description:
      "Researches threat actors, attack indicators, tactics and techniques to help the SOC understand and anticipate relevant threats.",
  },
];

const teamStages = [
  {
    number: "01",
    title: "Detection",
    description:
      "A monitoring platform generates an alert after detecting suspicious activity.",
  },
  {
    number: "02",
    title: "Initial triage",
    description:
      "A Tier 1 analyst reviews the alert, validates its context and records initial findings.",
  },
  {
    number: "03",
    title: "Investigation",
    description:
      "A Tier 2 analyst examines related evidence, correlates events and determines the potential impact.",
  },
  {
    number: "04",
    title: "Advanced analysis",
    description:
      "A Tier 3 specialist provides deeper analysis when the investigation requires advanced expertise.",
  },
  {
    number: "05",
    title: "Response coordination",
    description:
      "The incident response team and authorised system owners coordinate appropriate actions.",
  },
  {
    number: "06",
    title: "Documentation",
    description:
      "The team records findings, decisions, actions and lessons that can improve future security operations.",
  },
];

export default function LessonTwoPage() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  return (
    <AppShell>
      <div className="min-h-screen px-6 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl space-y-9">

          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Link href="/academy" className="hover:text-cyan-400">
              Professional Academy
            </Link>
            <span>/</span>
            <Link href="/academy/soc-analyst" className="hover:text-cyan-400">
              SOC Analyst
            </Link>
            <span>/</span>
            <Link
              href="/academy/soc-analyst/modules/01"
              className="hover:text-cyan-400"
            >
              Module 01
            </Link>
            <span>/</span>
            <span className="text-cyan-400">Lesson 02</span>
          </div>

          {/* Hero */}
          <section className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] via-[#0d1b30] to-[#101a2d] p-7 sm:p-10">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  SOC Analyst · Module 01
                </span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  Active lesson
                </span>
              </div>

              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Lesson 02 · Core lesson
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  SOC Structure, Teams and Responsibilities
                </h1>

                <p className="mt-5 text-base leading-8 text-slate-300">
                  Understand how professional Security Operations Centres
                  organise their teams, distribute responsibilities,
                  investigate threats and coordinate security operations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  ["30 min", "Estimated duration"],
                  ["03", "Analyst tiers"],
                  ["05", "Knowledge questions"],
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

          {/* Objectives */}
          <section className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Before you begin
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              What you will learn
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {objectives.map((objective) => (
                <div key={objective} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-sm text-cyan-400">
                    ✓
                  </span>
                  <p className="text-sm leading-7 text-slate-300">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 1 */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 01
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                How is a SOC organised?
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                A Security Operations Centre requires a coordinated
                organisational structure. People must understand their
                responsibilities, how investigations are assigned and
                how information moves between different levels of
                security expertise.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                Many SOCs use a tiered analyst model. This structure
                helps distribute work according to complexity,
                experience and investigative requirements. It also
                provides a defined escalation path when an alert
                requires additional expertise.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                However, not every organisation uses the same model.
                Smaller SOC teams may combine responsibilities,
                while larger organisations may have specialised
                investigation, detection engineering and threat
                intelligence teams.
              </p>

              <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
                <h3 className="font-semibold text-cyan-300">
                  Important distinction
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  SOC tiers describe common responsibility and
                  escalation arrangements. They do not represent
                  a universal organisational chart or guarantee
                  that every SOC has exactly three tiers.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Tiers */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 02
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Understanding the three analyst tiers
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Each tier contributes a different level of analysis
                and investigative expertise.
              </p>
            </div>

            <div className="space-y-5">
              {tiers.map((tier) => (
                <div
                  key={tier.number}
                  className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 font-bold text-cyan-400">
                      {tier.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {tier.name}
                      </h3>
                      <p className="mt-1 text-xs text-cyan-300">
                        {tier.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-8 text-slate-300">
                    {tier.description}
                  </p>

                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Key responsibilities
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {tier.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2 text-sm leading-6 text-slate-300"
                          >
                            <span className="text-cyan-400">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Common tools and environments
                      </h4>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {tier.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3 py-2 text-xs text-cyan-200"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Supporting roles */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 03
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Supporting SOC roles
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Analysts are only one part of an effective security
                operations function. Additional professionals provide
                leadership, technical expertise and specialist
                incident response capabilities.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {supportingRoles.map((role) => (
                  <div
                    key={role.title}
                    className="rounded-xl border border-white/10 bg-[#0c192b] p-5"
                  >
                    <h3 className="font-semibold text-white">
                      {role.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {role.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 4: Operating models */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 04
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                SOC operating models
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Organisations choose different ways to operate their
                security operations functions depending on their
                resources, requirements, risk exposure and available
                expertise.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "In-house SOC",
                    description:
                      "The organisation employs and manages its own SOC personnel, tools and operational processes.",
                  },
                  {
                    title: "Managed SOC",
                    description:
                      "An external security provider delivers agreed monitoring and security operations services.",
                  },
                  {
                    title: "Co-managed SOC",
                    description:
                      "Internal security staff collaborate with an external provider, sharing responsibilities and expertise.",
                  },
                  {
                    title: "Virtual or distributed SOC",
                    description:
                      "Security professionals work across different locations while using shared tools and coordinated procedures.",
                  },
                ].map((model) => (
                  <div
                    key={model.title}
                    className="rounded-xl border border-white/10 bg-[#0c192b] p-5"
                  >
                    <h3 className="font-semibold text-white">
                      {model.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {model.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 5: Workflow */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 05
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Team collaboration and escalation
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Security investigations frequently involve multiple
                analysts and specialist teams. An effective escalation
                process ensures that the right people receive the
                necessary information at the right time.
              </p>

              <div className="mt-7 space-y-5">
                {teamStages.map((stage, index) => (
                  <div key={stage.number} className="relative flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-sm font-bold text-cyan-400">
                        {stage.number}
                      </div>
                      {index !== teamStages.length - 1 && (
                        <div className="mt-2 h-8 w-px bg-cyan-500/20" />
                      )}
                    </div>
                    <div className="pb-3">
                      <h3 className="font-semibold text-white">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
                <h3 className="font-semibold text-cyan-300">
                  Shift handovers
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  SOC analysts must communicate unresolved alerts,
                  investigation status, outstanding actions, relevant
                  evidence and urgent risks when transferring
                  responsibilities between shifts. Accurate records
                  help ensure operational continuity.
                </p>
              </div>
            </div>
          </section>

          {/* Case study */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Applied knowledge
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Inside a SOC investigation
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-amber-400/20 bg-[#111f33]">
              <div className="border-b border-amber-400/20 bg-amber-400/5 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                  Fictional training case study
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Suspicious activity involving a finance employee account
                </h3>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <p className="text-sm leading-8 text-slate-300">
                  A company's SIEM generates an alert after an
                  employee account records several unsuccessful
                  login attempts followed by a successful login
                  from an unfamiliar location. The account also
                  accesses a sensitive internal application.
                </p>

                <div className="rounded-xl border border-white/10 bg-[#0c192b] p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Investigation timeline
                  </h4>

                  <div className="mt-4 space-y-4">
                    {[
                      ["09:10", "SIEM generates an authentication alert."],
                      ["09:14", "Tier 1 analyst reviews and prioritises the alert."],
                      ["09:25", "Case is escalated to Tier 2 for investigation."],
                      ["09:50", "Tier 2 correlates login records and application activity."],
                      ["10:05", "Tier 3 is consulted for advanced analysis."],
                      ["10:20", "Incident response team receives documented findings."],
                    ].map(([time, event]) => (
                      <div key={time} className="flex gap-4">
                        <span className="w-14 shrink-0 text-sm font-semibold text-cyan-400">
                          {time}
                        </span>
                        <p className="text-sm leading-6 text-slate-300">
                          {event}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-white">
                    What each team contributes
                  </h4>

                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {[
                      {
                        name: "Tier 1",
                        contribution:
                          "Identifies the alert, validates initial details and escalates the case.",
                      },
                      {
                        name: "Tier 2",
                        contribution:
                          "Correlates authentication and application evidence to establish the scope.",
                      },
                      {
                        name: "Tier 3",
                        contribution:
                          "Provides advanced analysis and supports complex investigative questions.",
                      },
                    ].map((team) => (
                      <div
                        key={team.name}
                        className="rounded-xl border border-white/10 bg-[#0c192b] p-4"
                      >
                        <h5 className="font-semibold text-cyan-300">
                          {team.name}
                        </h5>
                        <p className="mt-2 text-xs leading-6 text-slate-400">
                          {team.contribution}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                  <h4 className="font-semibold text-emerald-300">
                    Professional takeaway
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    An effective SOC does not depend on one analyst
                    doing everything. It relies on clear responsibilities,
                    evidence-based escalation, communication and
                    coordinated action. The timeline above is an
                    illustrative workflow, not a mandatory sequence
                    for every organisation.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Knowledge assessment */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Knowledge assessment
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Test your understanding
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Answer all five questions to assess your understanding
                of SOC structures, roles and responsibilities.
              </p>
            </div>

            <div className="space-y-5">
              {questions.map((question, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    Question {index + 1} of {questions.length}
                  </p>

                  <h3 className="mt-3 font-semibold leading-7 text-white">
                    {question.question}
                  </h3>

                  <div className="mt-5 space-y-3">
                    {question.options.map((option, optionIndex) => {
                      const selected = answers[index] === optionIndex;
                      const correct = question.answer === optionIndex;

                      let optionStyle =
                        "border-white/10 bg-[#0c192b] text-slate-300 hover:border-cyan-500/40";

                      if (selected) {
                        optionStyle =
                          "border-cyan-400 bg-cyan-400/10 text-white";
                      }

                      if (submitted && correct) {
                        optionStyle =
                          "border-emerald-400/40 bg-emerald-400/10 text-emerald-300";
                      } else if (submitted && selected && !correct) {
                        optionStyle =
                          "border-red-400/40 bg-red-400/10 text-red-300";
                      }

                      return (
                        <button
                          key={optionIndex}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((previous) => ({
                              ...previous,
                              [index]: optionIndex,
                            }))
                          }
                          className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm leading-6 transition ${optionStyle} disabled:cursor-default`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-semibold">
                            {String.fromCharCode(65 + optionIndex)}
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-5 rounded-xl border border-white/10 bg-[#0c192b] p-4">
                      <p
                        className={`text-sm font-semibold ${
                          answers[index] === question.answer
                            ? "text-emerald-400"
                            : "text-red-400"
                        }`}
                      >
                        {answers[index] === question.answer
                          ? "Correct answer"
                          : "Incorrect answer"}
                      </p>

                      <p className="mt-2 text-sm leading-7 text-slate-400">
                        {question.explanation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!submitted ? (
              <button
                type="button"
                disabled={Object.keys(answers).length !== questions.length}
                onClick={() => setSubmitted(true)}
                className="rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-[#061321] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Submit knowledge assessment
              </button>
            ) : (
              <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  Assessment result
                </p>

                <h3 className="mt-3 text-3xl font-bold text-white">
                  {score} / {questions.length}
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {score === questions.length
                    ? "Excellent work. You answered every question correctly."
                    : score >= 3
                    ? "Good effort. Review the explanations to strengthen your understanding."
                    : "Keep learning. Revisit the lesson sections and try again."}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="mt-5 rounded-xl border border-cyan-400/30 px-5 py-3 text-sm font-medium text-cyan-300 transition hover:bg-cyan-400/10"
                >
                  Retake assessment
                </button>
              </div>
            )}
          </section>

                   {/* Lesson navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7">
            <Link
              href="/academy/soc-analyst/modules/01/lessons/01"
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
            >
              ← Previous lesson
            </Link>

            <Link
              href="/academy/soc-analyst/modules/01/lessons/03"
              className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400/20"
            >
              Next lesson →
            </Link>
          </div>

          <p className="text-center text-xs leading-6 text-slate-500">
            This knowledge assessment is for training purposes.
            Results are currently held in the active browser session
            and are not yet saved to a learner account.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

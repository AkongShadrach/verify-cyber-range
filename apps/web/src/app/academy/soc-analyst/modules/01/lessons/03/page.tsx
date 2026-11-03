
"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import Link from "next/link";

const objectives = [
  "Explain the difference between security events, alerts and incidents.",
  "Understand how organisations collect and centralise security logs.",
  "Identify common sources of security monitoring data.",
  "Understand how SIEM platforms support security monitoring and detection.",
  "Explain alert triage, correlation, prioritisation and escalation.",
];

const questions = [
  {
    question: "What is a security event?",
    options: [
      "Any observable activity or occurrence recorded by a system or security device",
      "Only a confirmed cyberattack",
      "A document created by a SOC manager",
      "A completed incident response report",
    ],
    answer: 0,
    explanation:
      "A security event is an observable occurrence, such as a login, file access, network connection or system change. Events may be completely normal or potentially suspicious.",
  },
  {
    question: "What is the primary purpose of a SIEM platform?",
    options: [
      "To replace every employee in the SOC",
      "To collect, centralise, correlate and analyse security event data",
      "To guarantee that cyberattacks never happen",
      "To automatically delete every suspicious file",
    ],
    answer: 1,
    explanation:
      "Security Information and Event Management platforms collect and analyse data from multiple sources, helping analysts identify patterns and investigate potential threats.",
  },
  {
    question: "What is the difference between an alert and a confirmed incident?",
    options: [
      "There is no difference",
      "An alert always proves that an attacker is present",
      "An alert indicates activity requiring attention, while an incident is an event or series of events assessed as having compromised or threatening security",
      "An incident is simply an ordinary system login",
    ],
    answer: 2,
    explanation:
      "An alert signals that activity deserves review. Investigation is needed to determine whether it represents a genuine security incident.",
  },
  {
    question: "Why is log correlation useful during an investigation?",
    options: [
      "It removes the need to examine evidence",
      "It connects related activities across different systems and data sources",
      "It prevents all users from accessing the network",
      "It automatically proves who committed an attack",
    ],
    answer: 1,
    explanation:
      "Correlation helps analysts connect related events, such as unusual authentication activity followed by suspicious access to an application.",
  },
  {
    question: "A SIEM generates an alert for repeated failed logins followed by a successful login from an unusual location. What should the analyst do first?",
    options: [
      "Immediately delete the user's account",
      "Ignore the alert because successful login occurred",
      "Review the alert context, examine relevant authentication records and follow the triage procedure",
      "Delete the authentication logs",
    ],
    answer: 2,
    explanation:
      "The analyst should validate the alert, examine available evidence, establish context and follow the approved investigation and escalation process before recommending action.",
  },
];

const monitoringSources = [
  {
    title: "Endpoint systems",
    description:
      "Computers, servers and other devices generate records about logins, processes, applications, file activity and security events.",
    examples: ["Windows Event Logs", "Linux system logs", "Endpoint Detection and Response"],
  },
  {
    title: "Network infrastructure",
    description:
      "Network devices provide visibility into connections, traffic flows, access attempts and communication between systems.",
    examples: ["Firewalls", "Routers", "Network intrusion detection systems"],
  },
  {
    title: "Identity and authentication",
    description:
      "Identity platforms record authentication attempts, account activity, access permissions and changes to user privileges.",
    examples: ["Active Directory", "Identity providers", "Multi-factor authentication logs"],
  },
  {
    title: "Applications and cloud services",
    description:
      "Applications and cloud platforms produce records about user activity, configuration changes, access requests and service operations.",
    examples: ["Web application logs", "Cloud audit logs", "API access records"],
  },
];

const lifecycle = [
  {
    number: "01",
    title: "Data collection",
    description:
      "Security devices, endpoints, servers, applications and cloud services generate events that are collected for monitoring.",
  },
  {
    number: "02",
    title: "Log aggregation and normalisation",
    description:
      "Collected records are centralised and converted into structured formats that make analysis and comparison easier.",
  },
  {
    number: "03",
    title: "Detection and correlation",
    description:
      "Detection rules and analytical techniques identify suspicious patterns, unusual behaviour and relationships between events.",
  },
  {
    number: "04",
    title: "Alert generation",
    description:
      "When monitoring logic identifies activity that meets a defined condition, the platform generates an alert for review.",
  },
  {
    number: "05",
    title: "Alert triage and investigation",
    description:
      "An analyst examines the alert, validates available evidence, assesses severity and determines the appropriate next action.",
  },
  {
    number: "06",
    title: "Escalation and response",
    description:
      "Confirmed or high-risk cases are escalated through approved procedures for further investigation and coordinated response.",
  },
  {
    number: "07",
    title: "Documentation and improvement",
    description:
      "Findings, decisions and outcomes are recorded. Lessons learned can improve detection rules and monitoring procedures.",
  },
];

const detectionMethods = [
  {
    title: "Signature-based detection",
    description:
      "Identifies activity that matches known patterns, indicators or previously documented threat characteristics.",
    example:
      "A security tool detects a file hash associated with a known malicious sample.",
  },
  {
    title: "Rule-based detection",
    description:
      "Uses predefined conditions to identify combinations of events that may indicate suspicious behaviour.",
    example:
      "An alert is generated after several failed authentication attempts followed by a successful login.",
  },
  {
    title: "Anomaly-based detection",
    description:
      "Identifies activity that differs significantly from an established baseline or expected behaviour.",
    example:
      "An account accesses an unusual volume of sensitive records outside its normal activity pattern.",
  },
  {
    title: "Behaviour-based detection",
    description:
      "Examines sequences of actions and behavioural patterns that may indicate malicious or compromised activity.",
    example:
      "A user account begins performing unusual administrative actions after an unexpected login.",
  },
];

const alertStages = [
  {
    title: "Validate",
    description:
      "Confirm what triggered the alert and check whether the underlying data is available and reliable.",
  },
  {
    title: "Establish context",
    description:
      "Identify the affected user, device, system, time, location and relevant historical activity.",
  },
  {
    title: "Assess severity",
    description:
      "Consider the potential impact, confidence of the detection and importance of the affected asset.",
  },
  {
    title: "Investigate",
    description:
      "Correlate relevant events, review evidence and determine whether the activity is benign or suspicious.",
  },
  {
    title: "Document and escalate",
    description:
      "Record findings and follow the organisation's approved escalation and incident management procedures.",
  },
];

export default function LessonThreePage() {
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
            <span className="text-cyan-400">Lesson 03</span>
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
                  Lesson 03 · Core lesson
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  The SOC Monitoring and Detection Lifecycle
                </h1>

                <p className="mt-5 text-base leading-8 text-slate-300">
                  Understand how security teams collect system activity,
                  analyse security events, identify suspicious behaviour,
                  investigate alerts and coordinate appropriate responses.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  ["30 min", "Estimated duration"],
                  ["07", "Monitoring stages"],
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
                Understanding security monitoring
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Security monitoring is the continuous observation and
                analysis of activity across an organisation's digital
                environment. Its purpose is to help identify suspicious
                behaviour, detect potential threats and provide security
                teams with information needed to investigate possible
                incidents.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                Modern organisations operate many connected systems.
                Employees use computers, mobile devices, cloud services,
                business applications and network resources. Each of
                these environments can generate useful security
                information.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                SOC analysts examine this information to understand
                what is happening, identify unusual activity and
                determine whether further investigation is necessary.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Visibility",
                    description:
                      "Understand activity across systems and networks.",
                  },
                  {
                    title: "Detection",
                    description:
                      "Identify suspicious patterns and potential threats.",
                  },
                  {
                    title: "Investigation",
                    description:
                      "Establish context and assess available evidence.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4"
                  >
                    <h3 className="font-semibold text-cyan-300">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 02
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Events, alerts and incidents
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Three terms are especially important in security
                operations: events, alerts and incidents. Understanding
                their differences helps analysts avoid treating every
                system activity as a confirmed attack.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Security event",
                    badge: "Recorded activity",
                    description:
                      "An observable occurrence recorded by a system, device or application. Examples include a login attempt, a file access operation or a network connection.",
                    example:
                      "An employee successfully signs in to a company account.",
                  },
                  {
                    title: "Security alert",
                    badge: "Requires attention",
                    description:
                      "A notification generated when monitoring rules, detection logic or analytical systems identify activity that may require investigation.",
                    example:
                      "A monitoring system detects multiple failed logins followed by an unusual successful login.",
                  },
                  {
                    title: "Security incident",
                    badge: "Investigated security concern",
                    description:
                      "An event or series of events assessed as having compromised or threatening the confidentiality, integrity or availability of information or systems.",
                    example:
                      "An investigation confirms that an unauthorised person accessed a company account and sensitive information.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-[#0c192b] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-semibold text-white">
                        {item.title}
                      </h3>
                      <span className="rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1 text-xs text-cyan-300">
                        {item.badge}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>

                    <p className="mt-3 text-xs leading-6 text-slate-500">
                      Example: {item.example}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-5">
                <h3 className="font-semibold text-amber-300">
                  Remember
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  An alert is not automatically proof of an attack.
                  Analysts must investigate the available evidence
                  before determining whether an incident has occurred.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 03
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Sources of security monitoring data
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Effective security monitoring depends on collecting
                information from different parts of an organisation's
                technology environment. Each source provides a different
                perspective on activity.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {monitoringSources.map((source) => (
                  <div
                    key={source.title}
                    className="rounded-xl border border-white/10 bg-[#0c192b] p-5"
                  >
                    <h3 className="font-semibold text-white">
                      {source.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {source.description}
                    </p>

                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Common sources
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {source.examples.map((example) => (
                        <span
                          key={example}
                          className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3 py-2 text-xs text-cyan-200"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 04
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                SIEM and centralised security monitoring
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                A Security Information and Event Management platform,
                commonly called a SIEM, helps organisations collect,
                centralise, analyse and correlate security-related data
                from different sources.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                Instead of examining every system independently,
                analysts can use a SIEM to search across collected
                records, identify patterns, investigate alerts and
                understand relationships between events.
              </p>

              <div className="mt-6 rounded-xl border border-cyan-500/20 bg-[#0c192b] p-5 sm:p-6">
                <h3 className="font-semibold text-cyan-300">
                  Simplified SIEM workflow
                </h3>

                <div className="mt-5 space-y-3">
                  {[
                    ["Data sources", "Endpoints, servers, firewalls and applications"],
                    ["Collection", "Security records are forwarded to the platform"],
                    ["Processing", "Records are parsed, structured and normalised"],
                    ["Analysis", "Rules and analytical techniques examine activity"],
                    ["Alerts", "Potentially suspicious patterns generate notifications"],
                    ["SOC analyst", "The analyst reviews, investigates and documents findings"],
                  ].map(([title, description], index) => (
                    <div key={title}>
                      <div className="rounded-xl border border-white/10 bg-[#111f33] p-4">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-xs font-bold text-cyan-400">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h4 className="text-sm font-semibold text-white">
                              {title}
                            </h4>
                            <p className="mt-1 text-xs leading-6 text-slate-400">
                              {description}
                            </p>
                          </div>
                        </div>
                      </div>

                      {index !== 5 && (
                        <div className="flex justify-center py-1 text-cyan-500/60">
                          ↓
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-5">
                <h3 className="font-semibold text-amber-300">
                  SIEM does not replace the analyst
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  A SIEM supports monitoring and detection, but its
                  output still requires context, investigation and
                  professional judgement. Poorly configured rules,
                  missing logs and incorrect assumptions can affect
                  detection quality.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 05
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Common detection methods
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {detectionMethods.map((method) => (
                <div
                  key={method.title}
                  className="rounded-2xl border border-white/10 bg-[#111f33] p-6"
                >
                  <h3 className="font-semibold text-white">
                    {method.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {method.description}
                  </p>

                  <div className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                      Example
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {method.example}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6 */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 06
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Alert triage and investigation
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Alert triage is the process of reviewing and prioritising
                security alerts to determine which require further
                investigation. Analysts must consider the available
                evidence, potential impact, confidence of the detection
                and urgency of the activity.
              </p>

              <div className="mt-6 space-y-4">
                {alertStages.map((stage, index) => (
                  <div key={stage.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-sm font-bold text-cyan-400">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div>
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

              <div className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                <h3 className="font-semibold text-emerald-300">
                  Professional practice
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Analysts should follow documented procedures,
                  preserve relevant records, avoid unsupported
                  conclusions and escalate cases according to
                  organisational policy.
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
                Monitoring a suspicious login
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-amber-400/20 bg-[#111f33]">
              <div className="border-b border-amber-400/20 bg-amber-400/5 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                  Fictional SOC training scenario
                </p>

                <h3 className="mt-2 text-xl font-bold text-white">
                  Unusual authentication activity on a finance account
                </h3>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <p className="text-sm leading-8 text-slate-300">
                  A financial services organisation monitors its
                  employee accounts using a centralised SIEM.
                  At 02:14, the platform identifies several failed
                  login attempts against a finance employee's account.
                  A successful login follows shortly afterwards
                  from an unfamiliar network location.
                </p>

                <div className="rounded-xl border border-white/10 bg-[#0c192b] p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Collected evidence
                  </h4>

                  <div className="mt-4 space-y-3">
                    {[
                      ["Authentication logs", "Multiple failed attempts followed by a successful login."],
                      ["Identity records", "The account belongs to a finance employee."],
                      ["Network information", "The successful login originated from an unfamiliar IP address."],
                      ["Application logs", "The account accessed a sensitive business application."],
                      ["Historical activity", "The login time and location differ from the user's usual pattern."],
                    ].map(([source, finding]) => (
                      <div
                        key={source}
                        className="rounded-lg border border-white/10 bg-[#111f33] p-4"
                      >
                        <p className="text-sm font-semibold text-cyan-300">
                          {source}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                          {finding}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-white">
                    How should the SOC respond?
                  </h4>

                  <div className="mt-4 space-y-3">
                    {[
                      "Review the original alert and confirm its triggering conditions.",
                      "Correlate authentication, identity and application records.",
                      "Check whether the activity is consistent with the user's expected behaviour.",
                      "Assess the possible impact and identify additional evidence.",
                      "Document the findings and escalate according to approved procedures.",
                    ].map((step, index) => (
                      <div key={step} className="flex gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-xs font-bold text-cyan-400">
                          {index + 1}
                        </span>
                        <p className="text-sm leading-7 text-slate-300">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                  <h4 className="font-semibold text-emerald-300">
                    Investigation lesson
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    A suspicious login is a reason to investigate,
                    not automatic proof of account compromise.
                    Correlating several independent data sources
                    provides stronger context and helps analysts
                    make evidence-based decisions.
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
                of security monitoring, SIEM and detection processes.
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
              href="/academy/soc-analyst/modules/01/lessons/02"
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
            >
              ← Previous lesson
            </Link>

            <Link
              href="/academy/soc-analyst/modules/01/lessons/04"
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

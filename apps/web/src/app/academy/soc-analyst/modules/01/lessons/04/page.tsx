
"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import Link from "next/link";

const objectives = [
  "Explain what security logs are and why they matter.",
  "Identify common log sources across Windows, Linux, networks and applications.",
  "Interpret authentication and access-related events.",
  "Recognise suspicious patterns in security records.",
  "Correlate events and reconstruct an investigation timeline.",
];

const questions = [
  {
    question: "What is the primary purpose of a security log?",
    options: [
      "To permanently block every user account",
      "To record activities and events occurring within a system or application",
      "To replace the organisation's security policies",
      "To automatically confirm every cyberattack",
    ],
    answer: 1,
    explanation:
      "Security logs provide records of activities and events. Analysts examine these records to understand system behaviour, investigate suspicious activity and establish what happened.",
  },
  {
    question: "In Windows Security auditing, which event ID commonly records a successful account logon?",
    options: ["4624", "4625", "1102", "7045"],
    answer: 0,
    explanation:
      "Windows Security Event ID 4624 commonly records a successful logon. Event ID 4625 records a failed logon. The surrounding context is important when interpreting either event.",
  },
  {
    question: "Which Linux file commonly contains authentication-related records on Debian and Ubuntu systems?",
    options: [
      "/etc/passwd",
      "/var/log/auth.log",
      "/home/user/Downloads",
      "/etc/hostname",
    ],
    answer: 1,
    explanation:
      "On Debian and Ubuntu systems, /var/log/auth.log commonly contains authentication-related records. Other Linux distributions may use different log locations or systemd journal facilities.",
  },
  {
    question: "Why is event correlation important during a SOC investigation?",
    options: [
      "It removes the need for accurate timestamps",
      "It allows analysts to connect related events across different sources",
      "It guarantees that every alert is a genuine incident",
      "It deletes duplicate records automatically in every platform",
    ],
    answer: 1,
    explanation:
      "Event correlation helps analysts connect authentication, network, endpoint and application records to establish a broader picture of suspicious activity.",
  },
  {
    question: "An analyst observes repeated failed logins followed by a successful login from an unfamiliar source. What is the best initial approach?",
    options: [
      "Immediately conclude that an attack is confirmed",
      "Delete all records to prevent further access",
      "Correlate authentication records, source information and subsequent account activity",
      "Ignore the activity because a successful login occurred",
    ],
    answer: 2,
    explanation:
      "A professional analyst examines the sequence, validates the records, reviews the source and investigates subsequent activity before determining whether the account is compromised.",
  },
];

const logSources = [
  {
    title: "Windows security logs",
    description:
      "Record security-related activity such as account logons, failed authentication, privilege use and account management.",
    examples: ["Successful logon: 4624", "Failed logon: 4625", "Audit log cleared: 1102"],
  },
  {
    title: "Linux authentication logs",
    description:
      "Provide records of authentication attempts, SSH access, privilege escalation and other security-related activities.",
    examples: ["SSH authentication", "sudo activity", "PAM authentication records"],
  },
  {
    title: "Network and firewall logs",
    description:
      "Record network connections, permitted and blocked traffic, source addresses and communication patterns.",
    examples: ["Firewall allow/deny records", "Connection attempts", "VPN access logs"],
  },
  {
    title: "Application and cloud logs",
    description:
      "Capture application activity, account access, configuration changes and interactions with cloud services.",
    examples: ["Application access", "Cloud audit events", "API activity"],
  },
];

const logLevels = [
  {
    name: "Informational",
    description:
      "Records ordinary system activity and successful operations.",
    example: "A user successfully signs in to an application.",
  },
  {
    name: "Warning",
    description:
      "Indicates an unusual or potentially problematic condition that may require attention.",
    example: "A service experiences repeated unsuccessful authentication attempts.",
  },
  {
    name: "Error",
    description:
      "Records an operation or service failure.",
    example: "An application fails to connect to an authentication service.",
  },
  {
    name: "Critical",
    description:
      "Indicates a serious failure or condition requiring urgent attention.",
    example: "A critical security service unexpectedly stops operating.",
  },
];

const windowsEvents = [
  {
    id: "4624",
    name: "Successful logon",
    significance:
      "Records a successful account logon. Review the account, logon type, source information and time.",
    category: "Authentication",
  },
  {
    id: "4625",
    name: "Failed logon",
    significance:
      "Records an unsuccessful logon attempt. Multiple attempts may indicate password guessing or another authentication problem.",
    category: "Authentication",
  },
  {
    id: "4672",
    name: "Special privileges assigned",
    significance:
      "Records assignment of special privileges to a new logon session. Examine the account and surrounding activity.",
    category: "Privilege activity",
  },
  {
    id: "4720",
    name: "User account created",
    significance:
      "Records creation of a user account. Check whether the action was authorised and who initiated it.",
    category: "Account management",
  },
  {
    id: "4728",
    name: "Member added to a security-enabled global group",
    significance:
      "Records a user being added to a security-enabled global group. Review the group and authorising administrator.",
    category: "Group management",
  },
  {
    id: "1102",
    name: "Audit log cleared",
    significance:
      "Records that the Windows Security audit log was cleared. This deserves investigation because it can affect audit visibility.",
    category: "Audit activity",
  },
];

const investigationStages = [
  {
    title: "Identify the relevant records",
    description:
      "Locate authentication, endpoint, network and application records associated with the affected account or system.",
  },
  {
    title: "Validate timestamps",
    description:
      "Check event times, time zones and clock consistency before combining records from different systems.",
  },
  {
    title: "Correlate the evidence",
    description:
      "Compare account names, source addresses, device identifiers, event types and related activities.",
  },
  {
    title: "Build the timeline",
    description:
      "Arrange events chronologically to understand the sequence of activity.",
  },
  {
    title: "Assess findings",
    description:
      "Determine what the records support, what remains uncertain and whether escalation is necessary.",
  },
  {
    title: "Document the investigation",
    description:
      "Record relevant evidence, timestamps, conclusions, uncertainties and recommended next steps.",
  },
];

const sampleLogs = [
  {
    time: "08:42:11",
    source: "Windows Security",
    event: "4624",
    account: "finance.user",
    activity: "Successful logon",
    status: "Normal",
  },
  {
    time: "09:17:03",
    source: "Windows Security",
    event: "4625",
    account: "finance.user",
    activity: "Failed logon",
    status: "Review",
  },
  {
    time: "09:17:08",
    source: "Windows Security",
    event: "4625",
    account: "finance.user",
    activity: "Failed logon",
    status: "Review",
  },
  {
    time: "09:17:15",
    source: "Windows Security",
    event: "4625",
    account: "finance.user",
    activity: "Failed logon",
    status: "Review",
  },
  {
    time: "09:19:41",
    source: "Windows Security",
    event: "4624",
    account: "finance.user",
    activity: "Successful logon",
    status: "Investigate",
  },
  {
    time: "09:23:12",
    source: "Application",
    event: "ACCESS",
    account: "finance.user",
    activity: "Sensitive application accessed",
    status: "Investigate",
  },
];

export default function LessonFourPage() {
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
            <span className="text-cyan-400">Lesson 04</span>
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
                  Lesson 04 · Core lesson
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Security Logs and Event Analysis
                </h1>

                <p className="mt-5 text-base leading-8 text-slate-300">
                  Learn how SOC analysts examine security records,
                  interpret system activity, identify suspicious
                  patterns and reconstruct events during a security
                  investigation.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  ["35 min", "Estimated duration"],
                  ["06", "Windows event examples"],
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
                Understanding security logs
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                A security log is a record of activity generated by
                an operating system, application, network device or
                security platform. Logs help organisations understand
                what happened within their digital environments and
                provide evidence that can support security investigations.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                Logs may record successful and unsuccessful logins,
                file access, account changes, network connections,
                service activity and administrative operations.
                They are valuable because they allow analysts to
                examine activity that may not be immediately visible
                through a security alert.
              </p>

              <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
                <h3 className="font-semibold text-cyan-300">
                  Why logs matter
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  A security alert may tell an analyst that something
                  unusual happened. Logs provide the underlying records
                  needed to examine when it happened, which account
                  was involved, what system was affected and what
                  other activity occurred around the same time.
                </p>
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
                Common log sources
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {logSources.map((source) => (
                <div
                  key={source.title}
                  className="rounded-2xl border border-white/10 bg-[#111f33] p-6"
                >
                  <h3 className="font-semibold text-white">
                    {source.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {source.description}
                  </p>

                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Examples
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
          </section>

          {/* Section 3 */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 03
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Understanding log severity and event IDs
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Logs may contain severity levels or event classifications
                that help analysts understand the nature of recorded
                activity. The exact labels and meanings depend on the
                logging platform and its configuration.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {logLevels.map((level) => (
                  <div
                    key={level.name}
                    className="rounded-xl border border-white/10 bg-[#0c192b] p-5"
                  >
                    <h3 className="font-semibold text-white">
                      {level.name}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {level.description}
                    </p>
                    <p className="mt-3 text-xs leading-6 text-cyan-300">
                      Example: {level.example}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <h3 className="text-lg font-bold text-white">
                  Important Windows Security Event IDs
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Windows records many security events using numerical
                  event identifiers. The following examples are
                  particularly useful during authentication and
                  account-related investigations.
                </p>

                <div className="mt-5 space-y-3">
                  {windowsEvents.map((event) => (
                    <div
                      key={event.id}
                      className="rounded-xl border border-white/10 bg-[#0c192b] p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 font-mono text-sm font-bold text-cyan-300">
                            {event.id}
                          </span>
                          <h4 className="font-semibold text-white">
                            {event.name}
                          </h4>
                        </div>

                        <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">
                          {event.category}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {event.significance}
                      </p>
                    </div>
                  ))}
                </div>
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
                Analysing authentication activity
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Authentication logs are among the most frequently
                examined records in a SOC. They help analysts
                understand who attempted to access a system,
                whether access was successful and when the activity
                occurred.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                Analysts should examine more than the event outcome.
                Account identity, source address, device, authentication
                method, time, location and subsequent activity may all
                be relevant.
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
                <div className="border-b border-white/10 bg-[#0c192b] px-5 py-4">
                  <h3 className="font-semibold text-white">
                    Example authentication records
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Illustrative training records
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left text-xs">
                    <thead className="bg-[#0c192b] text-slate-400">
                      <tr>
                        <th className="px-4 py-3">Time</th>
                        <th className="px-4 py-3">Event ID</th>
                        <th className="px-4 py-3">Account</th>
                        <th className="px-4 py-3">Activity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sampleLogs.slice(0, 5).map((log, index) => (
                        <tr
                          key={index}
                          className="border-t border-white/5 text-slate-300"
                        >
                          <td className="px-4 py-3 font-mono">{log.time}</td>
                          <td className="px-4 py-3 font-mono text-cyan-300">
                            {log.event}
                          </td>
                          <td className="px-4 py-3">{log.account}</td>
                          <td className="px-4 py-3">{log.activity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-5">
                <h3 className="font-semibold text-amber-300">
                  Avoid premature conclusions
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Repeated failed logins may result from a forgotten
                  password, a misconfigured application or a malicious
                  attempt. Analysts should investigate the context
                  rather than classify activity based on one indicator.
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
                Event correlation and timeline reconstruction
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Event correlation involves comparing records from
                different sources to identify relationships between
                activities. A single log entry may provide limited
                information, but several related records can reveal
                a more complete sequence of events.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                A timeline arranges relevant events chronologically.
                It helps analysts understand what happened first,
                which actions followed and how different systems
                were involved.
              </p>

              <div className="mt-6 space-y-4">
                {investigationStages.map((stage, index) => (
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

              <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
                <h3 className="font-semibold text-cyan-300">
                  Timestamp considerations
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Different systems may use different time zones,
                  timestamp formats or clock settings. Before
                  combining records, analysts should establish
                  the time basis and account for any clock
                  differences. Otherwise, a timeline may be misleading.
                </p>
              </div>
            </div>
          </section>

          {/* Practical investigation */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Applied investigation
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Examine the evidence
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-amber-400/20 bg-[#111f33]">
              <div className="border-b border-amber-400/20 bg-amber-400/5 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                  Fictional SOC investigation
                </p>

                <h3 className="mt-2 text-xl font-bold text-white">
                  Suspicious access to a finance employee account
                </h3>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <p className="text-sm leading-8 text-slate-300">
                  A SOC analyst receives an alert about unusual
                  authentication activity. The analyst retrieves
                  records from the Windows Security log and an
                  internal business application.
                </p>

                <div className="overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full min-w-[720px] text-left text-xs">
                    <thead className="bg-[#0c192b] text-slate-400">
                      <tr>
                        <th className="px-4 py-3">Time</th>
                        <th className="px-4 py-3">Source</th>
                        <th className="px-4 py-3">Event</th>
                        <th className="px-4 py-3">Account</th>
                        <th className="px-4 py-3">Activity</th>
                        <th className="px-4 py-3">Assessment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sampleLogs.map((log, index) => (
                        <tr
                          key={index}
                          className="border-t border-white/5 text-slate-300"
                        >
                          <td className="whitespace-nowrap px-4 py-3 font-mono">
                            {log.time}
                          </td>
                          <td className="px-4 py-3">{log.source}</td>
                          <td className="px-4 py-3 font-mono text-cyan-300">
                            {log.event}
                          </td>
                          <td className="px-4 py-3">{log.account}</td>
                          <td className="px-4 py-3">{log.activity}</td>
                          <td className="px-4 py-3">
                            <span
                              className={
                                log.status === "Normal"
                                  ? "text-emerald-400"
                                  : log.status === "Review"
                                  ? "text-amber-300"
                                  : "text-red-300"
                              }
                            >
                              {log.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h4 className="font-semibold text-white">
                    Investigation observations
                  </h4>

                  <ul className="mt-4 space-y-3">
                    {[
                      "The account had a successful login earlier in the morning.",
                      "Three failed authentication attempts occurred within a short period.",
                      "A successful login followed the failed attempts.",
                      "The account subsequently accessed a sensitive business application.",
                      "Additional source address, device and user activity records are needed to establish the full context.",
                    ].map((observation) => (
                      <li key={observation} className="flex gap-3">
                        <span className="mt-1 text-cyan-400">•</span>
                        <p className="text-sm leading-7 text-slate-300">
                          {observation}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                  <h4 className="font-semibold text-emerald-300">
                    Analyst conclusion
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    The sequence warrants further investigation.
                    However, the records shown do not establish
                    whether the successful login was authorised.
                    The analyst should obtain additional evidence,
                    document the findings and follow the appropriate
                    escalation process.
                  </p>
                </div>

                <p className="text-xs leading-6 text-slate-500">
                  All records and timestamps in this exercise are
                  fictional and intended for training. They are
                  simplified examples rather than complete raw
                  Windows or application log records.
                </p>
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
                of security logs and event analysis.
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
              href="/academy/soc-analyst/modules/01/lessons/03"
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
            >
              ← Previous lesson
            </Link>

            <Link
              href="/academy/soc-analyst/modules/01/lessons/05"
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

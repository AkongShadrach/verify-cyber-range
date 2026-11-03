
"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";

const questions = [
  {
    question: "What should an analyst do before beginning an investigation?",
    options: [
      "Delete suspicious files",
      "Understand the alert and establish the investigation scope",
      "Immediately shut down every affected system",
      "Notify the public",
    ],
    answer: 1,
    explanation:
      "An analyst should first understand the alert, identify the affected assets, establish scope and follow the organisation's investigation procedures.",
  },
  {
    question: "Which practice best protects digital evidence?",
    options: [
      "Modify files to make them easier to analyse",
      "Share evidence through personal messaging accounts",
      "Preserve original evidence and document every handling action",
      "Delete evidence after taking screenshots",
    ],
    answer: 2,
    explanation:
      "Evidence integrity depends on preservation, controlled access and documentation of how evidence is collected, transferred and examined.",
  },
  {
    question: "Why is an incident timeline important?",
    options: [
      "It makes reports longer",
      "It helps reconstruct the sequence of events",
      "It replaces the need for evidence",
      "It automatically identifies the attacker",
    ],
    answer: 1,
    explanation:
      "A timeline helps analysts correlate events and understand what happened, when it happened and how the incident developed.",
  },
  {
    question: "Which information should an incident report contain?",
    options: [
      "Only the analyst's opinion",
      "Only the name of the affected organisation",
      "Findings, supporting evidence, impact and recommended actions",
      "Unverified assumptions presented as facts",
    ],
    answer: 2,
    explanation:
      "A professional report should clearly communicate the incident, evidence, impact, investigation findings and recommended next steps.",
  },
  {
    question: "What should an analyst do when an investigation exceeds their authority?",
    options: [
      "Ignore the incident",
      "Make unauthorised changes to the system",
      "Escalate through the approved incident response process",
      "Publish the evidence online",
    ],
    answer: 2,
    explanation:
      "Analysts must work within their authority and escalate incidents to the appropriate response personnel when necessary.",
  },
];

export default function Lesson05Page() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const complete = answers.length === questions.length;

  function handleSubmit() {
    if (complete) setSubmitted(true);
  }

  function handleRetake() {
    setAnswers([]);
    setSubmitted(false);
  }

  return (
    <AppShell>
      <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Link href="/academy" className="hover:text-cyan-400">
              Academy
            </Link>
            <span>/</span>
            <Link
              href="/academy/soc-analyst"
              className="hover:text-cyan-400"
            >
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
            <span className="text-cyan-400">Lesson 05</span>
          </div>

          <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-slate-900 to-slate-950 p-6 sm:p-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Module 01 · Final Lesson
              </span>
              <span className="text-sm text-slate-400">
                25–35 minutes
              </span>
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Lesson 05
            </p>
            <h1 className="max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl">
              SOC Investigation and Incident Documentation
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
              Learn how SOC analysts investigate security incidents,
              preserve digital evidence, reconstruct events and communicate
              findings through professional incident reports.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs text-slate-400">
              <span className="rounded-lg bg-slate-800 px-3 py-2">
                Investigation
              </span>
              <span className="rounded-lg bg-slate-800 px-3 py-2">
                Evidence Handling
              </span>
              <span className="rounded-lg bg-slate-800 px-3 py-2">
                Incident Reporting
              </span>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-xl font-bold text-white">
              Learning Objectives
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              By the end of this lesson, you should be able to:
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Explain the stages of a SOC investigation.",
                "Identify and preserve relevant digital evidence.",
                "Understand evidence integrity and chain of custody.",
                "Build an incident timeline from available records.",
                "Document findings clearly and objectively.",
                "Prepare incident reports and escalation notes.",
              ].map((objective, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-xs font-bold text-cyan-400">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-slate-300">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Topic 01
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                The SOC Investigation Process
              </h2>
            </div>
            <p className="leading-7 text-slate-300">
              A SOC investigation is a structured process used to determine
              whether suspicious activity represents a security incident,
              understand its scope, identify supporting evidence and
              recommend appropriate actions.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  number: "01",
                  title: "Alert Review",
                  description:
                    "Examine the alert, its source, severity, affected asset and available context.",
                },
                {
                  number: "02",
                  title: "Initial Triage",
                  description:
                    "Determine whether the activity is suspicious, expected or potentially malicious.",
                },
                {
                  number: "03",
                  title: "Evidence Collection",
                  description:
                    "Collect relevant logs, timestamps, system records and other authorised evidence.",
                },
                {
                  number: "04",
                  title: "Analysis and Correlation",
                  description:
                    "Compare evidence from different sources to establish relationships between events.",
                },
                {
                  number: "05",
                  title: "Impact Assessment",
                  description:
                    "Determine affected accounts, systems, services and potential business consequences.",
                },
                {
                  number: "06",
                  title: "Documentation and Escalation",
                  description:
                    "Record findings and communicate the incident to the appropriate response team.",
                },
              ].map((stage) => (
                <div
                  key={stage.number}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-5"
                >
                  <span className="text-sm font-bold text-cyan-400">
                    STEP {stage.number}
                  </span>
                  <h3 className="mt-2 font-semibold text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Topic 02
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Evidence Collection and Preservation
              </h2>
            </div>
            <p className="leading-7 text-slate-300">
              Evidence is the information an analyst uses to support or
              challenge an investigation hypothesis. It may include
              authentication logs, endpoint records, network traffic,
              application logs, screenshots and security alerts.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["System Logs", "Authentication, operating system and application events."],
                ["Network Evidence", "Connection records, DNS queries, firewall logs and traffic captures."],
                ["Endpoint Evidence", "Process activity, file metadata and endpoint detection records."],
                ["Identity Evidence", "Login history, account changes and access permissions."],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-5"
                >
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
              <h3 className="font-semibold text-amber-300">
                Evidence Preservation Principles
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                <li>• Preserve original evidence whenever possible.</li>
                <li>• Record when, where and how evidence was collected.</li>
                <li>• Restrict access to authorised personnel.</li>
                <li>• Avoid unnecessary modification of source systems.</li>
                <li>• Use approved procedures for transferring and storing evidence.</li>
                <li>• Record cryptographic hashes when appropriate to help verify integrity.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Topic 03
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Chain of Custody
              </h2>
            </div>
            <p className="leading-7 text-slate-300">
              Chain of custody is the documented record of how evidence
              is collected, handled, transferred, stored and accessed.
              It helps demonstrate that evidence has been controlled
              throughout an investigation.
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full min-w-[550px] text-left text-sm">
                <thead className="bg-slate-800 text-slate-300">
                  <tr>
                    <th className="p-4">Record</th>
                    <th className="p-4">Example Information</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900 text-slate-400">
                  <tr>
                    <td className="p-4 font-medium text-white">Evidence ID</td>
                    <td className="p-4">EV-2026-001</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Collected By</td>
                    <td className="p-4">Authorised SOC analyst</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Collection Time</td>
                    <td className="p-4">Recorded date and time, including timezone</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Evidence Source</td>
                    <td className="p-4">Approved endpoint or log source</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Integrity Record</td>
                    <td className="p-4">Hash value, where applicable</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Transfer History</td>
                    <td className="p-4">Who received or accessed the evidence and when</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Topic 04
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Building an Incident Timeline
              </h2>
            </div>
            <p className="leading-7 text-slate-300">
              An incident timeline arranges relevant events in chronological
              order. Analysts use it to understand the sequence of activity
              and correlate records from different systems.
            </p>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="font-semibold text-white">
                Example: Suspicious Account Activity
              </h3>
              <div className="mt-5 space-y-5">
                {[
                  ["08:42", "Successful login", "An account authenticates from its usual location."],
                  ["09:13", "Failed login attempts", "Multiple unsuccessful authentication attempts are recorded."],
                  ["09:16", "Successful login", "A successful login appears from an unfamiliar IP address."],
                  ["09:20", "Account change", "A security setting is modified."],
                  ["09:24", "Security alert", "The monitoring platform generates a suspicious activity alert."],
                ].map(([time, title, description], index) => (
                  <div key={time} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="h-3 w-3 rounded-full border-2 border-cyan-400 bg-slate-900" />
                      {index !== 4 && (
                        <span className="mt-1 min-h-10 w-px bg-slate-700" />
                      )}
                    </div>
                    <div className="flex-1 pb-2">
                      <span className="text-xs font-semibold text-cyan-400">
                        {time}
                      </span>
                      <h4 className="mt-1 font-medium text-white">{title}</h4>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Illustrative fictional timeline. The events do not independently
                prove that an account was compromised.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Topic 05
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Incident Reports and Documentation
              </h2>
            </div>
            <p className="leading-7 text-slate-300">
              Incident documentation ensures that another analyst, incident
              responder or security manager can understand what was observed,
              what was investigated and what actions are required.
            </p>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="font-semibold text-white">
                Essential Incident Report Sections
              </h3>
              <div className="mt-4 space-y-3">
                {[
                  ["Incident Summary", "A concise description of the suspected or confirmed incident."],
                  ["Detection Details", "How the activity was detected, including alert identifiers and time."],
                  ["Affected Assets", "Accounts, devices, applications or services involved."],
                  ["Investigation Findings", "Evidence reviewed, observations and analysis."],
                  ["Impact Assessment", "Known or suspected operational and security impact."],
                  ["Actions Taken", "Approved containment or response actions already performed."],
                  ["Recommendations", "Proposed next steps, remediation and prevention measures."],
                  ["Escalation Details", "Responsible team, priority and outstanding decisions."],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="flex gap-3 border-b border-slate-800 pb-3 last:border-0 last:pb-0"
                  >
                    <span className="mt-1 text-cyan-400">✓</span>
                    <div>
                      <h4 className="text-sm font-medium text-white">{title}</h4>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
              <h3 className="font-semibold text-emerald-300">
                Professional Documentation Rule
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Separate confirmed facts from assumptions and hypotheses.
                Never present an unverified suspicion as an established fact.
                Use clear timestamps, identify evidence sources and explain
                the limitations of your findings.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Practical Case Study
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                The Unusual Finance Account Login
              </h2>
            </div>
            <p className="leading-7 text-slate-300">
              A fictional financial organisation receives an alert involving
              an employee account. The account has recorded several failed
              login attempts followed by a successful login from an unfamiliar
              network.
            </p>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold text-white">
                  Investigation Evidence
                </h3>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-300">
                  Suspicious Activity
                </span>
              </div>
              <div className="mt-4 space-y-3 text-sm">
                {[
                  ["Account", "finance.employee01"],
                  ["Activity", "Repeated failed logins"],
                  ["Subsequent Event", "Successful login from unfamiliar IP"],
                  ["Additional Observation", "Security setting changed"],
                  ["Detection", "Identity monitoring alert"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 border-b border-slate-800 pb-3 sm:flex-row sm:justify-between"
                  >
                    <span className="text-slate-400">{label}</span>
                    <span className="font-medium text-slate-200 sm:text-right">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
              <h3 className="font-semibold text-cyan-300">
                Your Investigation Tasks
              </h3>
              <ol className="mt-3 list-inside list-decimal space-y-2 text-sm leading-6 text-slate-300">
                <li>Identify the relevant authentication records.</li>
                <li>Establish the sequence of suspicious events.</li>
                <li>Identify the affected account and systems.</li>
                <li>Document what is confirmed and what remains uncertain.</li>
                <li>Preserve relevant evidence using approved procedures.</li>
                <li>Prepare an investigation summary and escalate appropriately.</li>
              </ol>
            </div>

            <p className="text-sm leading-6 text-slate-400">
              Important: This is a learning scenario, not a live investigation.
              The available information is insufficient to conclude that the
              account was definitively compromised.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-700 bg-slate-900 p-6 sm:p-8">
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Knowledge Check
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Lesson 05 Assessment
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Answer all five questions to complete this lesson assessment.
              </p>
            </div>

            <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all"
                style={{ width: `${(answers.length / questions.length) * 100}%` }}
              />
            </div>
            <p className="mb-6 text-xs text-slate-400">
              {answers.length} of {questions.length} questions answered
            </p>

            <div className="space-y-7">
              {questions.map((question, index) => (
                <div
                  key={index}
                  className="border-b border-slate-800 pb-6 last:border-0"
                >
                  <p className="font-semibold leading-6 text-white">
                    <span className="mr-2 text-cyan-400">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    {question.question}
                  </p>

                  <div className="mt-4 space-y-2">
                    {question.options.map((option, optionIndex) => {
                      const selected = answers[index] === optionIndex;
                      const correct = question.answer === optionIndex;

                      let style =
                        "border-slate-700 bg-slate-950 text-slate-300 hover:border-cyan-500/50";

                      if (selected && !submitted) {
                        style =
                          "border-cyan-400 bg-cyan-500/10 text-white";
                      }

                      if (submitted && correct) {
                        style =
                          "border-emerald-500/50 bg-emerald-500/10 text-emerald-300";
                      } else if (submitted && selected) {
                        style =
                          "border-red-500/50 bg-red-500/10 text-red-300";
                      }

                      return (
                        <button
                          key={optionIndex}
                          type="button"
                          disabled={submitted}
                          onClick={() => {
                            setAnswers((previous) => {
                              const updated = [...previous];
                              updated[index] = optionIndex;
                              return updated;
                            });
                          }}
                          className={`w-full rounded-xl border p-4 text-left text-sm transition ${style} ${
                            submitted ? "cursor-default" : "cursor-pointer"
                          }`}
                        >
                          <span className="mr-3 font-semibold opacity-60">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-3 rounded-lg bg-slate-950 p-4">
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
                      <p className="mt-2 text-sm leading-6 text-slate-400">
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
                onClick={handleSubmit}
                disabled={!complete}
                className="mt-6 w-full rounded-xl bg-emerald-500 px-6 py-4 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
              >
                Submit Assessment
              </button>
            ) : (
              <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-6 text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">
                  Your Assessment Result
                </p>
                <p className="mt-3 text-4xl font-bold text-white">
                  {score}/{questions.length}
                </p>
                <p
                  className={`mt-2 font-semibold ${
                    score >= 4 ? "text-emerald-400" : "text-amber-400"
                  }`}
                >
                  {score === 5
                    ? "Excellent work!"
                    : score >= 4
                    ? "Very good performance!"
                    : score >= 3
                    ? "Good effort. Review the explanations."
                    : "Keep learning and try again."}
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  {Math.round((score / questions.length) * 100)}% correct
                </p>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="mt-5 rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  Retake Assessment
                </button>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Module 01 Complete
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white">
              You have reached the end of the SOC Foundations module.
            </h2>
            <p className="mt-3 leading-7 text-slate-300">
              You have explored the SOC environment, team structure,
              monitoring and detection, security logs, investigation,
              evidence preservation and incident documentation.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Completing this lesson does not automatically award a formal
              professional certification. Assessment results are currently
              held in the active browser session and are not saved to your
              learner profile.
            </p>
          </section>

          <div className="flex flex-col gap-3 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/academy/soc-analyst/modules/01/lessons/04"
              className="rounded-xl border border-slate-700 px-6 py-3 text-center text-sm font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              ← Previous Lesson
            </Link>

            <Link
              href="/academy/soc-analyst/modules/01"
              className="rounded-xl bg-emerald-500 px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Complete Module →
            </Link>
          </div>
        </div>
      </main>
    </AppShell>
  );
}

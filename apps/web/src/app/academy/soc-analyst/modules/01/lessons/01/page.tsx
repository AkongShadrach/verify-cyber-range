
"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import Link from "next/link";

const questions = [
  {
    question: "What is the primary purpose of a Security Operations Centre?",
    options: [
      "To develop websites and mobile applications",
      "To monitor, detect, investigate and coordinate responses to security threats",
      "To manage an organisation's financial transactions",
      "To replace every employee's computer",
    ],
    answer: 1,
    explanation:
      "A SOC provides a coordinated security function for monitoring environments, identifying potential threats, investigating incidents and supporting appropriate responses.",
  },
  {
    question: "Which of the following is an example of a security event?",
    options: [
      "An employee successfully printing a document",
      "A scheduled office meeting",
      "A user attempting to log in to an account",
      "An employee taking a lunch break",
    ],
    answer: 2,
    explanation:
      "A login attempt is an observable activity recorded by a system. It becomes more significant when its context suggests suspicious behaviour.",
  },
  {
    question: "A SOC analyst receives an alert about repeated failed login attempts. What should happen first?",
    options: [
      "Immediately delete the affected account",
      "Ignore the alert because failed logins are always harmless",
      "Review the alert and investigate its context and supporting evidence",
      "Shut down the entire organisation's network",
    ],
    answer: 2,
    explanation:
      "An analyst should validate and investigate an alert before deciding whether escalation or containment is necessary.",
  },
];

const learningPoints = [
  "Explain what a Security Operations Centre is.",
  "Describe why organisations establish SOC functions.",
  "Identify the core activities performed by SOC teams.",
  "Distinguish security events, alerts and incidents.",
  "Explain how analysts investigate and escalate suspicious activity.",
];

export default function LessonOnePage() {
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
            <span className="text-cyan-400">Lesson 01</span>
          </div>

          {/* Lesson header */}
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
                  Lesson 01 · Core lesson
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Understanding the Security Operations Centre
                </h1>

                <p className="mt-5 text-base leading-8 text-slate-300">
                  Discover how security operations teams protect
                  organisations, monitor digital environments, identify
                  suspicious activity and coordinate responses to
                  cybersecurity threats.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-xl font-bold text-white">25 min</p>
                  <p className="text-xs text-slate-400">Estimated duration</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-xl font-bold text-white">05</p>
                  <p className="text-xs text-slate-400">Learning sections</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-xl font-bold text-white">03</p>
                  <p className="text-xs text-slate-400">Knowledge questions</p>
                </div>
              </div>
            </div>
          </section>

          {/* Learning objectives */}
          <section className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Before you begin
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              What you will learn
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              By the end of this lesson, you should be able to:
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {learningPoints.map((point) => (
                <div key={point} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-sm text-cyan-400">
                    ✓
                  </span>
                  <p className="text-sm leading-7 text-slate-300">{point}</p>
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
                What is a Security Operations Centre?
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                A Security Operations Centre (SOC) is a dedicated
                organisational function responsible for monitoring,
                analysing and responding to cybersecurity threats and
                suspicious activities affecting an organisation's
                information systems, networks and digital assets.
              </p>

              <p className="mt-5 text-sm leading-8 text-slate-300">
                A SOC brings together people, processes and technology
                to help an organisation understand what is happening
                within its digital environment and determine whether
                an activity represents a security risk.
              </p>

              <p className="mt-5 text-sm leading-8 text-slate-300">
                Depending on the organisation, a SOC may operate
                internally, through an external managed security
                provider, or through a combination of both. Some
                organisations operate continuously, while others
                provide monitoring during defined operating hours.
              </p>

              <div className="mt-7 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
                <h3 className="font-semibold text-cyan-300">
                  Professional insight
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  A SOC is not simply a room filled with computer
                  screens. It is an organised security capability
                  designed to turn technical observations into
                  informed security decisions and coordinated action.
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
                Why do organisations need a SOC?
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Organisations depend on digital systems to manage
                communications, financial transactions, customer
                information, operations and business services.
                These systems can be exposed to threats such as
                phishing, credential theft, malware, unauthorised
                access and data breaches.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                Without an organised security monitoring and
                investigation function, suspicious activities may
                remain unnoticed or take too long to investigate.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Early threat detection",
                    description:
                      "Identify suspicious activity before it develops into a more serious security incident.",
                  },
                  {
                    title: "Continuous visibility",
                    description:
                      "Build an understanding of security events across systems, users and networks.",
                  },
                  {
                    title: "Incident investigation",
                    description:
                      "Examine alerts, gather evidence and determine what may have happened.",
                  },
                  {
                    title: "Coordinated response",
                    description:
                      "Support the appropriate teams with escalation, containment and recovery activities.",
                  },
                  {
                    title: "Threat awareness",
                    description:
                      "Recognise emerging attack patterns and use intelligence to improve detection.",
                  },
                  {
                    title: "Security improvement",
                    description:
                      "Use lessons from investigations to strengthen monitoring and security controls.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-[#0c192b] p-5"
                  >
                    <h3 className="font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                ))}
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
                Core functions of a SOC
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                SOC teams perform several connected activities.
                The exact responsibilities depend on the size,
                structure and maturity of the organisation.
              </p>

              <div className="mt-7 space-y-5">
                {[
                  {
                    number: "01",
                    title: "Security monitoring",
                    description:
                      "Observe security-related activity from endpoints, servers, applications, networks and other monitored sources.",
                  },
                  {
                    number: "02",
                    title: "Threat detection",
                    description:
                      "Identify patterns or behaviours that may indicate malicious activity, policy violations or security weaknesses.",
                  },
                  {
                    number: "03",
                    title: "Alert triage",
                    description:
                      "Review alerts, determine their relevance, assess potential severity and prioritise investigation.",
                  },
                  {
                    number: "04",
                    title: "Incident investigation",
                    description:
                      "Examine available evidence, establish timelines, identify affected assets and develop evidence-based findings.",
                  },
                  {
                    number: "05",
                    title: "Incident escalation and response support",
                    description:
                      "Communicate findings to the appropriate responders and support authorised containment and recovery activities.",
                  },
                  {
                    number: "06",
                    title: "Reporting and improvement",
                    description:
                      "Document investigations, communicate risks and identify opportunities to improve security monitoring.",
                  },
                ].map((item) => (
                  <div key={item.number} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-sm font-bold text-cyan-400">
                      {item.number}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">
                        {item.description}
                      </p>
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
                People, processes and technology
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300">
                Effective security operations depend on three
                connected elements. Technology provides visibility,
                processes establish consistency, and people apply
                professional judgement.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  {
                    title: "People",
                    items: [
                      "SOC analysts",
                      "Security engineers",
                      "Incident responders",
                      "Security leadership",
                    ],
                  },
                  {
                    title: "Processes",
                    items: [
                      "Alert triage",
                      "Investigation procedures",
                      "Escalation workflows",
                      "Incident documentation",
                    ],
                  },
                  {
                    title: "Technology",
                    items: [
                      "SIEM platforms",
                      "Endpoint detection tools",
                      "Network monitoring",
                      "Threat intelligence",
                    ],
                  },
                ].map((group) => (
                  <div
                    key={group.title}
                    className="rounded-xl border border-white/10 bg-[#0c192b] p-5"
                  >
                    <h3 className="text-lg font-bold text-cyan-300">
                      {group.title}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-sm text-slate-300"
                        >
                          <span className="text-cyan-400">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 5: Case study */}
          <section className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Section 05 · Applied knowledge
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                A real-world SOC situation
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-amber-400/20 bg-[#111f33]">
              <div className="border-b border-amber-400/20 bg-amber-400/5 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                  Fictional training case study
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Suspicious login activity at a financial organisation
                </h3>
              </div>

              <div className="space-y-5 p-6 sm:p-8">
                <p className="text-sm leading-8 text-slate-300">
                  A financial organisation's monitoring platform
                  generates an alert after an employee account
                  experiences multiple unsuccessful login attempts.
                  A successful login follows shortly afterwards
                  from an unfamiliar location.
                </p>

                <div className="rounded-xl border border-white/10 bg-[#0c192b] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Initial security observations
                  </p>

                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-slate-400">Account</span>
                      <span className="font-medium text-white">employee.finance</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-slate-400">Failed login attempts</span>
                      <span className="font-medium text-amber-300">12 attempts</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-slate-400">Subsequent login</span>
                      <span className="font-medium text-white">Successful</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-slate-400">Source location</span>
                      <span className="font-medium text-white">Unfamiliar location</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-slate-400">Initial classification</span>
                      <span className="font-medium text-amber-300">Requires investigation</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    What should the SOC analyst do?
                  </h3>
                  <ol className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                    <li>
                      <span className="font-semibold text-cyan-400">1.</span>{" "}
                      Review the authentication logs and establish the
                      sequence of events.
                    </li>
                    <li>
                      <span className="font-semibold text-cyan-400">2.</span>{" "}
                      Examine the source information, timestamps and
                      available contextual evidence.
                    </li>
                    <li>
                      <span className="font-semibold text-cyan-400">3.</span>{" "}
                      Determine whether the activity is consistent
                      with the employee's normal behaviour.
                    </li>
                    <li>
                      <span className="font-semibold text-cyan-400">4.</span>{" "}
                      Escalate the findings according to the
                      organisation's incident response procedures.
                    </li>
                    <li>
                      <span className="font-semibold text-cyan-400">5.</span>{" "}
                      Document the evidence and support authorised
                      response actions where necessary.
                    </li>
                  </ol>
                </div>

                <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                  <h3 className="font-semibold text-emerald-300">
                    Analyst takeaway
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    An unusual login is an investigative lead, not
                    automatic proof of account compromise. A
                    professional analyst validates the evidence
                    before reaching a conclusion.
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
                Answer all three questions. Submit your answers
                to see your score and explanations.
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
                    : score >= 2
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
              href="/academy/soc-analyst/modules/01"
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
            >
              ← Back to Module 01
            </Link>

            <Link
              href="/academy/soc-analyst/modules/01/lessons/02"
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

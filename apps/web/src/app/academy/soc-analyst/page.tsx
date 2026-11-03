
import AppShell from "@/components/layout/AppShell";
import Link from "next/link";

const modules = [
  {
    number: "01",
    title: "Introduction to Security Operations",
    description:
      "Understand the SOC environment, security operations teams, analyst responsibilities and the cybersecurity monitoring lifecycle.",
    topics: ["SOC structure and functions", "SOC analyst responsibilities", "Security operations lifecycle"],
  },
  {
    number: "02",
    title: "Networking Fundamentals",
    description:
      "Build the networking knowledge required to investigate suspicious traffic and understand network-based threats.",
    topics: ["TCP/IP and OSI models", "DNS, HTTP and HTTPS", "Ports, protocols and network traffic"],
  },
  {
    number: "03",
    title: "Operating Systems and Command Line",
    description:
      "Understand Windows and Linux environments and learn how to investigate system activity.",
    topics: ["Windows fundamentals", "Linux fundamentals", "Command-line investigation"],
  },
  {
    number: "04",
    title: "Security Logs and Event Analysis",
    description:
      "Learn how to interpret system, authentication, endpoint and network logs to identify suspicious activity.",
    topics: ["Log sources and event types", "Authentication events", "Log correlation and analysis"],
  },
  {
    number: "05",
    title: "SIEM Fundamentals",
    description:
      "Understand how Security Information and Event Management platforms collect, correlate and analyse security events.",
    topics: ["SIEM architecture", "Security dashboards", "Searches, queries and correlation rules"],
  },
  {
    number: "06",
    title: "Alert Triage and Investigation",
    description:
      "Develop the ability to review security alerts, establish context, assess severity and determine appropriate actions.",
    topics: ["Alert validation", "False positives and true positives", "Investigation workflow"],
  },
  {
    number: "07",
    title: "Threat Detection and Intelligence",
    description:
      "Learn to recognise attack indicators, understand threat intelligence and identify suspicious behaviour.",
    topics: ["Indicators of compromise", "MITRE ATT&CK fundamentals", "Threat intelligence sources"],
  },
  {
    number: "08",
    title: "Incident Response",
    description:
      "Understand how security teams respond to incidents, contain threats and preserve investigation evidence.",
    topics: ["Incident classification", "Containment and eradication", "Evidence preservation"],
  },
  {
    number: "09",
    title: "SOC Reporting and Documentation",
    description:
      "Develop professional reporting skills and learn to communicate findings clearly and accurately.",
    topics: ["Incident reports", "Investigation timelines", "Escalation and handover"],
  },
  {
    number: "10",
    title: "Professional SOC Analyst Capstone",
    description:
      "Apply the knowledge acquired throughout the pathway to investigate and document a realistic security incident.",
    topics: ["End-to-end investigation", "Evidence-based conclusions", "Professional assessment"],
  },
];

const outcomes = [
  "Understand how a professional Security Operations Centre works.",
  "Analyse security logs and identify suspicious activity.",
  "Investigate alerts and distinguish false positives from genuine threats.",
  "Use SIEM concepts and security investigation workflows.",
  "Apply incident response and evidence preservation principles.",
  "Prepare professional investigation reports.",
];

export default function SOCAnalystPage() {
  return (
    <AppShell>
      <div className="min-h-screen px-6 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-10">
          <Link
            href="/academy"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
          >
            <span>←</span> Back to Professional Academy
          </Link>

          <section className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] via-[#0d1b30] to-[#101a2d] p-7 sm:p-10">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative max-w-3xl space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Professional Pathway 01
                </span>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                  Curriculum available
                </span>
              </div>

              <div>
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
                  Professional Cybersecurity Training
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Security Operations Centre Analyst
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                  Develop the knowledge and practical investigation skills
                  required to monitor security environments, investigate
                  threats, analyse alerts and support incident response
                  operations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-xl font-bold text-white">10</p>
                  <p className="text-xs text-slate-400">Learning modules</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-xl font-bold text-white">3</p>
                  <p className="text-xs text-slate-400">Training dimensions</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-xl font-bold text-white">1</p>
                  <p className="text-xs text-slate-400">Professional capstone</p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                About this pathway
              </p>
              <h2 className="mt-3 text-2xl font-bold text-white">
                Become an investigation-focused security professional
              </h2>
              <p className="mt-4 leading-8 text-slate-400">
                SOC analysts are responsible for monitoring security systems,
                reviewing alerts, investigating suspicious events and
                supporting organisations in detecting and responding to
                cyber threats.
              </p>
              <p className="mt-3 leading-8 text-slate-400">
                This pathway progresses from foundational knowledge to
                professional investigation workflows, practical simulations
                and a final capstone assessment.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f33] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Training approach
              </p>
              <div className="mt-5 space-y-5">
                {[
                  ["01", "Learn", "Build foundational cybersecurity knowledge."],
                  ["02", "Investigate", "Analyse events, logs and security alerts."],
                  ["03", "Simulate", "Apply skills to realistic investigation scenarios."],
                ].map((item) => (
                  <div key={item[0]} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-300">
                      {item[0]}
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">{item[1]}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {item[2]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          
<div className="grid gap-4 md:grid-cols-2">
  {modules.map((module) => {
    const cardContent = (
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="text-2xl font-bold text-cyan-400/70">
            {module.number}
          </span>

          <span
  className={
    module.number === "01"
      ? "rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400"
      : "rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1 text-xs text-slate-400"
  }
>
  {module.number === "01" ? "● Active · Open module" : "Curriculum planned"}
</span>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-white">
          {module.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-400">
          {module.description}
        </p>

        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Key learning areas
          </p>

          <ul className="space-y-2">
            {module.topics.map((topic) => (
              <li
                key={topic}
                className="flex items-start gap-2 text-sm text-slate-300"
              >
                <span className="mt-1 text-cyan-400">✓</span>
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );

    return module.number === "01" ? (
      <Link
        key={module.number}
        href="/academy/soc-analyst/modules/01"
        className="block rounded-2xl border border-cyan-500/30 bg-[#111f33] transition hover:border-cyan-400 hover:bg-[#152840] hover:shadow-lg hover:shadow-cyan-500/5"
      >
        {cardContent}
      </Link>
    ) : (
      <div
        key={module.number}
        className="rounded-2xl border border-white/10 bg-[#111f33] transition hover:border-cyan-500/30"
      >
        {cardContent}
      </div>
    );
  })}
</div>


          <section className="rounded-2xl border border-white/10 bg-[#111f33] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Professional learning outcomes
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              What you should be able to do
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {outcomes.map((outcome) => (
                <div key={outcome} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-sm text-emerald-400">
                    ✓
                  </span>
                  <p className="text-sm leading-7 text-slate-300">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">
              Practical training is part of the journey
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
              This pathway is designed to go beyond reading materials.
              Learners will progressively work with investigation exercises,
              simulated security incidents, evidence analysis and controlled
              professional lab environments.
            </p>
            <p className="mt-3 text-xs leading-6 text-slate-500">
              Practical lab availability will depend on the deployment of the
              isolated training infrastructure. Completing this curriculum
              alone does not constitute an industry certification.
            </p>
          </section>
        </div>
      </div>
    </AppShell>
  );
}

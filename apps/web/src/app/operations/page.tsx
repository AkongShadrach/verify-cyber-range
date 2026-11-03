
import AppShell from "@/components/layout/AppShell";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";

const securityMetrics = [
  {
    label: "Security Alerts",
    value: "—",
    note: "Awaiting telemetry integration",
    icon: "◈",
    color: "text-cyan-400",
  },
  {
    label: "Active Incidents",
    value: "0",
    note: "No live incident feed connected",
    icon: "◎",
    color: "text-amber-400",
  },
  {
    label: "Investigations",
    value: "0",
    note: "Investigation engine pending",
    icon: "⌕",
    color: "text-violet-400",
  },
  {
    label: "System Status",
    value: "Preparing",
    note: "Operations infrastructure",
    icon: "⌘",
    color: "text-emerald-400",
  },
];

const operationalModules = [
  {
    number: "01",
    title: "Security Alert Monitoring",
    description:
      "Review incoming security alerts, examine event severity and identify suspicious activity requiring investigation.",
    category: "DETECTION & MONITORING",
    status: "coming-soon" as const,
  },
  {
    number: "02",
    title: "Incident Management",
    description:
      "Organize security incidents, examine their lifecycle and manage investigation priorities.",
    category: "INCIDENT RESPONSE",
    status: "coming-soon" as const,
  },
  {
    number: "03",
    title: "Threat Intelligence",
    description:
      "Examine threat indicators, understand adversary behaviour and connect intelligence to security investigations.",
    category: "THREAT ANALYSIS",
    status: "coming-soon" as const,
  },
  {
    number: "04",
    title: "Log Analysis",
    description:
      "Explore authentication events, network activity and system logs to identify suspicious patterns.",
    category: "SECURITY TELEMETRY",
    status: "coming-soon" as const,
  },
  {
    number: "05",
    title: "Investigation Workspace",
    description:
      "Organize investigation notes, evidence, observations and analytical findings.",
    category: "DIGITAL INVESTIGATION",
    status: "coming-soon" as const,
  },
  {
    number: "06",
    title: "Response & Containment",
    description:
      "Study incident response procedures, containment decisions and recovery workflows.",
    category: "RESPONSE OPERATIONS",
    status: "coming-soon" as const,
  },
];

export default function OperationsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1550px] space-y-8 px-5 py-8 md:px-9 md:py-10">

        {/* Operations heading */}
        <section className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-cyan-400">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              SECURITY OPERATIONS
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
              Cyber Operations Centre
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
              A professional security operations workspace for monitoring,
              analysing and investigating cybersecurity events. Develop
              operational skills through structured security workflows
              and realistic SOC scenarios.
            </p>
          </div>

          <StatusBadge
            status="maintenance"
            label="Infrastructure Preparing"
          />
        </section>

        {/* Operational status banner */}
        <section className="relative overflow-hidden rounded-2xl border border-cyan-500/15 bg-gradient-to-br from-[#102943] via-[#102033] to-[#101a2a] p-6 md:p-8">
          <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full border border-cyan-400/10" />
          <div className="absolute -right-2 -top-12 h-44 w-44 rounded-full border border-cyan-400/10" />

          <div className="relative max-w-3xl">
            <p className="text-[10px] font-bold tracking-[0.2em] text-cyan-300">
              SECURITY OPERATIONS ENVIRONMENT
            </p>

            <h2 className="mt-3 text-xl font-bold text-white md:text-2xl">
              Investigate. Analyse. Respond.
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              The Operations Centre will bring together security monitoring,
              investigation workflows, threat intelligence and incident
              response capabilities in one professional workspace.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-300">
                Security Monitoring
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-300">
                Incident Investigation
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-300">
                Threat Analysis
              </span>
            </div>
          </div>
        </section>

        {/* Security metrics */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-white">
              Operational Overview
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Current environment readiness and operational indicators.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {securityMetrics.map((metric) => (
              <Card
                key={metric.label}
                padding="md"
                className="rounded-xl border-white/[0.08] bg-[#101b2b]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {metric.label}
                  </span>
                  <span className={`text-xl ${metric.color}`}>
                    {metric.icon}
                  </span>
                </div>

                <div className="mt-4 text-2xl font-bold text-white">
                  {metric.value}
                </div>

                <p className="mt-2 text-[11px] text-slate-500">
                  {metric.note}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Main operational workspace */}
        <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

          {/* Alert monitoring panel */}
          <Card
  padding="lg"
  className="self-start min-h-[360px] rounded-xl border-white/[0.08] bg-[#101b2b]"
>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-white">
                  Security Alert Queue
                </h2>

                <p className="mt-2 text-xs text-slate-500">
                  Incoming events requiring security review.
                </p>
              </div>

              <StatusBadge
                status="coming-soon"
                label="Feed Not Connected"
              />
            </div>

            <div className="mt-6 flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#0b1423] px-5 text-center">
              <span className="text-3xl text-slate-600">◈</span>

              <h3 className="mt-4 text-sm font-semibold text-slate-300">
                Alert monitoring is being prepared
              </h3>

              <p className="mt-2 max-w-md text-xs leading-6 text-slate-500">
                Security events and simulated alerts will appear here
                when the monitoring and training engines are connected.
              </p>
            </div>
          </Card>

          {/* Right-hand operational panels */}
          <div className="space-y-6">

            <Card
              padding="md"
              className="rounded-xl border-white/[0.08] bg-[#101b2b]"
            >
              <h2 className="font-semibold text-white">
                Operations Readiness
              </h2>

              <p className="mt-2 text-xs leading-6 text-slate-500">
                The operational environment is under development.
                Monitoring integrations, event processing and incident
                management services will be introduced progressively.
              </p>

              <div className="mt-5 space-y-3">
                {[
                  ["Monitoring engine", "coming-soon"],
                  ["Incident management", "coming-soon"],
                  ["Investigation tools", "coming-soon"],
                  ["Threat intelligence", "coming-soon"],
                ].map(([label, status]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-3 last:border-0 last:pb-0"
                  >
                    <span className="text-xs text-slate-400">
                      {label}
                    </span>

                    <StatusBadge
                      status={status as "coming-soon"}
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card
              padding="md"
              className="rounded-xl border-white/[0.08] bg-[#101b2b]"
            >
              <h2 className="font-semibold text-white">
                Operational Philosophy
              </h2>

              <div className="mt-5 space-y-4">
                {[
                  ["01", "Detect", "Identify suspicious security activity."],
                  ["02", "Analyse", "Examine events and supporting evidence."],
                  ["03", "Investigate", "Determine the scope and impact."],
                  ["04", "Respond", "Apply appropriate response procedures."],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-3">
                    <span className="text-xs font-bold text-cyan-400">
                      {number}
                    </span>

                    <div>
                      <h3 className="text-xs font-semibold text-white">
                        {title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-5 text-slate-500">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* Operational modules */}
        <section className="space-y-5">
          <div>
            <h2 className="text-xl font-bold text-white">
              Operational Modules
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Explore the capabilities planned for the Cyber Operations Centre.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {operationalModules.map((module) => (
              <Card
                key={module.number}
                padding="lg"
                className="flex h-full flex-col rounded-xl border-white/[0.08] bg-[#101b2b]"
              >
                <div className="flex items-start justify-between">
                  <span className="text-sm font-bold text-cyan-400">
                    {module.number}
                  </span>

                  <StatusBadge status={module.status} />
                </div>

                <div className="mt-5 flex-1">
                  <p className="text-[10px] font-bold tracking-[0.15em] text-cyan-400">
                    {module.category}
                  </p>

                  <h3 className="mt-3 text-base font-bold text-white">
                    {module.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {module.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <span className="text-xs text-slate-500">
                    Module under development
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <footer className="border-t border-white/[0.07] py-5 text-center text-[10px] text-slate-600">
          VERIFY CYBER RANGE · SECURITY OPERATIONS ENVIRONMENT
        </footer>
      </div>
    </AppShell>
  );
}

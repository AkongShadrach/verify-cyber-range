
import AppShell from "@/components/layout/AppShell";

const labCategories = [
  {
    number: "01",
    category: "SECURITY OPERATIONS",
    title: "SOC Investigation Lab",
    description:
      "Investigate security alerts, analyse authentication logs, identify suspicious behaviour and practise incident triage.",
    level: "Beginner to Advanced",
    status: "Planned",
  },
  {
    number: "02",
    category: "NETWORK SECURITY",
    title: "Network Analysis Lab",
    description:
      "Explore network traffic, inspect packet captures, identify unusual connections and understand network security events.",
    level: "Beginner to Advanced",
    status: "Planned",
  },
  {
    number: "03",
    category: "DIGITAL FORENSICS",
    title: "Digital Forensics Lab",
    description:
      "Practise evidence acquisition, file analysis, forensic examination and professional evidence documentation.",
    level: "Intermediate",
    status: "Planned",
  },
  {
    number: "04",
    category: "INCIDENT RESPONSE",
    title: "Incident Response Lab",
    description:
      "Work through simulated security incidents, investigate indicators of compromise and practise response procedures.",
    level: "Intermediate to Advanced",
    status: "Planned",
  },
  {
    number: "05",
    category: "THREAT INTELLIGENCE",
    title: "Threat Intelligence Lab",
    description:
      "Examine indicators of compromise, analyse threat information and develop structured intelligence reports.",
    level: "Intermediate",
    status: "Planned",
  },
  {
    number: "06",
    category: "APPLICATION SECURITY",
    title: "Web & API Security Lab",
    description:
      "Learn application security testing using intentionally vulnerable training applications and authorised environments.",
    level: "Intermediate to Advanced",
    status: "Planned",
  },
];

const labPrinciples = [
  {
    number: "01",
    title: "Isolated Environments",
    description:
      "Practical exercises will run in controlled environments separated from production systems and public networks.",
  },
  {
    number: "02",
    title: "Real Professional Tools",
    description:
      "Learners will gain experience with industry-relevant security tools and investigation workflows.",
  },
  {
    number: "03",
    title: "Controlled Access",
    description:
      "Lab access will use authorised targets, controlled network access and individual resource limits.",
  },
  {
    number: "04",
    title: "Evidence & Reporting",
    description:
      "Practical work will encourage proper documentation, evidence handling and professional reporting.",
  },
];

export default function LaboratoryPage() {
  return (
    <AppShell>
      <div className="space-y-10 px-5 py-10 sm:px-8 lg:px-11">

        {/* Page introduction */}
        <section>
          <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
            <span className="mr-2">●</span>
            HANDS-ON CYBERSECURITY TRAINING
          </p>

          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Cyber Laboratory
          </h1>

          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-400 sm:text-base">
            A practical cybersecurity training environment where learners
            develop technical skills through controlled experiments,
            professional tools and realistic security exercises.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-400">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Laboratory Infrastructure Preparing
          </div>
        </section>

        {/* Main laboratory banner */}
        <section className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#10283d] to-[#101b2b] p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-500/10" />
          <div className="pointer-events-none absolute -right-5 -top-10 h-52 w-52 rounded-full border border-cyan-500/10" />

          <div className="relative max-w-3xl">
            <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
              YOUR PRACTICAL TRAINING ENVIRONMENT
            </p>

            <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
              Learn by doing. Build real technical skills.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              Move beyond theory and practise cybersecurity techniques in
              structured training environments designed around professional
              workflows and realistic scenarios.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Guided Exercises",
                "Professional Tools",
                "Isolated Labs",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Lab statistics */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Lab Categories",
              value: "06",
              description: "Initial practical environments",
            },
            {
              label: "Training Model",
              value: "Hybrid",
              description: "Simulated and isolated labs",
            },
            {
              label: "Practical Tools",
              value: "Planned",
              description: "Professional security utilities",
            },
            {
              label: "Lab Infrastructure",
              value: "Preparing",
              description: "Isolated environment setup",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <p className="text-sm text-slate-500">{stat.label}</p>
              <h3 className="mt-4 text-2xl font-bold text-white">
                {stat.value}
              </h3>
              <p className="mt-2 text-xs text-slate-500">
                {stat.description}
              </p>
            </div>
          ))}
        </section>

        {/* Lab categories */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">
              Explore Training Laboratories
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Practical environments planned for the professional learning
              pathways.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
            {labCategories.map((lab) => (
              <article
                key={lab.number}
                className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:border-cyan-500/30"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-cyan-400">
                    {lab.number}
                  </span>

                  <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-400">
                    Coming Soon
                  </span>
                </div>

                <p className="mt-7 text-xs font-bold tracking-[0.15em] text-cyan-400">
                  {lab.category}
                </p>

                <h3 className="mt-3 text-xl font-bold text-white">
                  {lab.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                  {lab.description}
                </p>

                <div className="mt-6 border-t border-white/5 pt-5">
                  <p className="text-xs text-slate-500">
                    {lab.level}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      Infrastructure under development
                    </span>
                    <span className="h-2 w-2 rounded-full bg-violet-400" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Training environment model */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-7">
            <h2 className="text-xl font-bold text-white">
              How Laboratory Training Works
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              The platform will progressively introduce practical exercises
              and genuine isolated environments.
            </p>

            <div className="mt-7 space-y-6">
              {[
                {
                  number: "01",
                  title: "Guided Simulation",
                  description:
                    "Start with structured exercises and simulated security events.",
                },
                {
                  number: "02",
                  title: "Practical Investigation",
                  description:
                    "Apply concepts through interactive investigation workflows.",
                },
                {
                  number: "03",
                  title: "Isolated Lab Access",
                  description:
                    "Progress to genuine tools in controlled training environments.",
                },
                {
                  number: "04",
                  title: "Professional Demonstration",
                  description:
                    "Document findings and demonstrate practical competence.",
                },
              ].map((step) => (
                <div key={step.number} className="flex gap-4">
                  <span className="text-sm font-bold text-cyan-400">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-7">
            <h2 className="text-xl font-bold text-white">
              Laboratory Security Principles
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Safety, isolation and accountability will be central to every
              practical training environment.
            </p>

            <div className="mt-7 space-y-6">
              {labPrinciples.map((principle) => (
                <div
                  key={principle.number}
                  className="border-b border-white/5 pb-5 last:border-0 last:pb-0"
                >
                  <div className="flex gap-3">
                    <span className="text-sm font-bold text-cyan-400">
                      {principle.number}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Infrastructure status */}
        <section className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.15em] text-amber-400">
                INFRASTRUCTURE STATUS
              </p>
              <h2 className="mt-3 text-xl font-bold text-white">
                Practical laboratory services are being prepared.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">
                Genuine browser-accessible laboratories will be introduced
                after the isolated execution infrastructure, access controls
                and monitoring systems are ready.
              </p>
            </div>

            <span className="shrink-0 rounded-lg border border-amber-500/20 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-400">
              Infrastructure Preparing
            </span>
          </div>
        </section>

        <footer className="border-t border-[var(--border)] py-6 text-center">
          <p className="text-xs tracking-wider text-slate-600">
            VERIFY CYBER RANGE · PRACTICAL TRAINING ENVIRONMENT
          </p>
        </footer>
      </div>
    </AppShell>
  );
}

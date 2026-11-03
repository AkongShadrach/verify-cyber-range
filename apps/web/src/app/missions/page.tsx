import AppShell from "@/components/layout/AppShell";

const missions = [
  {
    number: "01",
    category: "PHISHING INVESTIGATION",
    title: "The Suspicious Email",
    description:
      "Investigate a suspicious email, inspect its indicators, identify malicious links and determine whether the message is a phishing attempt.",
    difficulty: "Beginner",
    type: "Email Security",
  },
  {
    number: "02",
    category: "IDENTITY & ACCESS SECURITY",
    title: "The Unusual Login",
    description:
      "Examine authentication events, investigate unusual login locations and determine whether an account has been compromised.",
    difficulty: "Beginner",
    type: "Identity Security",
  },
  {
    number: "03",
    category: "SECURITY ALERT INVESTIGATION",
    title: "The Malware Detection",
    description:
      "Analyse an endpoint security alert, review suspicious activity and determine the appropriate investigation and response.",
    difficulty: "Intermediate",
    type: "Endpoint Security",
  },
  {
    number: "04",
    category: "NETWORK SECURITY",
    title: "The Unknown Connection",
    description:
      "Investigate unusual network connections, examine available traffic evidence and identify potentially malicious communication.",
    difficulty: "Intermediate",
    type: "Network Investigation",
  },
  {
    number: "05",
    category: "DATA SECURITY",
    title: "The Missing Data",
    description:
      "Investigate suspicious data access and transfer activity, establish the possible scope of exposure and document your findings.",
    difficulty: "Advanced",
    type: "Data Protection",
  },
  {
    number: "06",
    category: "INCIDENT RESPONSE",
    title: "The Ransomware Incident",
    description:
      "Respond to a simulated ransomware incident, assess its impact and develop an appropriate containment and recovery strategy.",
    difficulty: "Advanced",
    type: "Incident Response",
  },
];

const missionStages = [
  {
    number: "01",
    title: "Receive the Briefing",
    description: "Understand the incident, objectives and investigation scope.",
  },
  {
    number: "02",
    title: "Examine the Evidence",
    description: "Review logs, alerts, files and other investigation materials.",
  },
  {
    number: "03",
    title: "Investigate & Decide",
    description: "Analyse the evidence and make justified security decisions.",
  },
  {
    number: "04",
    title: "Submit Your Findings",
    description: "Document conclusions and complete the mission assessment.",
  },
];

export default function MissionsPage() {
  return (
    <AppShell>
      <div className="min-h-screen px-6 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        {/* Page introduction */}
        <section className="mb-10">
          <p className="mb-4 text-xs font-bold tracking-[0.22em] text-cyan-400">
            <span className="mr-2">●</span>
            PRACTICAL CYBERSECURITY MISSIONS
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Cyber Missions
          </h1>

          <p className="mt-4 max-w-4xl text-base leading-8 text-slate-400 sm:text-lg">
            Step into realistic cybersecurity investigations. Analyse
            evidence, investigate incidents, make critical decisions and
            develop the practical judgement required in professional security
            operations.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-400">
            <span>●</span>
            Mission Engine Preparing
          </div>
        </section>

        {/* Mission introduction banner */}
        <section className="relative mb-10 overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] to-[#101b2d] p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-cyan-500/10" />
          <div className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full border border-cyan-500/10" />

          <div className="relative z-10 max-w-3xl">
            <p className="text-xs font-bold tracking-[0.22em] text-cyan-400">
              THE INVESTIGATION ENVIRONMENT
            </p>

            <h2 className="mt-5 text-2xl font-bold leading-tight text-white sm:text-3xl">
              Think like an investigator. Act like a security professional.
            </h2>

            <p className="mt-4 max-w-2xl leading-8 text-slate-300">
              Every mission places you inside a cybersecurity scenario where
              your ability to observe, analyse, investigate and respond is
              tested through structured practical exercises.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {["Realistic Scenarios", "Evidence Analysis", "Decision Making"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        {/* Mission statistics */}
        <section className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Mission Scenarios",
              value: "06",
              description: "Initial investigation scenarios",
            },
            {
              label: "Difficulty Levels",
              value: "03",
              description: "Beginner to advanced",
            },
            {
              label: "Training Approach",
              value: "Practical",
              description: "Evidence-based investigations",
            },
            {
              label: "Mission Engine",
              value: "Preparing",
              description: "Interactive experience in development",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <p className="text-sm text-slate-400">{stat.label}</p>
              <h3 className="mt-4 text-2xl font-bold text-white">{stat.value}</h3>
              <p className="mt-2 text-sm text-slate-500">{stat.description}</p>
            </div>
          ))}
        </section>

        {/* Mission library */}
        <section className="mb-14">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Mission Library
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Explore the practical investigations planned for your
                cybersecurity training.
              </p>
            </div>

            <span className="text-sm text-slate-500">
              06 initial missions
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {missions.map((mission) => (
              <article
                key={mission.number}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-200 hover:border-cyan-500/30 hover:bg-[#142236] sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-cyan-400">
                    MISSION {mission.number}
                  </span>

                  <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-400">
                    Coming Soon
                  </span>
                </div>

                <p className="mt-7 text-[11px] font-bold tracking-[0.2em] text-cyan-400">
                  {mission.category}
                </p>

                <h3 className="mt-3 text-xl font-bold text-white">
                  {mission.title}
                </h3>

                <p className="mt-4 min-h-[76px] text-sm leading-7 text-slate-400">
                  {mission.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/5 pt-5">
                  <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                    {mission.difficulty}
                  </span>
                  <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                    {mission.type}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-5">
                  <span className="text-xs text-slate-500">
                    Mission environment under development
                  </span>
                  <span className="text-lg text-slate-500">→</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How missions work */}
        <section className="mb-12 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7">
            <h2 className="text-xl font-bold text-white">
              How Missions Work
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Each mission follows a structured investigation workflow
              designed to develop professional cybersecurity skills.
            </p>

            <div className="mt-7 space-y-7">
              {missionStages.map((stage) => (
                <div key={stage.number} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10 text-sm font-bold text-cyan-400">
                    {stage.number}
                  </span>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7">
            <h2 className="text-xl font-bold text-white">
              Professional Mission Principles
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Missions are designed to develop sound professional judgement,
              not simply reward guessing the correct answer.
            </p>

            <div className="mt-7 space-y-6">
              {[
                {
                  title: "Evidence Before Conclusions",
                  description:
                    "Base investigative conclusions on available evidence and documented observations.",
                },
                {
                  title: "Responsible Decision Making",
                  description:
                    "Understand the impact of security decisions and follow authorised procedures.",
                },
                {
                  title: "Professional Documentation",
                  description:
                    "Record investigative steps, supporting evidence and final findings.",
                },
                {
                  title: "Competency Development",
                  description:
                    "Build practical skills progressively through increasingly complex scenarios.",
                },
              ].map((principle, index) => (
                <div
                  key={principle.title}
                  className="border-b border-white/5 pb-5 last:border-0 last:pb-0"
                >
                  <div className="flex items-start gap-3">
                    <span className="font-bold text-cyan-400">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Infrastructure notice */}
        <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-7 sm:p-9">
          <p className="text-xs font-bold tracking-[0.2em] text-amber-400">
            MISSION INFRASTRUCTURE
          </p>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <h2 className="text-xl font-bold text-white">
                The mission experience is being prepared.
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Interactive investigations, scenario progression, evidence
                handling, assessment and mission reporting will be introduced
                progressively.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-400">
              Mission Engine Preparing
            </span>
          </div>
        </section>

        <footer className="mt-12 border-t border-[var(--border)] py-8 text-center">
          <p className="text-xs tracking-wider text-slate-600">
            VERIFY CYBER RANGE · PRACTICAL CYBERSECURITY MISSIONS
          </p>
        </footer>
            </div>
    </div>
    </AppShell>
  );
}


const navigation = [
  { icon: "◫", label: "Overview", active: true },
  { icon: "▤", label: "Professional Academy" },
  { icon: "⌘", label: "Operations Centre" },
  { icon: "⌁", label: "Cyber Laboratory" },
  { icon: "◎", label: "Cyber Missions" },
  { icon: "▣", label: "Assessments & Portfolio" },
];

const missions = [
  {
    id: "SOC-001",
    title: "Investigating a Suspicious Login",
    category: "IDENTITY SECURITY",
    difficulty: "Beginner",
    duration: "25 min",
    progress: "Available",
  },
  {
    id: "SOC-002",
    title: "Analysing Failed Authentication Events",
    category: "LOG ANALYSIS",
    difficulty: "Beginner",
    duration: "35 min",
    progress: "Available",
  },
  {
    id: "SOC-003",
    title: "Investigating a Potential Account Compromise",
    category: "INCIDENT RESPONSE",
    difficulty: "Intermediate",
    duration: "45 min",
    progress: "Locked",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080f1c] text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-[255px] shrink-0 border-r border-white/[0.07] bg-[#0b1423] lg:flex lg:flex-col">
          <div className="flex h-[82px] items-center gap-3 border-b border-white/[0.07] px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-xl text-cyan-300">
              ⛨
            </div>
            <div>
              <div className="text-sm font-bold tracking-[0.16em]">VERIFY</div>
              <div className="text-[10px] font-semibold tracking-[0.19em] text-cyan-400">
                CYBER RANGE
              </div>
            </div>
          </div>

          <div className="px-5 py-7">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Workspace
            </p>

            <nav className="space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] transition ${
                    item.active
                      ? "border border-cyan-400/15 bg-cyan-400/10 font-semibold text-cyan-300"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span className="w-5 text-center text-lg">{item.icon}</span>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-auto border-t border-white/[0.07] p-5">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
              <div className="mb-2 text-xs font-semibold text-slate-300">
                Need assistance?
              </div>
              <p className="text-[11px] leading-5 text-slate-500">
                Your AI learning mentor will help you develop your
                cybersecurity skills.
              </p>
              <button className="mt-3 w-full rounded-lg border border-cyan-400/20 bg-cyan-400/10 py-2 text-xs font-semibold text-cyan-300">
                AI Mentor ↗
              </button>
            </div>
            <div className="mt-5 text-[10px] text-slate-600">
              VERIFY CYBER RANGE · V1.0
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex h-[82px] items-center justify-between border-b border-white/[0.07] px-5 md:px-9">
            <div>
              <div className="text-xs text-slate-500">
                Professional Workspace / Overview
              </div>
              <h1 className="mt-1 text-sm font-semibold text-white">
                Learner Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400">
                ♧
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-cyan-400" />
              </button>
              <div className="flex items-center gap-3 border-l border-white/10 pl-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-bold text-cyan-300">
                  L
                </div>
                <div className="hidden sm:block">
                  <div className="text-xs font-semibold">Learner Account</div>
                  <div className="text-[10px] text-slate-500">SOC Trainee</div>
                </div>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1450px] space-y-8 px-5 py-8 md:px-9 md:py-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm text-slate-400">
                  Welcome to your professional workspace
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
                  Build skills. Prove your capabilities.
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                  Learn through practical cybersecurity investigations,
                  professional tools and realistic operational scenarios.
                </p>
              </div>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-2 text-[11px] font-semibold text-emerald-300">
                ● PLATFORM FOUNDATION
              </span>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#102943] via-[#102033] to-[#101a2a] p-6 md:p-8">
              <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full border border-cyan-400/10" />
              <div className="absolute -right-2 -top-12 h-44 w-44 rounded-full border border-cyan-400/10" />

              <div className="relative max-w-2xl">
                <div className="text-[10px] font-bold tracking-[0.2em] text-cyan-300">
                  YOUR PROFESSIONAL PATHWAY
                </div>
                <h3 className="mt-3 text-2xl font-bold md:text-3xl">
                  SOC Analyst
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
                  Develop the ability to monitor security environments,
                  investigate suspicious activities, analyse evidence and
                  respond to real-world cyber incidents.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="rounded-lg bg-cyan-400 px-5 py-3 text-xs font-bold text-[#071321] transition hover:bg-cyan-300">
                    Explore Learning Pathway →
                  </button>
                  <button className="rounded-lg border border-white/15 px-5 py-3 text-xs font-semibold text-white hover:bg-white/5">
                    View Curriculum
                  </button>
                </div>
              </div>
              <div className="relative mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-5 text-xs text-slate-400">
                <span>12 planned courses</span>
                <span>20 major missions</span>
                <span>Practical assessments</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Career Pathways", value: "10", note: "Specializations planned" },
                { label: "Practical Missions", value: "20+", note: "Initial SOC mission targets" },
                { label: "Competencies", value: "—", note: "Assessment framework planned" },
                { label: "Lab Environment", value: "Preparing", note: "Infrastructure setup phase" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.08] bg-[#101b2b] p-5"
                >
                  <div className="text-xs text-slate-500">{stat.label}</div>
                  <div className="mt-3 text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500">
                    {stat.note}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
              <div className="rounded-xl border border-white/[0.08] bg-[#101b2b] p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">Your Mission Board</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Explore practical SOC investigation exercises.
                    </p>
                  </div>
                  <span className="text-[11px] text-cyan-300">
                    SOC ANALYST
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  {missions.map((mission) => (
                    <div
                      key={mission.id}
                      className="rounded-lg border border-white/[0.07] bg-[#0b1423] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="text-[9px] font-bold tracking-[0.15em] text-cyan-400">
                            {mission.id} · {mission.category}
                          </div>
                          <div className="mt-2 text-sm font-semibold">
                            {mission.title}
                          </div>
                          <div className="mt-2 text-[11px] text-slate-500">
                            {mission.difficulty} · {mission.duration}
                          </div>
                        </div>
                        <span
                          className={`rounded-md px-2.5 py-1 text-[10px] font-semibold ${
                            mission.progress === "Available"
                              ? "bg-emerald-400/10 text-emerald-300"
                              : "bg-white/[0.06] text-slate-500"
                          }`}
                        >
                          {mission.progress}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-xl border border-white/[0.08] bg-[#101b2b] p-5">
                  <h3 className="font-semibold">Learning Environment</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Your professional learning environment is being prepared.
                    Genuine isolated laboratories will be introduced in a
                    later development phase.
                  </p>
                  <div className="mt-5 flex items-center gap-3 rounded-lg border border-amber-400/15 bg-amber-400/[0.05] p-3">
                    <span className="text-lg text-amber-300">◷</span>
                    <div>
                      <div className="text-xs font-semibold text-amber-200">
                        Infrastructure preparation
                      </div>
                      <div className="mt-1 text-[10px] text-slate-500">
                        Laboratory services not yet connected
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#101b2b] p-5">
                  <h3 className="font-semibold">Our Training Philosophy</h3>
                  <div className="mt-4 space-y-4">
                    {[
                      ["01", "Learn", "Understand security principles."],
                      ["02", "Investigate", "Examine evidence and events."],
                      ["03", "Simulate", "Practise professional workflows."],
                      ["04", "Master", "Demonstrate assessed competence."],
                    ].map(([number, title, description]) => (
                      <div key={number} className="flex gap-3">
                        <span className="text-xs font-bold text-cyan-400">
                          {number}
                        </span>
                        <div>
                          <div className="text-xs font-semibold">{title}</div>
                          <div className="mt-1 text-[11px] text-slate-500">
                            {description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <footer className="border-t border-white/[0.07] py-5 text-center text-[10px] text-slate-600">
              VERIFY CYBER RANGE · PROFESSIONAL CYBERSECURITY TRAINING &
              SIMULATION
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}

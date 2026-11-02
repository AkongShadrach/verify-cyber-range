
import AppShell from "@/components/layout/AppShell";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";

const missions = [
  {
    id: "SOC-001",
    title: "Investigating a Suspicious Login",
    category: "IDENTITY SECURITY",
    difficulty: "Beginner",
    duration: "25 min",
    status: "Available",
  },
  {
    id: "SOC-002",
    title: "Analysing Failed Authentication Events",
    category: "LOG ANALYSIS",
    difficulty: "Beginner",
    duration: "35 min",
    status: "Available",
  },
  {
    id: "SOC-003",
    title: "Investigating a Potential Account Compromise",
    category: "INCIDENT RESPONSE",
    difficulty: "Intermediate",
    duration: "45 min",
    status: "Locked",
  },
];

const statistics = [
  {
    label: "Career Pathways",
    value: "10",
    note: "Specializations planned",
  },
  {
    label: "Practical Missions",
    value: "20+",
    note: "Initial SOC mission targets",
  },
  {
    label: "Competencies",
    value: "—",
    note: "Assessment framework planned",
  },
  {
    label: "Lab Environment",
    value: "Preparing",
    note: "Infrastructure setup phase",
  },
];

const philosophy = [
  ["01", "Learn", "Understand security principles."],
  ["02", "Investigate", "Examine evidence and events."],
  ["03", "Simulate", "Practise professional workflows."],
  ["04", "Master", "Demonstrate assessed competence."],
];

export default function Home() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1450px] space-y-8 px-5 py-8 md:px-9 md:py-10">

        {/* Welcome section */}
        <section className="flex flex-wrap items-center justify-between gap-4">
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
        </section>

        {/* Professional pathway */}
        <section className="relative overflow-hidden rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#102943] via-[#102033] to-[#101a2a] p-6 md:p-8">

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
              <Button
  variant="primary"
  className="rounded-lg px-5 py-3 text-xs"
>
  Explore Learning Pathway →
</Button>

<Button
  variant="outline"
  className="rounded-lg px-5 py-3 text-xs"
>
  View Curriculum
</Button>
            </div>
          </div>

          <div className="relative mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-5 text-xs text-slate-400">
            <span>12 planned courses</span>
            <span>20 major missions</span>
            <span>Practical assessments</span>
          </div>
        </section>

        {/* Platform statistics */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((stat) => (
  <Card
    key={stat.label}
    padding="md"
    className="rounded-xl border-white/[0.08] bg-[#101b2b]"
  >
    <div className="text-xs text-slate-500">
      {stat.label}
    </div>

    <div className="mt-3 text-2xl font-bold text-white">
      {stat.value}
    </div>

    <div className="mt-2 text-[11px] text-slate-500">
      {stat.note}
    </div>
  </Card>
))}
        </section>

        {/* Missions and learning environment */}
        <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">

          {/* Mission board */}
          <Card
  padding="lg"
  className="rounded-xl border-white/[0.08] bg-[#101b2b]"
>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold">
                  Your Mission Board
                </h3>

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

                    <StatusBadge
  status={mission.status === "Available" ? "operational" : "locked"}
  label={mission.status}
  className="rounded-md px-2.5 py-1 text-[10px]"
/>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Right-hand dashboard panels */}
          <div className="space-y-6">

            {/* Learning environment */}
           <Card
  padding="md"
  className="rounded-xl border-white/[0.08] bg-[#101b2b]"
>
              <h3 className="font-semibold">
                Learning Environment
              </h3>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                Your professional learning environment is being prepared.
                Genuine isolated laboratories will be introduced in a
                later development phase.
              </p>

              <div className="mt-5 flex items-center gap-3 rounded-lg border border-amber-400/15 bg-amber-400/[0.05] p-3">
                <span className="text-lg text-amber-300">
                  ◷
                </span>

                <div>
                  <div className="text-xs font-semibold text-amber-200">
                    Infrastructure preparation
                  </div>

                  <div className="mt-1 text-[10px] text-slate-500">
                    Laboratory services not yet connected
                  </div>
                </div>
              </div>
            </Card>

            {/* Training philosophy */}
            <Card
  padding="md"
  className="rounded-xl border-white/[0.08] bg-[#101b2b]"
>
              <h3 className="font-semibold">
                Our Training Philosophy
              </h3>

              <div className="mt-4 space-y-4">
                {philosophy.map(([number, title, description]) => (
                  <div key={number} className="flex gap-3">
                    <span className="text-xs font-bold text-cyan-400">
                      {number}
                    </span>

                    <div>
                      <div className="text-xs font-semibold">
                        {title}
                      </div>

                      <div className="mt-1 text-[11px] text-slate-500">
                        {description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/[0.07] py-5 text-center text-[10px] text-slate-600">
          VERIFY CYBER RANGE · PROFESSIONAL CYBERSECURITY TRAINING & SIMULATION
        </footer>
      </div>
    </AppShell>
  );
}

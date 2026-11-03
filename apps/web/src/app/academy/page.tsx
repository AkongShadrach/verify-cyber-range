
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";

const pathways = [
  {
    number: "01",
    title: "SOC Analyst",
    description:
      "Monitor security environments, investigate alerts, analyse logs and respond to security incidents.",
    category: "Security Operations",
    level: "Beginner to Advanced",
    status: "operational",
  },
  {
    number: "02",
    title: "Penetration Tester",
    description:
      "Learn authorized security testing, vulnerability discovery and professional penetration testing workflows.",
    category: "Offensive Security",
    level: "Beginner to Advanced",
    status: "coming-soon",
  },
  {
    number: "03",
    title: "Digital Forensics Analyst",
    description:
      "Examine digital evidence, investigate security incidents and develop forensic investigation skills.",
    category: "Digital Forensics",
    level: "Beginner to Advanced",
    status: "coming-soon",
  },
  {
    number: "04",
    title: "Incident Response Analyst",
    description:
      "Learn incident triage, containment, eradication, recovery and post-incident analysis.",
    category: "Incident Response",
    level: "Beginner to Advanced",
    status: "coming-soon",
  },
  {
    number: "05",
    title: "Threat Intelligence Analyst",
    description:
      "Collect, analyse and interpret threat intelligence to understand adversaries and emerging threats.",
    category: "Threat Intelligence",
    level: "Beginner to Advanced",
    status: "coming-soon",
  },
  {
    number: "06",
    title: "Network Security Engineer",
    description:
      "Understand network defence, secure network architecture, monitoring and traffic analysis.",
    category: "Network Security",
    level: "Beginner to Advanced",
    status: "coming-soon",
  },
  {
    number: "07",
    title: "Cloud Security Engineer",
    description:
      "Develop skills in cloud security architecture, identity management and cloud threat protection.",
    category: "Cloud Security",
    level: "Beginner to Advanced",
    status: "coming-soon",
  },
  {
    number: "08",
    title: "Application & API Security Engineer",
    description:
      "Learn application security testing, API protection and secure software development practices.",
    category: "Application Security",
    level: "Beginner to Advanced",
    status: "coming-soon",
  },
  {
    number: "09",
    title: "GRC Analyst",
    description:
      "Understand governance, risk management, compliance frameworks and security assessments.",
    category: "Governance & Risk",
    level: "Beginner to Advanced",
    status: "coming-soon",
  },
  {
    number: "10",
    title: "Malware Analyst",
    description:
      "Study malicious software behaviour, analysis techniques and malware investigation workflows.",
    category: "Malware Analysis",
    level: "Beginner to Advanced",
    status: "coming-soon",
  },
];

export default function AcademyPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1450px] space-y-8 px-5 py-8 md:px-9 md:py-10">

        {/* Academy introduction */}
        <section>
          <div className="text-xs font-bold tracking-[0.2em] text-cyan-400">
            PROFESSIONAL ACADEMY
          </div>

          <div className="mt-3 flex flex-wrap items-start justify-between gap-5">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                Build your cybersecurity career.
              </h1>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
                Choose a professional cybersecurity pathway and develop
                practical skills through structured learning, guided
                investigations, professional tools and realistic exercises.
              </p>
            </div>

            <StatusBadge
              status="operational"
              label="Academy Foundation"
            />
          </div>
        </section>

        {/* Academy overview statistics */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card>
            <p className="text-xs text-slate-500">Career Pathways</p>
            <p className="mt-3 text-3xl font-bold text-white">10</p>
            <p className="mt-2 text-xs text-slate-500">
              Professional specializations
            </p>
          </Card>

          <Card>
            <p className="text-xs text-slate-500">Learning Model</p>
            <p className="mt-3 text-xl font-bold text-white">Hybrid</p>
            <p className="mt-2 text-xs text-slate-500">
              Theory and practical exercises
            </p>
          </Card>

          <Card>
            <p className="text-xs text-slate-500">Practical Training</p>
            <p className="mt-3 text-xl font-bold text-white">Hands-on</p>
            <p className="mt-2 text-xs text-slate-500">
              Guided professional workflows
            </p>
          </Card>

          <Card>
            <p className="text-xs text-slate-500">Learning Approach</p>
            <p className="mt-3 text-xl font-bold text-white">
              Competency-based
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Skills developed progressively
            </p>
          </Card>
        </section>

        {/* Shared Foundation Academy entry */}
        <section>
          <Card
            padding="lg"
            className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#102b40] via-[#112438] to-[#101b2b]"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-xl text-cyan-400">
                    <span aria-hidden="true">◆</span>
                  </span>

                  <span className="text-xs font-bold tracking-[0.18em] text-cyan-400">
                    LEVEL 01 · SHARED LEARNING
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-bold text-white md:text-2xl">
                  Foundation Academy
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
                  Build the technical knowledge and essential skills
                  required for a successful cybersecurity career.
                  Explore five shared foundation courses covering
                  computer systems, networking, cybersecurity,
                  programming and professional security practices.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Computer Systems",
                    "Networking",
                    "Cybersecurity",
                    "Programming",
                    "Professional Practice",
                  ].map((course) => (
                    <span
                      key={course}
                      className="rounded-lg border border-cyan-500/15 bg-slate-950/30 px-3 py-2 text-xs text-slate-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-3 lg:w-56">
                <div className="rounded-xl border border-cyan-500/20 bg-slate-950/30 p-4 text-center">
                  <p className="text-3xl font-bold text-cyan-400">05</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Shared foundation courses
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Supporting all 10 career pathways
                  </p>
                </div>

                <Link href="/academy/foundations" className="block">
                  <Button className="w-full">
                    Explore Foundations →
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </section>

        {/* Career pathway selection */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-white">
                Explore Career Pathways
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Select a specialization to explore its professional curriculum.
              </p>
            </div>

            <span className="text-xs text-slate-500">
              10 professional pathways
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {pathways.map((pathway) => (
              <Card
                key={pathway.number}
                padding="lg"
                className="flex h-full flex-col rounded-xl border-white/[0.08] bg-[#101b2b]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-sm font-bold text-cyan-400">
                    {pathway.number}
                  </span>

                  <StatusBadge
                    status={
                      pathway.status as "operational" | "coming-soon"
                    }
                  />
                </div>

                <div className="mt-5 flex-1">
                  <p className="text-[10px] font-bold tracking-[0.15em] text-cyan-400">
                    {pathway.category.toUpperCase()}
                  </p>

                  <h3 className="mt-3 text-lg font-bold text-white">
                    {pathway.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {pathway.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <p className="text-xs text-slate-500">
                    {pathway.level}
                  </p>

                  {pathway.number === "01" ? (
                    <Link
                      href="/academy/soc-analyst"
                      className="mt-4 block"
                    >
                      <Button className="w-full">
                        Explore Pathway →
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      className="w-full"
                      variant="outline"
                      disabled
                    >
                      Coming Soon
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Academy learning philosophy */}
        <Card padding="lg">
          <h2 className="text-lg font-bold text-white">
            How Professional Learning Works
          </h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["01", "Learn", "Study concepts and professional foundations."],
              ["02", "Practise", "Work through guided practical exercises."],
              ["03", "Investigate", "Apply your knowledge to realistic scenarios."],
              ["04", "Demonstrate", "Complete assessments to demonstrate competence."],
            ].map(([number, title, description]) => (
              <div key={number}>
                <span className="text-sm font-bold text-cyan-400">
                  {number}
                </span>

                <h3 className="mt-2 font-semibold text-white">
                  {title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </AppShell>
  );
}

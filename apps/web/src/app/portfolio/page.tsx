
import AppShell from "@/components/layout/AppShell";

const assessmentAreas = [
  {
    number: "01",
    title: "Knowledge Assessment",
    category: "PROFESSIONAL KNOWLEDGE",
    description:
      "Evaluate your understanding of cybersecurity principles, security operations, technologies and professional practices.",
    level: "Beginner to Advanced",
    status: "Planned",
  },
  {
    number: "02",
    title: "Practical Skills Evaluation",
    category: "TECHNICAL COMPETENCY",
    description:
      "Demonstrate your ability to analyse security evidence, investigate incidents and apply technical knowledge.",
    level: "Intermediate to Advanced",
    status: "Planned",
  },
  {
    number: "03",
    title: "Scenario-Based Assessment",
    category: "PROFESSIONAL JUDGEMENT",
    description:
      "Respond to realistic cybersecurity situations and demonstrate sound investigative and operational decisions.",
    level: "Beginner to Advanced",
    status: "Planned",
  },
  {
    number: "04",
    title: "Professional Readiness",
    category: "CAREER DEVELOPMENT",
    description:
      "Review your demonstrated competencies, identify skill gaps and understand your readiness for professional responsibilities.",
    level: "Progressive",
    status: "Planned",
  },
];

const portfolioFeatures = [
  {
    number: "01",
    title: "Practical Work Evidence",
    description:
      "Maintain records of completed exercises, investigations and practical assignments.",
  },
  {
    number: "02",
    title: "Investigation Reports",
    description:
      "Organise documented findings, technical analysis and professional investigation reports.",
  },
  {
    number: "03",
    title: "Competency Records",
    description:
      "Track demonstrated skills and assessment outcomes across your learning pathway.",
  },
  {
    number: "04",
    title: "Professional Portfolio",
    description:
      "Build an organised collection of work that can support your professional development and career journey.",
  },
];

const assessmentPrinciples = [
  {
    number: "01",
    title: "Evidence-Based Evaluation",
    description:
      "Competency decisions must be supported by demonstrated knowledge and practical evidence.",
  },
  {
    number: "02",
    title: "Independent Assessment",
    description:
      "Formal assessment results must reflect the learner's own performance.",
  },
  {
    number: "03",
    title: "Transparent Results",
    description:
      "Assessment criteria and performance outcomes should be clear and understandable.",
  },
  {
    number: "04",
    title: "Continuous Improvement",
    description:
      "Assessment findings should help learners identify gaps and improve their professional skills.",
  },
];

export default function PortfolioPage() {
  return (
    <AppShell>
      <div className="space-y-12 pb-12">
        {/* Page introduction */}
        <section className="pt-4">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
            <span className="mr-2">●</span>
            Professional Assessment & Development
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Assessment & Portfolio
          </h1>

          <p className="mt-5 max-w-4xl text-lg leading-9 text-slate-400">
            Demonstrate your cybersecurity knowledge, evaluate your practical
            abilities and build a professional record of your learning,
            investigations and technical achievements.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-amber-500/25 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-400">
            <span>●</span>
            Assessment Infrastructure Preparing
          </div>
        </section>

        {/* Main banner */}
        <section className="relative overflow-hidden rounded-3xl border border-cyan-500/25 bg-gradient-to-br from-[#102b40] via-[#102033] to-[#101a2a] p-8 md:p-12">
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-cyan-500/10" />
          <div className="absolute -right-8 -top-16 h-64 w-64 rounded-full border border-cyan-500/10" />

          <div className="relative max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
              YOUR PROFESSIONAL DEVELOPMENT
            </p>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-white md:text-4xl">
              Knowledge is important. Demonstrated competence matters.
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
              Move beyond completing lessons. Demonstrate what you understand,
              document what you can do and build evidence of your development
              as a cybersecurity professional.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200">
                Knowledge Evaluation
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200">
                Practical Competence
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200">
                Professional Portfolio
              </span>
            </div>
          </div>
        </section>

        {/* Overview statistics */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Assessment Categories",
              value: "04",
              detail: "Planned evaluation areas",
            },
            {
              label: "Competency Records",
              value: "Planned",
              detail: "Performance documentation",
            },
            {
              label: "Portfolio",
              value: "Preparing",
              detail: "Professional work evidence",
            },
            {
              label: "Certification",
              value: "Future",
              detail: "Credential framework",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-800 bg-[#101c2c] p-6"
            >
              <p className="text-sm text-slate-400">{item.label}</p>
              <h3 className="mt-4 text-3xl font-bold text-white">
                {item.value}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{item.detail}</p>
            </div>
          ))}
        </section>

        {/* Assessment library */}
        <section>
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-white">
              Professional Assessment Areas
            </h2>
            <p className="mt-2 text-slate-400">
              Structured evaluations designed to measure cybersecurity
              knowledge, practical abilities and professional judgement.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {assessmentAreas.map((area) => (
              <article
                key={area.number}
                className="rounded-2xl border border-slate-800 bg-[#101c2c] p-7 transition-colors hover:border-cyan-500/30"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-bold text-cyan-400">
                    ASSESSMENT {area.number}
                  </span>
                  <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-400">
                    {area.status}
                  </span>
                </div>

                <p className="mt-8 text-xs font-bold tracking-[0.2em] text-cyan-400">
                  {area.category}
                </p>

                <h3 className="mt-3 text-xl font-bold text-white">
                  {area.title}
                </h3>

                <p className="mt-5 min-h-20 text-sm leading-7 text-slate-400">
                  {area.description}
                </p>

                <div className="mt-7 border-t border-slate-800 pt-5">
                  <span className="text-sm text-slate-500">
                    {area.level}
                  </span>
                  <p className="mt-4 text-sm text-slate-500">
                    Assessment environment under development
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Portfolio */}
        <section>
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-white">
              Your Professional Portfolio
            </h2>
            <p className="mt-2 text-slate-400">
              A structured record of your practical learning and demonstrated
              cybersecurity abilities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {portfolioFeatures.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-slate-800 bg-[#101c2c] p-7"
              >
                <span className="text-sm font-bold text-cyan-400">
                  {feature.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {feature.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-slate-800 pt-5">
                  <span className="text-sm text-slate-500">
                    Portfolio feature
                  </span>
                  <span className="text-xs font-semibold text-violet-400">
                    Preparing
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Assessment principles */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#101c2c] p-8">
            <h2 className="text-2xl font-bold text-white">
              Assessment Philosophy
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              Professional competence must be demonstrated through knowledge,
              practical work and responsible decision-making.
            </p>

            <div className="mt-8 space-y-7">
              {assessmentPrinciples.map((principle) => (
                <div key={principle.number} className="flex gap-4">
                  <span className="font-bold text-cyan-400">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#101c2c] p-8">
            <h2 className="text-2xl font-bold text-white">
              Professional Development Journey
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              Your learning journey will progressively connect education,
              practical experience, assessment and professional evidence.
            </p>

            <div className="mt-8 space-y-7">
              {[
                ["01", "Learn", "Build foundational cybersecurity knowledge."],
                ["02", "Practise", "Apply knowledge through practical exercises."],
                ["03", "Demonstrate", "Complete independent competency assessments."],
                ["04", "Document", "Build a portfolio of verified work evidence."],
              ].map(([number, title, description]) => (
                <div key={number} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 font-bold text-cyan-400">
                    {number}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Infrastructure notice */}
        <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-8">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
            ASSESSMENT INFRASTRUCTURE
          </p>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-white">
                Professional assessment services are being prepared.
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
                Independent assessments, competency tracking, portfolio
                management and professional reporting will be introduced
                progressively. XP and achievements will remain separate from
                formal competency results.
              </p>
            </div>

            <div className="shrink-0 rounded-xl border border-amber-500/20 bg-amber-500/10 px-6 py-4 text-sm font-semibold text-amber-400">
              Infrastructure Preparing
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-800 pt-8 text-center">
          <p className="text-sm tracking-wide text-slate-600">
            VERIFY CYBER RANGE · PROFESSIONAL ASSESSMENT & PORTFOLIO
          </p>
        </footer>
      </div>
    </AppShell>
  );
}

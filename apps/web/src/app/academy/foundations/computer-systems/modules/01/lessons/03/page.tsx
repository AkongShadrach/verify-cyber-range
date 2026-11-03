
"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";

const PROGRESS_KEY = "vcr-foundation-course01-module01-progress";

type LessonProgress = {
  completed: boolean;
  score: number;
};

type ModuleProgress = Record<string, LessonProgress>;

const questions = [
  {
    question: "What is the primary purpose of RAM?",
    options: [
      "To permanently store files",
      "To temporarily hold data and instructions currently in use",
      "To display information on the monitor",
      "To connect computers to the internet",
    ],
    answer: 1,
    explanation:
      "RAM provides temporary working space for the operating system, applications and data currently being used by the computer.",
  },
  {
    question: "Why is RAM described as volatile memory?",
    options: [
      "It changes its physical size",
      "It permanently stores information",
      "Its contents are normally lost when power is removed",
      "It only works when connected to the internet",
    ],
    answer: 2,
    explanation:
      "Volatile memory requires power to retain its contents. When the computer loses power, information held in ordinary RAM is lost.",
  },
  {
    question: "What is the main advantage of CPU cache?",
    options: [
      "It permanently stores documents",
      "It keeps frequently needed data close to the processor",
      "It replaces the operating system",
      "It increases the size of the hard drive",
    ],
    answer: 1,
    explanation:
      "CPU cache is very fast memory that keeps frequently needed information close to the processor, reducing access delays.",
  },
  {
    question: "What happens when a computer does not have enough available RAM?",
    options: [
      "The computer automatically gains more CPU cores",
      "Applications may slow down or the system may use virtual memory",
      "The monitor stops producing light",
      "All stored files are permanently deleted",
    ],
    answer: 1,
    explanation:
      "When physical memory becomes insufficient, the operating system may use storage as virtual memory. This can be slower than accessing RAM.",
  },
  {
    question: "Why might a cybersecurity analyst investigate unusual memory usage?",
    options: [
      "It may indicate suspicious processes or abnormal application behaviour",
      "It always means the computer has a virus",
      "It proves the hard drive is damaged",
      "It means the computer is disconnected from the network",
    ],
    answer: 0,
    explanation:
      "Unexpected memory consumption can result from legitimate workloads, software problems or malicious activity. Analysts investigate before reaching a conclusion.",
  },
];

const memoryTypes = [
  {
    number: "01",
    title: "DRAM — Dynamic Random Access Memory",
    description:
      "DRAM is the type of memory commonly used as a computer's main system RAM. It stores information in memory cells that require periodic refreshing.",
    role: "Main system memory",
    example:
      "The memory modules installed in a desktop computer or laptop.",
  },
  {
    number: "02",
    title: "SRAM — Static Random Access Memory",
    description:
      "SRAM stores information without requiring the periodic refresh used by DRAM. It is generally faster and more expensive per bit, making it suitable for processor cache.",
    role: "High-speed memory",
    example:
      "Cache memory used within or close to a processor.",
  },
  {
    number: "03",
    title: "DDR Memory",
    description:
      "Double Data Rate (DDR) memory is a family of SDRAM technologies used in modern computers. Generations include DDR3, DDR4 and DDR5.",
    role: "Modern system memory technology",
    example:
      "A laptop or desktop equipped with DDR4 or DDR5 memory.",
  },
];

const memoryHierarchy = [
  {
    level: "01",
    name: "CPU Registers",
    speed: "Extremely fast",
    purpose: "Hold immediate processing information.",
    color: "border-purple-400/30 bg-purple-400/10 text-purple-300",
  },
  {
    level: "02",
    name: "CPU Cache",
    speed: "Very fast",
    purpose: "Keep frequently needed data close to the processor.",
    color: "border-blue-400/30 bg-blue-400/10 text-blue-300",
  },
  {
    level: "03",
    name: "RAM",
    speed: "Fast",
    purpose: "Hold active applications and working data.",
    color: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  },
  {
    level: "04",
    name: "SSD / HDD",
    speed: "Slower than RAM",
    purpose: "Retain programmes and files for long-term use.",
    color: "border-green-400/30 bg-green-400/10 text-green-300",
  },
];

export default function RamMemoryLesson() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const answeredCount = questions.filter(
    (_, index) => answers[index] !== undefined
  ).length;

  const allAnswered = answeredCount === questions.length;

  const selectAnswer = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;

    setAnswers((current) => {
      const updated = [...current];
      updated[questionIndex] = optionIndex;
      return updated;
    });
  };

  const resetAssessment = () => {
    setAnswers([]);
    setSubmitted(false);
  };

  const submitAssessment = () => {
  if (!allAnswered) return;

  setSubmitted(true);

  if (score >= 4) {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);

      const progress: ModuleProgress = saved
        ? JSON.parse(saved)
        : {};

      const previousScore = progress["03"]?.score ?? 0;

      progress["03"] = {
        completed: true,
        score: Math.max(score, previousScore),
      };

      localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error("Unable to save Lesson 03 progress:", error);
    }
  }
};

  return (
    <AppShell>
      <div className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl">

          {/* Breadcrumb */}
          <div className="mb-7 flex flex-wrap items-center gap-2 text-xs text-slate-400 sm:text-sm">
            <Link href="/academy" className="hover:text-cyan-400">
              Professional Academy
            </Link>
            <span>/</span>
            <Link href="/academy/foundations" className="hover:text-cyan-400">
              Foundation Academy
            </Link>
            <span>/</span>
            <Link
              href="/academy/foundations/computer-systems"
              className="hover:text-cyan-400"
            >
              Computer Systems
            </Link>
            <span>/</span>
            <Link
              href="/academy/foundations/computer-systems/modules/01"
              className="hover:text-cyan-400"
            >
              Module 01
            </Link>
            <span>/</span>
            <span className="text-cyan-400">Lesson 03</span>
          </div>

          {/* Hero */}
          <section className="mb-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] to-[#0b1728] p-6 sm:p-9">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                FOUNDATION COURSE 01
              </span>
              <span className="rounded-full border border-slate-600 bg-slate-800/60 px-3 py-1 text-xs text-slate-300">
                MODULE 01 · LESSON 03
              </span>
            </div>

            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
              Computer Architecture
            </p>

            <h1 className="mb-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl">
              RAM and Memory
            </h1>

            <p className="max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              Discover how computers temporarily store and access information.
              Understand RAM, memory technologies, cache, virtual memory and
              why memory activity matters when investigating computer systems.
            </p>

            <div className="mt-7 flex flex-wrap gap-5 text-xs text-slate-400 sm:text-sm">
              <span>◷ Approximately 30–40 minutes</span>
              <span>◈ Beginner level</span>
              <span>▣ Knowledge assessment included</span>
            </div>
          </section>

          {/* Objectives */}
          <section className="mb-8 rounded-2xl border border-slate-700 bg-[#111f32] p-6 sm:p-7">
            <h2 className="mb-5 text-xl font-semibold text-white">
              Learning Objectives
            </h2>

            <p className="mb-5 text-sm leading-6 text-slate-400">
              By the end of this lesson, you should be able to:
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Explain the purpose of Random Access Memory.",
                "Distinguish between volatile and non-volatile memory.",
                "Identify common RAM technologies.",
                "Explain the relationship between RAM and CPU cache.",
                "Understand the computer memory hierarchy.",
                "Explain virtual memory and memory pressure.",
                "Recognise memory-related cybersecurity concerns.",
              ].map((objective, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-slate-700/70 bg-[#0b1728] p-4"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-xs font-bold text-cyan-400">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-slate-300">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 1 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                01
              </span>
              <h2 className="text-xl font-semibold text-white">
                What Is RAM?
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-700 bg-[#111f32] p-6 text-sm leading-7 text-slate-300">
              <p>
                <strong className="text-white">
                  Random Access Memory (RAM)
                </strong>{" "}
                is the computer's main working memory. It temporarily holds
                information that the processor and running applications need
                to access while the computer is operating.
              </p>

              <p>
                When you open a web browser, edit a document or run an
                application, the computer loads the necessary programme
                instructions and data into memory so they can be accessed
                during execution.
              </p>

              <p>
                RAM is designed for fast access to active information. It is
                different from an SSD or hard drive, which retains files and
                programmes even after the computer is switched off.
              </p>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-400/5 p-5">
                <p className="mb-2 font-semibold text-cyan-300">
                  Think of RAM as a working desk
                </p>
                <p className="text-slate-300">
                  Imagine using a desk to work on several documents. The
                  documents you are currently using stay on the desk, while
                  other documents remain stored in a filing cabinet. RAM is
                  similar to the desk: it holds information you are actively
                  working with. Storage is similar to the filing cabinet.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                02
              </span>
              <h2 className="text-xl font-semibold text-white">
                Volatile and Non-Volatile Memory
              </h2>
            </div>

            <p className="mb-5 text-sm leading-7 text-slate-400">
              One important way to understand computer memory is to distinguish
              between volatile and non-volatile memory.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-amber-400/30 bg-[#111f32] p-5">
                <span className="mb-4 inline-flex rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                  VOLATILE
                </span>

                <h3 className="mb-3 text-lg font-semibold text-white">
                  Temporary Memory
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  Volatile memory requires electrical power to retain its
                  information. When power is removed, its contents are normally
                  lost.
                </p>

                <div className="mt-5 rounded-xl bg-[#0b1728] p-4">
                  <p className="text-xs font-semibold text-amber-300">
                    Common example
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    RAM
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-green-400/30 bg-[#111f32] p-5">
                <span className="mb-4 inline-flex rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                  NON-VOLATILE
                </span>

                <h3 className="mb-3 text-lg font-semibold text-white">
                  Persistent Memory
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  Non-volatile memory retains information even when power is
                  removed. It is used to preserve information for future use.
                </p>

                <div className="mt-5 rounded-xl bg-[#0b1728] p-4">
                  <p className="text-xs font-semibold text-green-300">
                    Common examples
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    SSD, HDD and flash memory
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-700 bg-[#111f32] p-5">
              <h3 className="mb-3 font-semibold text-white">
                What happens when you switch off your computer?
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-amber-400">●</span>
                  <p className="leading-6 text-slate-400">
                    Information held in ordinary RAM is lost when power is
                    removed.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-green-400">●</span>
                  <p className="leading-6 text-slate-400">
                    Files saved to an SSD or hard drive remain available after
                    the computer is switched on again.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                03
              </span>
              <h2 className="text-xl font-semibold text-white">
                Types of RAM and Memory Technologies
              </h2>
            </div>

            <div className="space-y-4">
              {memoryTypes.map((memory) => (
                <article
                  key={memory.number}
                  className="rounded-2xl border border-slate-700 bg-[#111f32] p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-sm font-bold text-cyan-400">
                      {memory.number}
                    </span>

                    <div className="min-w-0">
                      <h3 className="mb-2 text-base font-semibold text-white">
                        {memory.title}
                      </h3>

                      <p className="text-sm leading-7 text-slate-400">
                        {memory.description}
                      </p>

                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        <div className="rounded-lg bg-[#0b1728] p-3">
                          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                            Primary role
                          </p>
                          <p className="text-xs text-slate-300">
                            {memory.role}
                          </p>
                        </div>

                        <div className="rounded-lg bg-[#0b1728] p-3">
                          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                            Example
                          </p>
                          <p className="text-xs text-slate-300">
                            {memory.example}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Section 4 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                04
              </span>
              <h2 className="text-xl font-semibold text-white">
                Understanding the Memory Hierarchy
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="mb-5 text-sm leading-7 text-slate-300">
                Computers use different levels of memory because no single
                memory technology provides the perfect balance of speed,
                capacity and cost.
              </p>

              <div className="mb-6 space-y-3">
                {memoryHierarchy.map((item) => (
                  <div
                    key={item.level}
                    className={`rounded-xl border p-4 ${item.color}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold">
                        {item.level}. {item.name}
                      </h3>

                      <span className="rounded-full bg-black/20 px-3 py-1 text-[10px] font-semibold">
                        {item.speed}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-5 text-slate-300">
                      {item.purpose}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-400/5 p-4">
                <p className="font-semibold text-cyan-300">
                  Understanding the relationship
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Registers and cache provide very fast access for the CPU.
                  RAM provides larger working space for active programmes.
                  SSDs and hard drives provide persistent storage for files
                  and applications.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                05
              </span>
              <h2 className="text-xl font-semibold text-white">
                RAM Capacity and Computer Performance
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="text-sm leading-7 text-slate-300">
                RAM capacity describes how much information the computer can
                hold in its working memory at a given time. It is commonly
                measured in gigabytes (GB).
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { size: "4 GB", label: "Limited capacity" },
                  { size: "8 GB", label: "Basic everyday use" },
                  { size: "16 GB", label: "More multitasking capacity" },
                  { size: "32 GB", label: "Larger workloads" },
                ].map((item) => (
                  <div
                    key={item.size}
                    className="rounded-xl border border-slate-700 bg-[#0b1728] p-4 text-center"
                  >
                    <p className="text-xl font-bold text-cyan-300">
                      {item.size}
                    </p>
                    <p className="mt-2 text-[10px] leading-5 text-slate-400">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-5 text-slate-500">
                These are illustrative capacity examples, not universal
                performance requirements. Actual requirements depend on the
                operating system, applications and workload.
              </p>

              <div>
                <h3 className="mb-2 font-semibold text-white">
                  What is memory pressure?
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  Memory pressure occurs when applications and system processes
                  require more working memory than is readily available. The
                  computer may need to move less frequently used memory pages
                  to storage through a process commonly associated with virtual
                  memory.
                </p>
              </div>

              <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
                <p className="font-semibold text-amber-300">
                  What is virtual memory?
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Virtual memory is a memory-management technique that allows
                  an operating system to use storage as backing for memory
                  pages that are not currently kept in physical RAM. It helps
                  manage memory demand, but storage access is generally slower
                  than accessing RAM.
                </p>
              </div>
            </div>
          </section>

          {/* Section 6 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                06
              </span>
              <h2 className="text-xl font-semibold text-white">
                Memory and Cybersecurity
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="mb-5 text-sm leading-7 text-slate-300">
                Memory is important in cybersecurity because programmes,
                operating systems and malicious software all use memory while
                executing.
              </p>

              <div className="space-y-3">
                {[
                  {
                    title: "Memory-intensive processes",
                    detail:
                      "An application consuming unusually large amounts of memory may need investigation. The activity could be legitimate, poorly optimised or suspicious.",
                  },
                  {
                    title: "Malware execution",
                    detail:
                      "Some malicious programmes execute code in memory. Investigators may examine memory-related behaviour when analysing suspicious activity.",
                  },
                  {
                    title: "Sensitive information in memory",
                    detail:
                      "Applications may temporarily hold sensitive information in memory while processing it. Exposure of this information can create security risks.",
                  },
                  {
                    title: "Memory corruption vulnerabilities",
                    detail:
                      "Programming errors such as buffer overflows can affect how software handles memory and may create opportunities for exploitation.",
                  },
                  {
                    title: "Memory forensics",
                    detail:
                      "In appropriate investigations, specialists can capture and examine volatile memory to understand running processes and other system activity.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-700/70 bg-[#0b1728] p-4"
                  >
                    <h3 className="mb-1 font-semibold text-cyan-300">
                      {item.title}
                    </h3>

                    <p className="text-sm leading-6 text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-400/5 p-4">
                <p className="font-semibold text-white">
                  Professional SOC connection
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Suppose a workstation suddenly begins consuming unusually
                  large amounts of memory. A SOC analyst should identify the
                  responsible process, examine its behaviour and gather
                  supporting evidence before deciding whether the activity is
                  malicious.
                </p>
              </div>
            </div>
          </section>

          {/* Knowledge Check */}
          <section className="mb-8 rounded-2xl border border-slate-700 bg-[#111f32] p-6 sm:p-7">
            <div className="mb-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Check Your Understanding
              </p>

              <h2 className="text-xl font-semibold text-white">
                Quick Knowledge Check
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Reinforce your understanding before attempting the formal
                lesson assessment.
              </p>
            </div>

            <div className="space-y-4">
              <KnowledgeQuestion
                number={1}
                question="Which type of memory is commonly used as a computer's main system RAM?"
                options={["DRAM", "SRAM", "ROM only", "Optical storage"]}
                answer={0}
                explanation="DRAM is commonly used for main system memory."
              />

              <KnowledgeQuestion
                number={2}
                question="What happens to ordinary RAM contents when power is removed?"
                options={[
                  "They are permanently saved",
                  "They are normally lost",
                  "They move automatically to the monitor",
                  "They become CPU cache",
                ]}
                answer={1}
                explanation="Ordinary RAM is volatile and requires power to retain its contents."
              />

              <KnowledgeQuestion
                number={3}
                question="Which memory is designed to keep frequently needed information close to the CPU?"
                options={["SSD", "HDD", "CPU cache", "USB flash drive"]}
                answer={2}
                explanation="CPU cache reduces the delay involved in accessing frequently needed information."
              />

              <KnowledgeQuestion
                number={4}
                question="What is virtual memory used for?"
                options={[
                  "To replace the CPU",
                  "To help manage memory demand using storage as backing for memory pages",
                  "To permanently increase physical RAM",
                  "To display graphics",
                ]}
                answer={1}
                explanation="Virtual memory helps the operating system manage memory demand by using storage as backing for memory pages."
              />

              <KnowledgeQuestion
                number={5}
                question="Why is memory forensics useful?"
                options={[
                  "It allows investigators to examine volatile system information",
                  "It permanently repairs damaged RAM",
                  "It increases CPU clock speed",
                  "It replaces network monitoring",
                ]}
                answer={0}
                explanation="Memory forensics can help investigators examine running processes and other volatile information from a captured memory image."
              />
            </div>
          </section>

          {/* Formal Assessment */}
          <section className="mb-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] to-[#111f32] p-6 sm:p-8">
            <div className="mb-5">
              <span className="mb-3 inline-block rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                LESSON ASSESSMENT
              </span>

              <h2 className="text-2xl font-bold text-white">
                Test Your Knowledge
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Complete all five questions to assess your understanding of
                RAM and memory. Review the explanations after submission and
                retake the assessment if necessary.
              </p>
            </div>

            <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
              <span>Questions answered</span>
              <span className="font-semibold text-cyan-300">
                {answeredCount} / 5
              </span>
            </div>

            <div className="mb-7 h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all"
                style={{ width: `${(answeredCount / 5) * 100}%` }}
              />
            </div>

            <div className="space-y-6">
              {questions.map((question, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-slate-700 bg-[#0b1728]/70 p-5"
                >
                  <p className="mb-4 text-sm font-semibold leading-6 text-white">
                    <span className="mr-2 text-cyan-400">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    {question.question}
                  </p>

                  <div className="space-y-2">
                    {question.options.map((option, optionIndex) => {
                      const selected = answers[index] === optionIndex;
                      const correct = question.answer === optionIndex;

                      let optionStyle =
                        "border-slate-700 bg-[#111f32] text-slate-300 hover:border-cyan-400/50";

                      if (selected && !submitted) {
                        optionStyle =
                          "border-cyan-400 bg-cyan-400/10 text-white";
                      }

                      if (submitted && correct) {
                        optionStyle =
                          "border-green-400/50 bg-green-400/10 text-green-300";
                      } else if (submitted && selected && !correct) {
                        optionStyle =
                          "border-red-400/50 bg-red-400/10 text-red-300";
                      }

                      return (
                        <button
                          key={optionIndex}
                          type="button"
                          disabled={submitted}
                          onClick={() => selectAnswer(index, optionIndex)}
                          className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition ${optionStyle} ${
                            submitted ? "cursor-default" : "cursor-pointer"
                          }`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs">
                            {String.fromCharCode(65 + optionIndex)}
                          </span>

                          <span className="flex-1">{option}</span>

                          {submitted && correct && (
                            <span className="text-xs font-bold">✓</span>
                          )}

                          {submitted && selected && !correct && (
                            <span className="text-xs font-bold">✕</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-4 rounded-lg border border-slate-700 bg-[#111f32] p-3">
                      <p
                        className={`mb-1 text-xs font-bold ${
                          answers[index] === question.answer
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {answers[index] === question.answer
                          ? "Correct answer"
                          : "Incorrect answer"}
                      </p>

                      <p className="text-xs leading-6 text-slate-400">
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
                disabled={!allAnswered}
                onClick={submitAssessment}
                className="mt-7 w-full rounded-xl bg-cyan-400 px-5 py-4 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Submit Assessment
              </button>
            ) : (
              <div className="mt-7 rounded-xl border border-slate-700 bg-[#0b1728] p-5 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Your assessment result
                </p>

                <p className="mt-3 text-4xl font-bold text-white">
                  {score}/5
                </p>

                <p className="mt-2 text-sm text-slate-300">
                  {score >= 4
  ? score === 5
    ? "Excellent work! You passed this lesson and demonstrated a strong understanding of RAM and memory."
    : "Well done! You passed this lesson. Review the explanations to strengthen your understanding."
  : "You have not yet reached the passing score of 4/5. Review the lesson material and try again."}
                </p>

                <button
                  type="button"
                  onClick={resetAssessment}
                  className="mt-5 rounded-lg border border-cyan-400/40 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
                >
                  Retake Assessment
                </button>
              </div>
            )}
          </section>

          {/* Summary */}
          <section className="mb-8 rounded-2xl border border-slate-700 bg-[#111f32] p-6">
            <h2 className="mb-4 text-xl font-semibold text-white">
              Lesson Summary
            </h2>

            <p className="mb-4 text-sm leading-7 text-slate-300">
              RAM provides the working memory required by active applications
              and system processes. It works alongside CPU registers, cache
              and persistent storage to support computer operations.
            </p>

            <div className="space-y-2 text-sm text-slate-400">
              <p>✓ RAM temporarily holds active data and instructions.</p>
              <p>✓ Ordinary RAM is volatile memory.</p>
              <p>✓ DRAM is commonly used as main system memory.</p>
              <p>✓ SRAM is commonly used for CPU cache.</p>
              <p>✓ Memory hierarchy balances speed, capacity and cost.</p>
              <p>✓ Virtual memory helps manage memory demand.</p>
              <p>✓ Memory activity can provide valuable security evidence.</p>
            </div>

            <p className="mt-5 border-t border-slate-700 pt-5 text-sm leading-6 text-cyan-300">
              Professional takeaway: Memory is more than a computer
              performance resource. It can also contain valuable information
              about what a system was doing during a security incident.
            </p>
          </section>

          {/* Navigation */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-700 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/02"
              className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:bg-slate-700"
            >
              ← Previous Lesson
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/04"
              className="inline-flex items-center justify-center rounded-xl bg-green-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-400"
            >
              Next Lesson: Storage Devices →
            </Link>
          </div>

          <p className="mt-8 text-center text-xs text-slate-600">
            VERIFY CYBER RANGE · Foundation Academy · Computer Systems and
            Operating Systems
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function KnowledgeQuestion({
  number,
  question,
  options,
  answer,
  explanation,
}: {
  number: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  return (
    <div className="rounded-xl border border-slate-700 bg-[#0b1728] p-4">
      <p className="mb-4 text-sm font-semibold leading-6 text-white">
        {number}. {question}
      </p>

      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option, index) => (
          <button
            key={index}
            type="button"
            disabled={checked}
            onClick={() => setSelected(index)}
            className={`rounded-lg border p-3 text-left text-xs leading-5 transition ${
              selected === index
                ? "border-cyan-400 bg-cyan-400/10 text-cyan-200"
                : "border-slate-700 bg-[#111f32] text-slate-300 hover:border-slate-500"
            }`}
          >
            {String.fromCharCode(65 + index)}. {option}
          </button>
        ))}
      </div>

      {!checked ? (
        <button
          type="button"
          disabled={selected === null}
          onClick={() => setChecked(true)}
          className="mt-4 rounded-lg border border-cyan-400/30 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/10 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Check Answer
        </button>
      ) : (
        <div className="mt-4 rounded-lg border border-slate-700 bg-[#111f32] p-3">
          <p
            className={`text-xs font-bold ${
              selected === answer ? "text-green-400" : "text-red-400"
            }`}
          >
            {selected === answer ? "Correct!" : "Not quite. Review this:"}
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-400">
            {explanation}
          </p>

          <button
            type="button"
            onClick={() => {
              setSelected(null);
              setChecked(false);
            }}
            className="mt-3 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

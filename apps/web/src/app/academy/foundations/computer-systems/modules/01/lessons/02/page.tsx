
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
    question: "What is the primary responsibility of the CPU?",
    options: [
      "Permanently storing files",
      "Executing instructions and processing data",
      "Displaying images",
      "Connecting computers to a network",
    ],
    answer: 1,
    explanation:
      "The Central Processing Unit executes program instructions, performs calculations and coordinates processing activities.",
  },
  {
    question: "Which CPU component performs arithmetic and logical operations?",
    options: [
      "Control Unit",
      "Arithmetic Logic Unit",
      "RAM",
      "Storage controller",
    ],
    answer: 1,
    explanation:
      "The Arithmetic Logic Unit (ALU) performs mathematical calculations and logical comparisons.",
  },
  {
    question: "What does the Control Unit do?",
    options: [
      "Stores files permanently",
      "Displays information on the monitor",
      "Coordinates and directs CPU operations",
      "Provides internet connectivity",
    ],
    answer: 2,
    explanation:
      "The Control Unit directs processor activities and coordinates the movement of instructions and data.",
  },
  {
    question: "What are CPU registers?",
    options: [
      "External storage devices",
      "Small, very fast storage locations inside the processor",
      "Network connection ports",
      "Cooling components",
    ],
    answer: 1,
    explanation:
      "Registers are small, high-speed storage locations inside the CPU that hold data, instructions and addresses needed during processing.",
  },
  {
    question: "Why should a cybersecurity analyst understand CPU processes?",
    options: [
      "To understand how programs execute and investigate suspicious activity",
      "To avoid examining system logs",
      "To permanently increase computer storage",
      "To replace the operating system",
    ],
    answer: 0,
    explanation:
      "Understanding processing helps analysts investigate unfamiliar processes, excessive CPU usage and potentially malicious programme activity.",
  },
];

const cpuComponents = [
  {
    number: "01",
    title: "Control Unit (CU)",
    description:
      "The Control Unit coordinates the activities of the processor. It directs how instructions are retrieved, interpreted and executed.",
    responsibility: "Coordinates processor operations",
    example:
      "Directing the processor to retrieve an instruction and move the required data.",
  },
  {
    number: "02",
    title: "Arithmetic Logic Unit (ALU)",
    description:
      "The ALU performs arithmetic operations such as addition and subtraction, as well as logical operations and comparisons.",
    responsibility: "Performs calculations and logical comparisons",
    example:
      "Calculating 15 + 5 or comparing whether two values are equal.",
  },
  {
    number: "03",
    title: "Registers",
    description:
      "Registers are very small, high-speed storage locations within the CPU. They temporarily hold information needed immediately during processing.",
    responsibility: "Holds immediate processing information",
    example:
      "Holding values that the processor is currently using in a calculation.",
  },
  {
    number: "04",
    title: "CPU Cache",
    description:
      "Cache is high-speed memory located on or very close to the processor. It keeps frequently needed information available to reduce delays when accessing main memory.",
    responsibility: "Reduces access delays",
    example:
      "Keeping frequently accessed instructions or data close to the processor.",
  },
];

const instructionStages = [
  {
    number: "01",
    title: "Fetch",
    description:
      "The processor retrieves the next instruction from memory.",
    detail: "The instruction is brought into the CPU for processing.",
  },
  {
    number: "02",
    title: "Decode",
    description:
      "The processor interprets the instruction to determine what operation is required.",
    detail: "The Control Unit helps coordinate this stage.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "The processor performs the requested operation.",
    detail:
      "The ALU may perform a calculation or comparison, depending on the instruction.",
  },
  {
    number: "04",
    title: "Store the Result",
    description:
      "The result is written to a register or another appropriate storage location.",
    detail:
      "The result may subsequently be used by another instruction or programme operation.",
  },
];

export default function CpuProcessingLesson() {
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

      const previousScore = progress["02"]?.score ?? 0;

      progress["02"] = {
        completed: true,
        score: Math.max(score, previousScore),
      };

      localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error("Unable to save Lesson 02 progress:", error);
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
            <span className="text-cyan-400">Lesson 02</span>
          </div>

          {/* Hero */}
          <section className="mb-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] to-[#0b1728] p-6 sm:p-9">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                FOUNDATION COURSE 01
              </span>
              <span className="rounded-full border border-slate-600 bg-slate-800/60 px-3 py-1 text-xs text-slate-300">
                MODULE 01 · LESSON 02
              </span>
            </div>

            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
              Computer Architecture
            </p>

            <h1 className="mb-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl">
              CPU and Processing
            </h1>

            <p className="max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              Explore the brain of the computer. Understand how the Central
              Processing Unit works, discover its internal components and
              follow the instruction cycle that allows programmes to execute.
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
                "Explain the purpose of the Central Processing Unit.",
                "Identify the main internal components of a CPU.",
                "Explain the roles of the Control Unit and ALU.",
                "Describe registers and processor cache.",
                "Explain the fetch, decode and execute cycle.",
                "Understand CPU cores, clock speed and performance.",
                "Recognise why CPU activity matters in cybersecurity.",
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
                What Is a CPU?
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-700 bg-[#111f32] p-6 text-sm leading-7 text-slate-300">
              <p>
                The <strong className="text-white">Central Processing Unit
                (CPU)</strong> is the main processor of a computer. It executes
                instructions, performs calculations and coordinates many of
                the operations required by running programmes.
              </p>

              <p>
                A useful way to understand the CPU is to think of it as the
                computer's processing centre. When you open an application,
                perform a calculation or interact with a programme, the CPU
                executes the instructions that make those operations possible.
              </p>

              <p>
                The CPU works closely with RAM, storage and other hardware.
                It does not normally keep all programme information permanently.
                Instead, it processes instructions and data made available to it.
              </p>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-400/5 p-5">
                <p className="mb-2 font-semibold text-cyan-300">
                  Important distinction
                </p>
                <p className="text-slate-300">
                  The CPU processes information. RAM temporarily holds active
                  information. Storage retains information for future use.
                  These components work together, but they perform different
                  responsibilities.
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
                Inside the CPU
              </h2>
            </div>

            <p className="mb-5 text-sm leading-7 text-slate-400">
              The processor contains several internal components that work
              together to execute instructions.
            </p>

            <div className="mb-6 rounded-2xl border border-slate-700 bg-[#111f32] p-5 sm:p-7">
              <h3 className="mb-6 text-center text-sm font-semibold text-slate-200">
                Simplified CPU Internal Structure
              </h3>

              <div className="mx-auto max-w-xl rounded-2xl border border-cyan-400/40 bg-cyan-400/5 p-4 sm:p-6">
                <div className="mb-5 text-center">
                  <span className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300">
                    CENTRAL PROCESSING UNIT
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-blue-400/30 bg-blue-400/10 p-4 text-center">
                    <p className="text-sm font-bold text-blue-300">
                      CONTROL UNIT
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      Directs operations
                    </p>
                  </div>

                  <div className="rounded-xl border border-purple-400/30 bg-purple-400/10 p-4 text-center">
                    <p className="text-sm font-bold text-purple-300">
                      ALU
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      Calculates and compares
                    </p>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-center">
                    <p className="text-sm font-bold text-amber-300">
                      REGISTERS
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      Immediate data
                    </p>
                  </div>

                  <div className="rounded-xl border border-green-400/30 bg-green-400/10 p-4 text-center">
                    <p className="text-sm font-bold text-green-300">
                      CACHE
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      Frequently needed data
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-center text-xs leading-5 text-slate-500">
                Simplified educational representation. Modern CPU designs
                contain additional structures and complex internal circuitry.
              </p>
            </div>

            <div className="space-y-4">
              {cpuComponents.map((component) => (
                <article
                  key={component.number}
                  className="rounded-2xl border border-slate-700 bg-[#111f32] p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-sm font-bold text-cyan-400">
                      {component.number}
                    </span>

                    <div className="min-w-0">
                      <h3 className="mb-2 text-base font-semibold text-white">
                        {component.title}
                      </h3>

                      <p className="text-sm leading-7 text-slate-400">
                        {component.description}
                      </p>

                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        <div className="rounded-lg bg-[#0b1728] p-3">
                          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                            Main responsibility
                          </p>
                          <p className="text-xs text-slate-300">
                            {component.responsibility}
                          </p>
                        </div>

                        <div className="rounded-lg bg-[#0b1728] p-3">
                          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                            Example
                          </p>
                          <p className="text-xs text-slate-300">
                            {component.example}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Section 3 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                03
              </span>
              <h2 className="text-xl font-semibold text-white">
                The Instruction Cycle
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="mb-5 text-sm leading-7 text-slate-300">
                A processor executes programme instructions through a sequence
                of operations commonly introduced as the{" "}
                <strong className="text-white">fetch-decode-execute cycle</strong>.
                The result may then be stored for subsequent use.
              </p>

              <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {instructionStages.map((stage) => (
                  <div
                    key={stage.number}
                    className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-center"
                  >
                    <span className="text-xs font-bold text-cyan-400">
                      STEP {stage.number}
                    </span>
                    <p className="mt-2 text-sm font-bold text-white">
                      {stage.title}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {instructionStages.map((stage, index) => (
                  <div key={stage.number} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-xs font-bold text-cyan-300">
                        {stage.number}
                      </span>

                      {index !== instructionStages.length - 1 && (
                        <div className="my-1 h-full min-h-5 w-px bg-slate-700" />
                      )}
                    </div>

                    <div className="pb-5">
                      <h3 className="mb-1 text-sm font-semibold text-white">
                        {stage.title}
                      </h3>
                      <p className="text-sm leading-6 text-slate-300">
                        {stage.description}
                      </p>
                      <p className="mt-2 text-xs leading-5 text-slate-500">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-xl border border-cyan-500/20 bg-cyan-400/5 p-4">
                <p className="text-sm font-semibold text-cyan-300">
                  Remember the sequence
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Fetch → Decode → Execute → Store the result.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                04
              </span>
              <h2 className="text-xl font-semibold text-white">
                CPU Cores and Clock Speed
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <div>
                <h3 className="mb-2 font-semibold text-white">
                  What is a CPU core?
                </h3>
                <p className="text-sm leading-7 text-slate-400">
                  A CPU core is an individual processing unit within a
                  processor. A processor may have multiple cores, allowing it
                  to execute multiple streams of instructions at the same time.
                </p>
              </div>

              <div className="rounded-xl border border-slate-700 bg-[#0b1728] p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Example: A multi-core processor
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {["CORE 01", "CORE 02", "CORE 03", "CORE 04"].map(
                    (core) => (
                      <div
                        key={core}
                        className="rounded-lg border border-blue-400/30 bg-blue-400/10 p-4 text-center"
                      >
                        <span className="text-xs font-bold text-blue-300">
                          {core}
                        </span>
                        <p className="mt-2 text-[10px] text-slate-400">
                          Processing unit
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-white">
                  What is clock speed?
                </h3>
                <p className="text-sm leading-7 text-slate-400">
                  CPU clock speed describes the rate of clock cycles and is
                  commonly measured in gigahertz (GHz). One gigahertz represents
                  one billion cycles per second.
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Clock speed is one factor affecting processor performance.
                  Actual performance also depends on processor design, the
                  number of cores, workload, cache, power limits and other
                  factors.
                </p>
              </div>

              <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
                <p className="text-sm font-semibold text-amber-300">
                  Important distinction
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  A processor with a higher GHz value is not automatically
                  faster in every situation. Processor architecture and the
                  type of workload also matter.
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
                CPU Activity and Cybersecurity
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="mb-5 text-sm leading-7 text-slate-300">
                Cybersecurity professionals often examine processor activity
                when investigating unusual system behaviour.
              </p>

              <div className="space-y-3">
                {[
                  {
                    title: "Unexpected CPU consumption",
                    detail:
                      "An unfamiliar programme consuming unusually high CPU resources may deserve investigation.",
                  },
                  {
                    title: "Suspicious processes",
                    detail:
                      "Malicious software can execute as a process and use system resources while performing unauthorised activities.",
                  },
                  {
                    title: "Resource exhaustion",
                    detail:
                      "An application that consumes excessive processing resources can reduce system availability and affect other users.",
                  },
                  {
                    title: "Process investigation",
                    detail:
                      "Analysts examine running processes, their behaviour and associated activity to determine whether they are legitimate.",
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
                  SOC Analyst connection
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Imagine receiving an alert that a workstation's CPU usage
                  suddenly increased. An analyst may investigate the running
                  processes, identify the application responsible and determine
                  whether the activity is expected or suspicious.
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
                Answer these questions to reinforce what you have learned.
              </p>
            </div>

            <div className="space-y-4">
              <KnowledgeQuestion
                number={1}
                question="Which CPU component performs mathematical calculations?"
                options={[
                  "Control Unit",
                  "Arithmetic Logic Unit",
                  "RAM",
                  "Storage",
                ]}
                answer={1}
                explanation="The ALU performs arithmetic calculations and logical comparisons."
              />

              <KnowledgeQuestion
                number={2}
                question="What is the purpose of CPU registers?"
                options={[
                  "To permanently store photographs",
                  "To hold information needed immediately by the processor",
                  "To display output",
                  "To connect to Wi-Fi",
                ]}
                answer={1}
                explanation="Registers provide very fast temporary storage inside the CPU."
              />

              <KnowledgeQuestion
                number={3}
                question="Which stage comes immediately after Fetch in the basic instruction cycle?"
                options={["Store", "Execute", "Decode", "Shutdown"]}
                answer={2}
                explanation="After fetching an instruction, the CPU decodes it to determine the operation required."
              />

              <KnowledgeQuestion
                number={4}
                question="What does a CPU core represent?"
                options={[
                  "An individual processing unit",
                  "A storage device",
                  "A cooling fan",
                  "An operating system",
                ]}
                answer={0}
                explanation="A core is an individual processing unit within a CPU."
              />

              <KnowledgeQuestion
                number={5}
                question="Why might a SOC analyst investigate unusually high CPU usage?"
                options={[
                  "It always means the computer is broken",
                  "It may indicate a suspicious or resource-intensive process",
                  "It proves that the computer has no RAM",
                  "It means the computer is disconnected from the internet",
                ]}
                answer={1}
                explanation="Unexpected CPU consumption can be caused by legitimate workloads or suspicious processes, so analysts investigate the underlying activity."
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
                CPU architecture and processing. Your answers will be marked
                when you submit.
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
    ? "Excellent work! You passed this lesson and demonstrated a strong understanding of CPU processing."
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
              The CPU is the primary processing component of a computer. It
              executes instructions through coordinated internal operations
              and works with memory and other hardware to run applications.
            </p>

            <div className="space-y-2 text-sm text-slate-400">
              <p>✓ The CPU executes instructions and processes data.</p>
              <p>✓ The Control Unit coordinates processor operations.</p>
              <p>✓ The ALU performs calculations and logical comparisons.</p>
              <p>✓ Registers hold information needed immediately.</p>
              <p>✓ Cache keeps frequently needed information close to the CPU.</p>
              <p>✓ Instructions follow a fetch, decode and execute cycle.</p>
              <p>✓ CPU cores and clock speed contribute to performance.</p>
            </div>

            <p className="mt-5 border-t border-slate-700 pt-5 text-sm leading-6 text-cyan-300">
              Professional takeaway: Every programme that runs on a computer
              depends on processing activity. Understanding that activity
              helps cybersecurity professionals investigate system behaviour.
            </p>
          </section>

          {/* Navigation */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-700 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/01"
              className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:bg-slate-700"
            >
              ← Previous Lesson
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/03"
              className="inline-flex items-center justify-center rounded-xl bg-green-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-400"
            >
              Next Lesson: RAM and Memory →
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

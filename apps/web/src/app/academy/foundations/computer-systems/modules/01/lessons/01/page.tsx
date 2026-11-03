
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
    question: "What does computer architecture describe?",
    options: [
      "The physical appearance of a computer",
      "How the main components of a computer are organised and work together",
      "How to connect a computer to the internet",
      "The software installed on a computer",
    ],
    answer: 1,
    explanation:
      "Computer architecture describes the organisation of a computer's main components and how they interact to process information.",
  },
  {
    question: "Which component is primarily responsible for executing instructions?",
    options: ["RAM", "Hard drive", "CPU", "Monitor"],
    answer: 2,
    explanation:
      "The Central Processing Unit (CPU) executes instructions and performs calculations required by programs.",
  },
  {
    question: "What is the primary purpose of RAM?",
    options: [
      "To permanently store files",
      "To temporarily hold data and instructions currently in use",
      "To display images on the screen",
      "To connect the computer to a network",
    ],
    answer: 1,
    explanation:
      "RAM provides temporary working space for programs and data currently being used. Its contents are normally lost when power is removed.",
  },
  {
    question: "Which component stores information even when the computer is switched off?",
    options: ["CPU", "RAM", "SSD or HDD", "Cache memory"],
    answer: 2,
    explanation:
      "An SSD or HDD provides non-volatile storage. Files and installed programs remain stored when the computer is powered off.",
  },
  {
    question: "Why should a cybersecurity professional understand computer architecture?",
    options: [
      "Only to repair broken monitors",
      "To understand how systems operate and where security problems may occur",
      "To avoid learning about networks",
      "To replace all operating systems",
    ],
    answer: 1,
    explanation:
      "Understanding computer architecture helps security professionals interpret system behaviour, identify weaknesses and investigate security events.",
  },
];

const components = [
  {
    number: "01",
    title: "Central Processing Unit (CPU)",
    description:
      "The CPU executes instructions, performs calculations and coordinates many operations within the computer.",
    role: "Processes instructions",
    example: "Running a programme or performing a calculation.",
  },
  {
    number: "02",
    title: "Random Access Memory (RAM)",
    description:
      "RAM temporarily holds information that the CPU and running applications need to access quickly.",
    role: "Provides working memory",
    example: "Keeping an application and its active data available while it runs.",
  },
  {
    number: "03",
    title: "Storage",
    description:
      "Storage devices retain the operating system, applications and user files for future use.",
    role: "Keeps information",
    example: "Saving documents, photographs and installed software.",
  },
  {
    number: "04",
    title: "Motherboard",
    description:
      "The motherboard is the main circuit board that connects the CPU, memory, storage and other hardware.",
    role: "Connects components",
    example: "Allowing different hardware components to communicate.",
  },
  {
    number: "05",
    title: "Input and Output Devices",
    description:
      "Input devices send information into a computer, while output devices present information to the user.",
    role: "Enables interaction",
    example: "A keyboard sends input; a monitor displays output.",
  },
];

export default function ComputerArchitectureLesson() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const selectAnswer = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;

    setAnswers((current) => {
      const updated = [...current];
      updated[questionIndex] = optionIndex;
      return updated;
    });
  };

  const resetQuiz = () => {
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

      const previousScore = progress["01"]?.score ?? 0;

      progress["01"] = {
        completed: true,
        score: Math.max(score, previousScore),
      };

      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Unable to save lesson progress:", error);
    }
  }
};

  const allAnswered = answers.length === questions.length &&
    answers.every((answer) => answer !== undefined);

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
            <span className="text-cyan-400">Lesson 01</span>
          </div>

          {/* Lesson Hero */}
          <section className="mb-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] to-[#0b1728] p-6 sm:p-9">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                FOUNDATION COURSE 01
              </span>
              <span className="rounded-full border border-slate-600 bg-slate-800/60 px-3 py-1 text-xs text-slate-300">
                MODULE 01 · LESSON 01
              </span>
            </div>

            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
              Computer Architecture
            </p>

            <h1 className="mb-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl">
              Introduction to Computer Architecture
            </h1>

            <p className="max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              Discover what makes a computer work. Learn about the major
              hardware components, understand their responsibilities and see
              how they cooperate to execute everyday computing tasks.
            </p>

            <div className="mt-7 flex flex-wrap gap-5 text-xs text-slate-400 sm:text-sm">
              <span>◷ Approximately 25–35 minutes</span>
              <span>◈ Beginner level</span>
              <span>▣ Knowledge assessment included</span>
            </div>
          </section>

          {/* Learning Objectives */}
          <section className="mb-8 rounded-2xl border border-slate-700 bg-[#111f32] p-6 sm:p-7">
            <h2 className="mb-5 text-xl font-semibold text-white">
              Learning Objectives
            </h2>
            <p className="mb-5 text-sm leading-6 text-slate-400">
              By the end of this lesson, you should be able to:
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Explain what computer architecture means.",
                "Identify the major components of a computer.",
                "Describe the basic responsibilities of each component.",
                "Explain how hardware components work together.",
                "Distinguish between processing, memory and storage.",
                "Understand why architecture matters in cybersecurity.",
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
                What Is Computer Architecture?
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-700 bg-[#111f32] p-6 text-sm leading-7 text-slate-300">
              <p>
                A computer is an electronic device that receives information,
                processes it according to instructions, stores data and
                produces results.
              </p>

              <p>
                <strong className="text-white">Computer architecture</strong>{" "}
                describes how the major components of a computer are organised,
                how they communicate and how they work together to perform
                computing tasks.
              </p>

              <p>
                Think about opening a web browser. The computer retrieves the
                browser programme from storage, loads the necessary information
                into memory, and uses the processor to execute instructions.
                The result is then displayed on your screen.
              </p>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-400/5 p-5">
                <p className="mb-2 font-semibold text-cyan-300">
                  Why does this matter?
                </p>
                <p className="text-slate-300">
                  A cybersecurity professional must understand how a computer
                  works before investigating what happens when something goes
                  wrong. Suspicious processes, unusual memory usage and
                  unexpected system activity all relate to how computer
                  components operate.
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
                The Major Components of a Computer
              </h2>
            </div>

            <p className="mb-5 text-sm leading-7 text-slate-400">
              A computer contains several interconnected components. Each has
              a specific responsibility, but none operates in complete
              isolation.
            </p>

            {/* Architecture Diagram */}
            <div className="mb-6 rounded-2xl border border-slate-700 bg-[#111f32] p-5 sm:p-7">
              <h3 className="mb-6 text-center text-sm font-semibold text-slate-200">
                A Simplified Computer Architecture
              </h3>

              <div className="mx-auto max-w-xl space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-purple-400/30 bg-purple-400/10 p-4 text-center">
                    <p className="text-sm font-bold text-purple-300">
                      INPUT
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Keyboard · Mouse
                    </p>
                  </div>
                  <div className="rounded-xl border border-green-400/30 bg-green-400/10 p-4 text-center">
                    <p className="text-sm font-bold text-green-300">
                      OUTPUT
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Monitor · Speakers
                    </p>
                  </div>
                </div>

                <div className="text-center text-cyan-400">↕</div>

                <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-5 text-center">
                  <p className="text-base font-bold text-cyan-300">
                    MOTHERBOARD
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Connects and enables communication between components
                  </p>
                </div>

                <div className="text-center text-cyan-400">↕</div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="rounded-xl border border-blue-400/30 bg-blue-400/10 p-3 text-center">
                    <p className="text-sm font-bold text-blue-300">CPU</p>
                    <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                      Processing
                    </p>
                  </div>
                  <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-center">
                    <p className="text-sm font-bold text-amber-300">RAM</p>
                    <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                      Temporary memory
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-center">
                    <p className="text-sm font-bold text-emerald-300">
                      STORAGE
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                      Long-term data
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-center text-xs leading-5 text-slate-500">
                Simplified educational illustration. Actual computer designs
                may differ.
              </p>
            </div>

            <div className="space-y-4">
              {components.map((component) => (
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
                            {component.role}
                          </p>
                        </div>
                        <div className="rounded-lg bg-[#0b1728] p-3">
                          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                            Everyday example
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
                How the Components Work Together
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="mb-6 text-sm leading-7 text-slate-300">
                Consider what happens when you open a photograph saved on your
                computer:
              </p>

              <div className="space-y-3">
                {[
                  {
                    step: "01",
                    title: "You provide an instruction",
                    detail:
                      "You click the photograph using your mouse.",
                  },
                  {
                    step: "02",
                    title: "The system locates the file",
                    detail:
                      "The computer accesses the photograph from its storage device.",
                  },
                  {
                    step: "03",
                    title: "Information is loaded into memory",
                    detail:
                      "The photograph's data is made available in RAM for active use.",
                  },
                  {
                    step: "04",
                    title: "The processor executes instructions",
                    detail:
                      "The CPU processes the instructions needed to open and display the photograph.",
                  },
                  {
                    step: "05",
                    title: "The result is displayed",
                    detail:
                      "The monitor presents the photograph to you.",
                  },
                ].map((item, index) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-xs font-bold text-cyan-300">
                        {item.step}
                      </span>
                      {index !== 4 && (
                        <div className="my-1 h-full min-h-5 w-px bg-slate-700" />
                      )}
                    </div>
                    <div className="pb-5">
                      <h3 className="mb-1 text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-6 text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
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
                Computer Architecture and Cybersecurity
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6 text-sm leading-7 text-slate-300">
              <p className="mb-4">
                Computer architecture is not only important to computer
                engineers. It is also relevant to cybersecurity professionals
                who investigate systems, identify suspicious activity and
                protect digital environments.
              </p>

              <div className="space-y-3">
                {[
                  {
                    title: "Unexpected processes",
                    detail:
                      "Understanding how the CPU executes instructions helps analysts investigate unfamiliar or suspicious processes.",
                  },
                  {
                    title: "Unusual memory activity",
                    detail:
                      "Understanding RAM helps security professionals recognise why suspicious applications may consume unusual amounts of memory.",
                  },
                  {
                    title: "Unauthorised file changes",
                    detail:
                      "Understanding storage helps investigators examine unexpected files, modifications and missing information.",
                  },
                  {
                    title: "Hardware and system weaknesses",
                    detail:
                      "Understanding system components provides a foundation for learning about vulnerabilities and security controls.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-700/70 bg-[#0b1728] p-4"
                  >
                    <h3 className="mb-1 font-semibold text-cyan-300">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-400/5 p-4">
                <p className="font-semibold text-white">
                  Professional takeaway
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Before you can investigate what an attacker has done to a
                  computer, you need to understand how that computer normally
                  works.
                </p>
              </div>
            </div>
          </section>

          {/* Knowledge Check */}
          <section className="mb-8 rounded-2xl border border-slate-700 bg-[#111f32] p-6 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Check Your Understanding
                </p>
                <h2 className="text-xl font-semibold text-white">
                  Quick Knowledge Check
                </h2>
              </div>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                5 Questions
              </span>
            </div>

            <p className="mb-5 text-sm leading-6 text-slate-400">
              Test what you have learned before proceeding to the formal lesson
              assessment.
            </p>

            <div className="space-y-4">
              {[
                {
                  q: "Which component acts as the main processing unit of a computer?",
                  options: ["RAM", "CPU", "SSD", "Keyboard"],
                  answer: 1,
                  explanation:
                    "The CPU executes instructions and performs calculations.",
                },
                {
                  q: "Which component temporarily holds active programme data?",
                  options: ["RAM", "Monitor", "Motherboard", "Power supply"],
                  answer: 0,
                  explanation:
                    "RAM provides temporary working memory for active programmes and data.",
                },
                {
                  q: "Which component connects the major hardware components?",
                  options: ["Mouse", "CPU", "Motherboard", "Monitor"],
                  answer: 2,
                  explanation:
                    "The motherboard connects the CPU, memory, storage and other hardware.",
                },
                {
                  q: "Which device is an example of an output device?",
                  options: ["Keyboard", "Mouse", "Scanner", "Monitor"],
                  answer: 3,
                  explanation:
                    "A monitor displays information from the computer to the user.",
                },
                {
                  q: "What is computer architecture concerned with?",
                  options: [
                    "Only computer design and appearance",
                    "The organisation and interaction of computer components",
                    "Only internet connectivity",
                    "Only software installation",
                  ],
                  answer: 1,
                  explanation:
                    "Computer architecture explains how the components are organised and work together.",
                },
              ].map((item, index) => (
                <KnowledgeQuestion
                  key={index}
                  number={index + 1}
                  question={item.q}
                  options={item.options}
                  answer={item.answer}
                  explanation={item.explanation}
                />
              ))}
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
                Answer all five questions to assess your understanding of
                computer architecture. You can review your results and retake
                the assessment.
              </p>
            </div>

            <div className="mb-6 flex items-center justify-between text-xs text-slate-400">
              <span>Questions answered</span>
              <span className="font-semibold text-cyan-300">
                {answers.filter((answer) => answer !== undefined).length} / 5
              </span>
            </div>

            <div className="mb-7 h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all"
                style={{
                  width: `${(answers.filter((answer) => answer !== undefined).length / 5) * 100}%`,
                }}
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
    ? "Excellent work! You passed this lesson and demonstrated a strong understanding of computer architecture."
    : "Well done! You passed this lesson. Review the explanations to strengthen your understanding."
  : "You have not yet reached the passing score of 4/5. Review the lesson material and try again."}
                </p>
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="mt-5 rounded-lg border border-cyan-400/40 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
                >
                  Retake Assessment
                </button>
              </div>
            )}
          </section>

          {/* Lesson Summary */}
          <section className="mb-8 rounded-2xl border border-slate-700 bg-[#111f32] p-6">
            <h2 className="mb-4 text-xl font-semibold text-white">
              Lesson Summary
            </h2>
            <p className="mb-4 text-sm leading-7 text-slate-300">
              Computer architecture provides the foundation for understanding
              how computing systems operate. You have explored the major
              components and how they cooperate to process and display
              information.
            </p>
            <div className="space-y-2 text-sm text-slate-400">
              <p>✓ The CPU executes instructions.</p>
              <p>✓ RAM temporarily holds active information.</p>
              <p>✓ Storage retains information for future use.</p>
              <p>✓ The motherboard connects hardware components.</p>
              <p>✓ Input and output devices enable interaction.</p>
            </div>
            <p className="mt-5 border-t border-slate-700 pt-5 text-sm leading-6 text-cyan-300">
              Remember: Understanding how a computer works is the first step
              towards understanding how to secure it.
            </p>
          </section>

          {/* Navigation */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-700 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/academy/foundations/computer-systems/modules/01"
              className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:bg-slate-700"
            >
              ← Back to Module
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/02"
              className="inline-flex items-center justify-center rounded-xl bg-green-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-400"
            >
              Next Lesson: CPU and Processing →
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

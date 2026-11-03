
"use client";

import Link from "next/link";
import { useState } from "react";
import AppShell from "@/components/layout/AppShell";

const PROGRESS_KEY = "vcr-foundation-course01-module02-progress";

type LessonProgress = {
  completed: boolean;
  score: number;
};

type ModuleProgress = Record<string, LessonProgress>;

const sections = [
  {
    number: "01",
    title: "Understanding Windows Filesystems",
    paragraphs: [
      "A filesystem is the method an operating system uses to organise, store, retrieve and manage data on a storage device.",
      "Windows supports several filesystem formats. NTFS (New Technology File System) is the standard filesystem used by most modern Windows installations.",
      "A filesystem helps the operating system manage files, folders, storage space, metadata and access permissions."
    ],
    points: [
      "A filesystem organises stored information",
      "NTFS is commonly used by modern Windows systems",
      "Filesystems manage files and directories",
      "Filesystems maintain information about stored data",
      "Filesystems support data access and organisation"
    ]
  },
  {
    number: "02",
    title: "Understanding NTFS",
    paragraphs: [
      "NTFS is designed to provide reliable file storage and advanced security features.",
      "It supports file permissions, encryption through features such as Encrypting File System (EFS), file compression, disk quotas and journaling.",
      "NTFS permissions help administrators control which users and groups can access files and folders."
    ],
    points: [
      "NTFS means New Technology File System",
      "Supports file and folder permissions",
      "Supports file encryption through EFS",
      "Supports file compression and disk quotas",
      "Provides journaling capabilities"
    ]
  },
  {
    number: "03",
    title: "Files, Folders and Windows Directories",
    paragraphs: [
      "Windows uses a hierarchical directory structure. Folders can contain files and other folders, creating an organised structure.",
      "Important directories include C:\\Windows, which contains core operating system files; C:\\Program Files, which commonly stores installed applications; and C:\\Users, which contains user profiles.",
      "The AppData directory inside a user profile stores application-specific data and settings. Investigators may examine these locations when investigating suspicious activity."
    ],
    points: [
      "C:\\Windows stores core operating system files",
      "C:\\Program Files commonly stores installed applications",
      "C:\\Users contains user profiles",
      "AppData stores application-specific information",
      "Directory locations can provide investigative context"
    ]
  },
  {
    number: "04",
    title: "Understanding File and Folder Permissions",
    paragraphs: [
      "Windows permissions determine what users and groups can do with files and folders.",
      "Common NTFS permissions include Full Control, Modify, Read & Execute, List Folder Contents, Read and Write.",
      "Permissions can be assigned to individual users or security groups. Access Control Lists (ACLs) contain the access rules associated with an object.",
      "Permissions should follow the principle of least privilege: users should receive only the access necessary to perform their duties."
    ],
    points: [
      "Full Control",
      "Modify",
      "Read and Read & Execute",
      "Write",
      "Access Control Lists (ACLs)",
      "Principle of least privilege"
    ]
  },
  {
    number: "05",
    title: "Inheritance and Effective Permissions",
    paragraphs: [
      "NTFS permissions can be inherited from a parent folder. This allows administrators to apply consistent access rules across directory structures.",
      "Administrators can also disable inheritance or configure specific permissions for individual files and folders.",
      "Effective permissions describe the access a user actually receives after applicable permissions and group memberships are considered.",
      "Security analysts should investigate unexpected permission changes, especially when ordinary users gain excessive access to sensitive directories."
    ],
    points: [
      "Permissions can be inherited from parent folders",
      "Explicit permissions can be configured",
      "Inheritance can be disabled",
      "Effective permissions reflect applicable access rules",
      "Unexpected permission changes may require investigation"
    ]
  },
  {
    number: "06",
    title: "Filesystems in Cybersecurity Investigations",
    paragraphs: [
      "Filesystems provide valuable evidence during security investigations. Analysts may examine file locations, timestamps, ownership, permissions and changes to files.",
      "Unexpected executable files in temporary directories, suspicious files in user profiles, and unusual permission changes may require investigation.",
      "Analysts may also examine file hashes, digital signatures, creation and modification timestamps, and surrounding system activity.",
      "A suspicious file location alone does not prove malicious activity. Findings should be correlated with other evidence before reaching a conclusion."
    ],
    points: [
      "Identify unfamiliar files and directories",
      "Examine file locations and metadata",
      "Review file ownership and permissions",
      "Check hashes and digital signatures",
      "Correlate filesystem evidence with other findings"
    ]
  }
];

const questions = [
  {
    question: "What is the primary purpose of a filesystem?",
    options: [
      "To manage network connections",
      "To organise, store and retrieve data",
      "To scan for malware automatically",
      "To control internet access"
    ],
    answer: 1,
    explanation:
      "A filesystem organises how data is stored, named, accessed and retrieved on a storage device."
  },
  {
    question: "Which filesystem is commonly used by modern Windows installations?",
    options: [
      "EXT4",
      "FAT12",
      "NTFS",
      "APFS"
    ],
    answer: 2,
    explanation:
      "NTFS is the standard filesystem used by most modern Windows installations and supports advanced security features."
  },
  {
    question: "What does an Access Control List (ACL) contain?",
    options: [
      "A list of installed applications",
      "Rules defining who can access an object and what they can do",
      "A record of internet browsing history",
      "A list of running Windows services"
    ],
    answer: 1,
    explanation:
      "An ACL contains access rules that specify which users or groups can perform particular actions on an object."
  },
  {
    question: "What is permission inheritance?",
    options: [
      "Automatically copying files to another drive",
      "A process that removes user accounts",
      "Permissions being passed down from a parent folder to its contents",
      "A method of encrypting an entire hard drive"
    ],
    answer: 2,
    explanation:
      "Permission inheritance allows files and subfolders to receive applicable permissions from their parent directory."
  },
  {
    question: "An ordinary user unexpectedly has Full Control over a sensitive system folder. What should a security analyst do?",
    options: [
      "Immediately delete the user's account",
      "Ignore it because Windows allows permissions to change",
      "Investigate the permission change and correlate it with other evidence",
      "Format the storage device"
    ],
    answer: 2,
    explanation:
      "Unexpected excessive permissions may indicate misconfiguration or malicious activity. Analysts should preserve evidence and investigate the change before taking action."
  }
];

export default function FilesystemsPermissionsLesson() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = answers.every((answer) => answer !== -1);
  const answeredCount = answers.filter((answer) => answer !== -1).length;

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const selectAnswer = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;

    setAnswers((previous) =>
      previous.map((answer, index) =>
        index === questionIndex ? optionIndex : answer
      )
    );
  };

  const resetAssessment = () => {
    setAnswers(Array(questions.length).fill(-1));
    setSubmitted(false);
  };

  const submitAssessment = () => {
    if (!allAnswered) return;

    setSubmitted(true);

    if (score >= 4) {
      try {
        const saved = localStorage.getItem(PROGRESS_KEY);
        const progress: ModuleProgress = saved ? JSON.parse(saved) : {};
        const previousScore = progress["06"]?.score ?? 0;

        progress["06"] = {
          completed: true,
          score: Math.max(score, previousScore)
        };

        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Unable to save Lesson 06 progress:", error);
      }
    }
  };

  return (
    <AppShell>
      <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl space-y-8">

          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm">
            <Link href="/" className="hover:text-cyan-400">Overview</Link>
            <span>/</span>
            <Link href="/academy" className="hover:text-cyan-400">Professional Academy</Link>
            <span>/</span>
            <Link href="/academy/foundations" className="hover:text-cyan-400">Foundation Academy</Link>
            <span>/</span>
            <Link href="/academy/foundations/computer-systems" className="hover:text-cyan-400">Computer Systems</Link>
            <span>/</span>
            <Link href="/academy/foundations/computer-systems/modules/02" className="hover:text-cyan-400">Module 02</Link>
            <span>/</span>
            <span className="text-cyan-400">Lesson 06</span>
          </nav>

          {/* Lesson Header */}
          <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#11243a] to-[#0b1526] p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-400">
                MODULE 02
              </span>
              <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                LESSON 06
              </span>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              Windows Operating Systems
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Filesystems and Permissions
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
              Understand how Windows organises files and directories,
              manages access permissions and protects stored information.
              Learn how filesystem activity can support cybersecurity
              investigations.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                ["06", "Learning sections"],
                ["05", "Assessment questions"],
                ["04/05", "Passing score"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="mt-1 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Learning Objectives */}
          <section className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Learning Objectives
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
              By the end of this lesson, you should be able to:
            </h2>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                "Explain the purpose of a Windows filesystem.",
                "Describe NTFS and its security features.",
                "Identify important Windows directories.",
                "Understand ACLs and NTFS permissions.",
                "Explain permission inheritance and effective permissions.",
                "Recognise filesystem evidence during investigations."
              ].map((objective) => (
                <li key={objective} className="flex gap-3 text-sm leading-7 text-slate-300">
                  <span className="mt-1 text-cyan-400">✓</span>
                  {objective}
                </li>
              ))}
            </ul>
          </section>

          {/* Lesson Content */}
          <section className="space-y-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-cyan-400">
                Lesson Content
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Understanding Windows filesystems and permissions
              </h2>
            </div>

            {sections.map((section) => (
              <article
                key={section.number}
                className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 font-bold text-cyan-400">
                    {section.number}
                  </div>

                  <h3 className="pt-1 text-xl font-bold text-white sm:text-2xl">
                    {section.title}
                  </h3>
                </div>

                <div className="mt-6 space-y-4">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index} className="text-sm leading-8 text-slate-300 sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-cyan-500/10 bg-[#0b1526] p-5">
                  <p className="mb-4 text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Key concepts
                  </p>

                  <ul className="grid gap-3 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-slate-300">
                        <span className="text-cyan-400">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </section>

          {/* Cybersecurity Perspective */}
          <section className="rounded-2xl border border-blue-500/20 bg-[#0c192c] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              Cybersecurity Perspective
            </p>

            <h2 className="mt-3 text-xl font-bold text-white">
              Think like a security analyst.
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              Imagine that an ordinary user unexpectedly gains Full Control
              over a sensitive directory. This change may create an
              opportunity for unauthorised access or modification of
              important information.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              An analyst should examine the affected directory, identify
              the users and groups with access, review the applicable
              permissions and investigate how the change occurred.
              Other evidence, such as file timestamps, ownership and
              system activity, should be considered before reaching
              a conclusion.
            </p>
          </section>

          {/* Knowledge Assessment */}
          <section className="space-y-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-400">
                Knowledge Assessment
              </p>

              <h2 className="mt-2 text-2xl font-bold text-white">
                Test your understanding
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Answer all five questions. You need at least four correct
                answers to pass this lesson.
              </p>
            </div>

            {questions.map((question, questionIndex) => (
              <div
                key={questionIndex}
                className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-7"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-sm font-bold text-cyan-400">
                    {String(questionIndex + 1).padStart(2, "0")}
                  </span>

                  <h3 className="pt-1 text-base font-semibold leading-7 text-white">
                    {question.question}
                  </h3>
                </div>

                <div className="mt-5 space-y-3">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[questionIndex] === optionIndex;
                    const correct = question.answer === optionIndex;

                    let optionStyle =
                      "border-slate-700 bg-[#0b1526] text-slate-300 hover:border-cyan-500/50";

                    if (selected && !submitted) {
                      optionStyle =
                        "border-cyan-500 bg-cyan-500/10 text-cyan-300";
                    }

                    if (submitted && correct) {
                      optionStyle =
                        "border-emerald-500/40 bg-emerald-500/10 text-emerald-300";
                    } else if (submitted && selected && !correct) {
                      optionStyle =
                        "border-red-500/40 bg-red-500/10 text-red-300";
                    }

                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        disabled={submitted}
                        onClick={() => selectAnswer(questionIndex, optionIndex)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm leading-6 transition ${optionStyle} disabled:cursor-default`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/30 text-xs font-bold">
                          {String.fromCharCode(65 + optionIndex)}
                        </span>

                        <span>{option}</span>

                        {submitted && correct && (
                          <span className="ml-auto font-bold text-emerald-400">✓</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <p className={`text-sm font-bold ${
                      answers[questionIndex] === question.answer
                        ? "text-emerald-400"
                        : "text-amber-400"
                    }`}>
                      {answers[questionIndex] === question.answer
                        ? "Correct answer"
                        : `Correct answer: ${String.fromCharCode(65 + question.answer)}`}
                    </p>

                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {question.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}

            {!submitted ? (
              <div className="flex flex-col gap-4 rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-white">
                    Assessment progress
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {answeredCount} of 5 questions answered
                  </p>
                </div>

                <button
                  type="button"
                  onClick={submitAssessment}
                  disabled={!allAnswered}
                  className="rounded-xl bg-emerald-500 px-7 py-3 font-bold text-[#06151a] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Submit Assessment →
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-700/70 bg-[#111f32] p-6 sm:p-8">
                <p className="text-sm font-bold uppercase tracking-wider text-cyan-400">
                  Assessment Results
                </p>

                <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-3xl font-bold text-white">
                      {score}/5
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">
                      Assessment score
                    </p>
                  </div>

                  <div className={`rounded-xl border px-5 py-3 text-sm font-bold ${
                    score >= 4
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      : "border-amber-500/30 bg-amber-500/10 text-amber-400"
                  }`}>
                    {score >= 4 ? "✓ Lesson Passed" : "Keep Practising"}
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {score === 5
                    ? "Excellent work! You demonstrated a strong understanding of Windows filesystems and permissions."
                    : score >= 4
                      ? "Well done! You passed this assessment. Review the explanations to strengthen your knowledge."
                      : "You have not reached the passing score yet. Review the lesson content and explanations, then try again. You need at least 4 out of 5."}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={resetAssessment}
                    className="rounded-xl border border-slate-600 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    Retry Assessment
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Lesson Navigation */}
          <section className="flex flex-col justify-between gap-4 border-y border-slate-800 py-7 sm:flex-row sm:items-center">
            <Link
              href="/academy/foundations/computer-systems/modules/02/lessons/05"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#111f32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ← Previous: Windows Processes
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/02/lessons/07"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              Next: Windows Event Viewer →
            </Link>
          </section>

          <footer className="pb-4 text-center text-sm text-slate-500">
            VERIFY CYBER RANGE · Learn. Investigate. Simulate. Master.
          </footer>
        </div>
      </main>
    </AppShell>
  );
}

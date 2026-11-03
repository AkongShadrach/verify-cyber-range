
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
    question: "What is the primary purpose of a storage device?",
    options: [
      "To execute programme instructions",
      "To permanently retain data and programmes",
      "To perform calculations",
      "To temporarily hold CPU instructions only",
    ],
    answer: 1,
    explanation:
      "Storage devices retain information, including operating systems, applications and user files, even when the computer is switched off.",
  },
  {
    question: "Which storage technology uses spinning magnetic disks?",
    options: ["SSD", "RAM", "HDD", "CPU cache"],
    answer: 2,
    explanation:
      "A Hard Disk Drive (HDD) uses rotating magnetic platters and read/write heads to store and retrieve information.",
  },
  {
    question: "What is a major advantage of an SSD over a traditional HDD?",
    options: [
      "It contains more moving mechanical parts",
      "It generally provides faster access to data",
      "It requires a magnetic read/write head",
      "It loses all information when power is removed",
    ],
    answer: 1,
    explanation:
      "An SSD uses flash memory and has no moving mechanical parts, generally providing faster access to stored information.",
  },
  {
    question: "What is the purpose of a file system?",
    options: [
      "To organise and manage files on a storage device",
      "To increase the number of CPU cores",
      "To cool the processor",
      "To provide internet connectivity",
    ],
    answer: 0,
    explanation:
      "A file system defines how information is organised, named, stored and accessed on a storage device.",
  },
  {
    question: "Why is storage important in digital forensics?",
    options: [
      "It automatically identifies every attacker",
      "It may contain files, logs and other evidence relevant to an investigation",
      "It replaces the need for evidence preservation",
      "It prevents all security incidents",
    ],
    answer: 1,
    explanation:
      "Storage devices may contain valuable evidence such as documents, application data, logs and other artefacts. Investigators must preserve evidence carefully.",
  },
];

const storageTypes = [
  {
    number: "01",
    title: "Hard Disk Drive (HDD)",
    description:
      "An HDD stores information magnetically on rotating platters. Mechanical read/write heads access information as the disks rotate.",
    advantages: [
      "Often offers a lower cost per gigabyte.",
      "Available in relatively large capacities.",
      "Useful for bulk storage and backups.",
    ],
    limitations: [
      "Contains moving mechanical components.",
      "Generally slower than modern SSDs.",
      "Can be affected by physical shock and mechanical failure.",
    ],
    example: "Traditional desktop and laptop hard drives.",
    color: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  },
  {
    number: "02",
    title: "Solid State Drive (SSD)",
    description:
      "An SSD stores information using non-volatile flash memory. It has no spinning platters or mechanical read/write heads.",
    advantages: [
      "Generally faster data access.",
      "No moving mechanical components.",
      "Usually quieter and more resistant to mechanical shock.",
    ],
    limitations: [
      "Can cost more per gigabyte than an HDD.",
      "Flash memory has finite write endurance.",
      "Recovery of deleted data can be complicated by TRIM and garbage collection.",
    ],
    example: "Modern laptop and desktop storage.",
    color: "border-green-400/30 bg-green-400/10 text-green-300",
  },
];

const storageComparison = [
  {
    feature: "Technology",
    hdd: "Magnetic platters",
    ssd: "Flash memory",
  },
  {
    feature: "Moving parts",
    hdd: "Yes",
    ssd: "No",
  },
  {
    feature: "Typical access speed",
    hdd: "Generally slower",
    ssd: "Generally faster",
  },
  {
    feature: "Noise",
    hdd: "May produce mechanical noise",
    ssd: "Silent operation",
  },
  {
    feature: "Physical shock",
    hdd: "More mechanically sensitive",
    ssd: "Generally more resistant",
  },
  {
    feature: "Common uses",
    hdd: "Bulk storage and backups",
    ssd: "Operating systems and applications",
  },
];

export default function StorageDevicesLesson() {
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

      const previousScore = progress["04"]?.score ?? 0;

      progress["04"] = {
        completed: true,
        score: Math.max(score, previousScore),
      };

      localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error("Unable to save Lesson 04 progress:", error);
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
            <span className="text-cyan-400">Lesson 04</span>
          </div>

          {/* Hero */}
          <section className="mb-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#102b43] to-[#0b1728] p-6 sm:p-9">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                FOUNDATION COURSE 01
              </span>
              <span className="rounded-full border border-slate-600 bg-slate-800/60 px-3 py-1 text-xs text-slate-300">
                MODULE 01 · LESSON 04
              </span>
            </div>

            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
              Computer Architecture
            </p>

            <h1 className="mb-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl">
              Storage Devices
            </h1>

            <p className="max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              Explore how computers store information for long-term use.
              Understand HDDs, SSDs, storage interfaces, file systems,
              partitions and the security principles that protect stored data.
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
                "Explain the purpose of computer storage.",
                "Distinguish between HDDs and SSDs.",
                "Understand SATA and NVMe storage interfaces.",
                "Explain storage capacity and performance.",
                "Describe partitions and file systems.",
                "Understand formatting and data organisation.",
                "Explain encryption and secure storage.",
                "Recognise storage-related cybersecurity risks.",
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
                What Is Computer Storage?
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-700 bg-[#111f32] p-6 text-sm leading-7 text-slate-300">
              <p>
                Computer storage refers to the hardware and technologies used
                to retain digital information. It allows a computer to preserve
                its operating system, applications, documents, photographs,
                videos and other information.
              </p>

              <p>
                Unlike ordinary RAM, which temporarily holds active
                information, storage devices retain information when the
                computer is switched off.
              </p>

              <p>
                When you save a document, download a file or install an
                application, the information is written to a storage device.
                When you need it again, the computer reads it from that device.
              </p>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-400/5 p-5">
                <p className="mb-2 font-semibold text-cyan-300">
                  Remember the difference
                </p>
                <p className="text-slate-300">
                  RAM is the computer's temporary working space. Storage is
                  where information is retained for future use. Both are
                  essential, but they serve different purposes.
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
                Types of Storage Devices
              </h2>
            </div>

            <p className="mb-5 text-sm leading-7 text-slate-400">
              Two common types of internal computer storage are Hard Disk
              Drives and Solid State Drives.
            </p>

            <div className="mb-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-amber-400/20 bg-[#111f32] p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10">
                  <span className="text-2xl text-amber-300">◉</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  HDD
                </h3>
                <p className="text-sm leading-6 text-slate-400">
                  Uses magnetic spinning disks and mechanical read/write heads
                  to access stored information.
                </p>
                <p className="mt-4 text-xs font-semibold text-amber-300">
                  Magnetic storage
                </p>
              </div>

              <div className="rounded-2xl border border-green-400/20 bg-[#111f32] p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-400/10">
                  <span className="text-2xl text-green-300">▦</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  SSD
                </h3>
                <p className="text-sm leading-6 text-slate-400">
                  Uses non-volatile flash memory to store information without
                  moving mechanical components.
                </p>
                <p className="mt-4 text-xs font-semibold text-green-300">
                  Flash storage
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {storageTypes.map((storage) => (
                <article
                  key={storage.number}
                  className="rounded-2xl border border-slate-700 bg-[#111f32] p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-sm font-bold text-cyan-400">
                      {storage.number}
                    </span>

                    <div className="min-w-0">
                      <h3 className="mb-2 text-base font-semibold text-white">
                        {storage.title}
                      </h3>

                      <p className="text-sm leading-7 text-slate-400">
                        {storage.description}
                      </p>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl bg-[#0b1728] p-4">
                          <p className="mb-3 text-xs font-semibold text-green-300">
                            Advantages
                          </p>
                          <ul className="space-y-2">
                            {storage.advantages.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2 text-xs leading-5 text-slate-400"
                              >
                                <span className="text-green-400">✓</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl bg-[#0b1728] p-4">
                          <p className="mb-3 text-xs font-semibold text-amber-300">
                            Limitations
                          </p>
                          <ul className="space-y-2">
                            {storage.limitations.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2 text-xs leading-5 text-slate-400"
                              >
                                <span className="text-amber-400">•</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <p className="mt-4 text-xs text-slate-500">
                        Example: {storage.example}
                      </p>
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
                HDD vs SSD: Understanding the Differences
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#111f32]">
              <div className="border-b border-slate-700 p-5">
                <h3 className="font-semibold text-white">
                  Storage Technology Comparison
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  General characteristics of traditional HDDs and SSDs.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-xs">
                  <thead className="bg-[#0b1728] text-slate-400">
                    <tr>
                      <th className="p-4 font-semibold">Feature</th>
                      <th className="p-4 font-semibold">HDD</th>
                      <th className="p-4 font-semibold">SSD</th>
                    </tr>
                  </thead>
                  <tbody>
                    {storageComparison.map((item) => (
                      <tr
                        key={item.feature}
                        className="border-t border-slate-700/70"
                      >
                        <td className="p-4 font-semibold text-white">
                          {item.feature}
                        </td>
                        <td className="p-4 leading-5 text-slate-400">
                          {item.hdd}
                        </td>
                        <td className="p-4 leading-5 text-slate-400">
                          {item.ssd}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-slate-700 p-5">
                <p className="text-sm leading-6 text-slate-400">
                  Neither technology is universally better for every purpose.
                  The appropriate choice depends on capacity, performance,
                  cost, workload and reliability requirements.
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
                SATA and NVMe Storage Interfaces
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="text-sm leading-7 text-slate-300">
                Storage devices communicate with the computer through
                interfaces and protocols. Two important technologies you will
                encounter are SATA and NVMe.
              </p>

              <div className="rounded-xl border border-blue-400/20 bg-[#0b1728] p-5">
                <span className="mb-3 inline-flex rounded-full bg-blue-400/10 px-3 py-1 text-xs font-semibold text-blue-300">
                  SATA
                </span>

                <h3 className="mb-2 font-semibold text-white">
                  Serial ATA
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  SATA is an interface used to connect storage devices,
                  including traditional HDDs and SATA SSDs, to a computer.
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  SATA SSDs generally provide better performance than
                  traditional mechanical HDDs, although their interface limits
                  their maximum throughput.
                </p>
              </div>

              <div className="rounded-xl border border-purple-400/20 bg-[#0b1728] p-5">
                <span className="mb-3 inline-flex rounded-full bg-purple-400/10 px-3 py-1 text-xs font-semibold text-purple-300">
                  NVMe
                </span>

                <h3 className="mb-2 font-semibold text-white">
                  Non-Volatile Memory Express
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  NVMe is a storage protocol designed for non-volatile memory.
                  It commonly operates over the PCI Express (PCIe) interface
                  and is widely used by modern high-performance SSDs.
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  NVMe SSDs can offer substantially higher throughput and lower
                  latency than SATA SSDs, depending on the device and system.
                </p>
              </div>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-400/5 p-4">
                <p className="font-semibold text-cyan-300">
                  Important distinction
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  SATA and NVMe are not simply two physical shapes. SATA is an
                  interface, while NVMe is a storage protocol. M.2 is a
                  physical form factor that can support different storage
                  interfaces and protocols.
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
                Storage Capacity and Performance
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="mb-5 text-sm leading-7 text-slate-300">
                Storage capacity describes how much information a device can
                retain. It is commonly measured in gigabytes and terabytes.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { value: "128 GB", label: "Smaller capacity" },
                  { value: "256 GB", label: "Moderate capacity" },
                  { value: "512 GB", label: "Larger capacity" },
                  { value: "1 TB", label: "High capacity" },
                ].map((item) => (
                  <div
                    key={item.value}
                    className="rounded-xl border border-slate-700 bg-[#0b1728] p-4 text-center"
                  >
                    <p className="text-xl font-bold text-cyan-300">
                      {item.value}
                    </p>
                    <p className="mt-2 text-[10px] leading-5 text-slate-400">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                These are illustrative storage capacities. Actual usable
                capacity may differ because of formatting, system partitions
                and manufacturer measurement conventions.
              </p>

              <div className="mt-6 space-y-3">
                <h3 className="font-semibold text-white">
                  Factors affecting storage performance
                </h3>

                {[
                  {
                    title: "Read speed",
                    detail:
                      "How quickly information can be retrieved from the storage device.",
                  },
                  {
                    title: "Write speed",
                    detail:
                      "How quickly information can be saved to the storage device.",
                  },
                  {
                    title: "Latency",
                    detail:
                      "The delay between requesting a storage operation and receiving a response.",
                  },
                  {
                    title: "Connection interface",
                    detail:
                      "The interface and protocol can influence how quickly information moves between the storage device and the computer.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-700 bg-[#0b1728] p-4"
                  >
                    <h4 className="mb-1 text-sm font-semibold text-cyan-300">
                      {item.title}
                    </h4>
                    <p className="text-sm leading-6 text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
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
                Partitions and File Systems
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <div>
                <h3 className="mb-2 font-semibold text-white">
                  What is a partition?
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  A partition is a logically defined section of a storage
                  device. A single physical drive can contain multiple
                  partitions, each managed separately by the operating system.
                </p>
              </div>

              <div className="rounded-xl border border-slate-700 bg-[#0b1728] p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Example: One drive with multiple partitions
                </p>

                <div className="flex h-12 overflow-hidden rounded-lg border border-slate-600">
                  <div className="flex w-2/3 items-center justify-center bg-blue-500/30 text-xs font-bold text-blue-200">
                    Partition C:
                  </div>
                  <div className="flex w-1/3 items-center justify-center border-l border-slate-700 bg-green-500/30 text-xs font-bold text-green-200">
                    Partition D:
                  </div>
                </div>

                <p className="mt-3 text-xs leading-5 text-slate-500">
                  Illustrative layout. The actual sizes and number of
                  partitions depend on how the device is configured.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-white">
                  What is a file system?
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  A file system defines how files and directories are organised
                  and how information is stored, named, retrieved and managed
                  on a storage device.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    name: "NTFS",
                    system: "Commonly used by Windows",
                    detail:
                      "Supports features such as permissions, journaling and large files.",
                  },
                  {
                    name: "FAT32",
                    system: "Widely supported across devices",
                    detail:
                      "Offers broad compatibility but has a maximum individual file size of 4 GiB minus 1 byte.",
                  },
                  {
                    name: "exFAT",
                    system: "Commonly used on removable storage",
                    detail:
                      "Designed to support large files and broad compatibility with modern systems.",
                  },
                  {
                    name: "ext4",
                    system: "Commonly used by Linux",
                    detail:
                      "A widely used Linux file system with journaling support.",
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-slate-700 bg-[#0b1728] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-cyan-300">
                        {item.name}
                      </h4>
                      <span className="text-[10px] text-slate-500">
                        {item.system}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 7 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                07
              </span>
              <h2 className="text-xl font-semibold text-white">
                Formatting and Data Organisation
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="mb-4 text-sm leading-7 text-slate-300">
                Formatting is the process of preparing a storage volume with
                a file system so that an operating system can organise and
                manage files on it.
              </p>

              <p className="mb-5 text-sm leading-7 text-slate-400">
                For example, a new external drive may need to be formatted
                before it can be used in a particular way. The selected file
                system determines how information will be organised.
              </p>

              <div className="rounded-xl border border-red-400/20 bg-red-400/5 p-5">
                <p className="font-semibold text-red-300">
                  Important safety warning
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Formatting a drive can make existing information inaccessible
                  and may destroy data, especially when a full format or secure
                  erase operation is used. Always verify the target drive and
                  back up important information before formatting.
                </p>
              </div>
            </div>
          </section>

          {/* Section 8 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                08
              </span>
              <h2 className="text-xl font-semibold text-white">
                Storage Security and Data Protection
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="mb-5 text-sm leading-7 text-slate-300">
                Storage devices often contain sensitive information, including
                personal records, business documents, authentication data and
                confidential files. Protecting stored information is an
                important part of cybersecurity.
              </p>

              <div className="space-y-3">
                {[
                  {
                    title: "Encryption at rest",
                    detail:
                      "Encryption protects stored information by making it unreadable without the required cryptographic key or authorised access.",
                  },
                  {
                    title: "Access permissions",
                    detail:
                      "File and folder permissions help control which users and applications can access stored information.",
                  },
                  {
                    title: "Backups",
                    detail:
                      "Maintaining appropriate backups helps organisations recover information after accidental deletion, hardware failure or ransomware incidents.",
                  },
                  {
                    title: "Secure disposal",
                    detail:
                      "Storage devices should be sanitised appropriately before reuse, transfer or disposal to reduce the risk of sensitive data exposure.",
                  },
                  {
                    title: "Physical security",
                    detail:
                      "Protecting computers and removable drives against theft, unauthorised access and physical damage is also essential.",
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
                <p className="font-semibold text-cyan-300">
                  Security principle
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Having a storage device is not enough. Information must also
                  be protected against unauthorised access, modification,
                  disclosure and loss.
                </p>
              </div>
            </div>
          </section>

          {/* Section 9 */}
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                09
              </span>
              <h2 className="text-xl font-semibold text-white">
                Storage and Digital Forensics
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#111f32] p-6">
              <p className="mb-5 text-sm leading-7 text-slate-300">
                Digital forensic investigators examine storage devices to
                identify, preserve and analyse information relevant to an
                investigation.
              </p>

              <div className="space-y-3">
                {[
                  {
                    title: "File examination",
                    detail:
                      "Investigators may examine documents, photographs, downloaded files and other stored information.",
                  },
                  {
                    title: "System artefacts",
                    detail:
                      "Operating systems and applications may leave artefacts that help reconstruct system activity.",
                  },
                  {
                    title: "Deleted information",
                    detail:
                      "In some circumstances, investigators may recover deleted files or fragments of information, depending on the device and subsequent activity.",
                  },
                  {
                    title: "Storage imaging",
                    detail:
                      "A forensic image is a bit-for-bit copy of a storage device or defined storage area, created using appropriate forensic procedures.",
                  },
                  {
                    title: "Evidence preservation",
                    detail:
                      "Investigators document evidence handling, preserve integrity and maintain an appropriate chain of custody.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-700 bg-[#0b1728] p-4"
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

              <div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
                <p className="font-semibold text-amber-300">
                  A critical forensic consideration
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  SSDs may use TRIM and garbage collection to manage flash
                  memory. These processes can make recovery of deleted data
                  more difficult. Investigators should follow appropriate
                  evidence-preservation procedures rather than experimenting
                  on the original device.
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
                Reinforce what you have learned before attempting the formal
                assessment.
              </p>
            </div>

            <div className="space-y-4">
              <KnowledgeQuestion
                number={1}
                question="Which storage device uses magnetic spinning platters?"
                options={["SSD", "HDD", "RAM", "CPU cache"]}
                answer={1}
                explanation="HDDs use magnetic platters and mechanical read/write heads."
              />

              <KnowledgeQuestion
                number={2}
                question="Which statement best describes an NVMe SSD?"
                options={[
                  "It uses spinning magnetic platters",
                  "It commonly uses PCIe and the NVMe protocol",
                  "It is a type of RAM",
                  "It requires a mechanical read/write head",
                ]}
                answer={1}
                explanation="NVMe SSDs commonly communicate through PCI Express using the NVMe protocol."
              />

              <KnowledgeQuestion
                number={3}
                question="What is the purpose of a file system?"
                options={[
                  "To organise and manage stored files",
                  "To cool the computer",
                  "To execute CPU instructions",
                  "To increase monitor resolution",
                ]}
                answer={0}
                explanation="A file system organises files and directories and manages how data is stored and retrieved."
              />

              <KnowledgeQuestion
                number={4}
                question="What does encryption at rest protect?"
                options={[
                  "The physical size of a storage device",
                  "Stored information against unauthorised disclosure",
                  "CPU processing speed",
                  "The computer's screen brightness",
                ]}
                answer={1}
                explanation="Encryption at rest protects stored information by requiring appropriate cryptographic access to read it."
              />

              <KnowledgeQuestion
                number={5}
                question="Why should investigators preserve an original storage device?"
                options={[
                  "To prevent accidental alteration or loss of evidence",
                  "To increase the storage capacity",
                  "To install additional applications",
                  "To make the drive run faster",
                ]}
                answer={0}
                explanation="Preserving the original evidence and documenting its handling help protect forensic integrity."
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
                computer storage. Review the explanations after submission
                and retake the assessment if necessary.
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
              Computer storage allows information to remain available after
              the computer is switched off. Different storage technologies
              provide different combinations of capacity, performance, cost
              and reliability.
            </p>

            <div className="space-y-2 text-sm text-slate-400">
              <p>✓ Storage retains information for future use.</p>
              <p>✓ HDDs use magnetic spinning platters.</p>
              <p>✓ SSDs use non-volatile flash memory.</p>
              <p>✓ SATA and NVMe provide different storage technologies.</p>
              <p>✓ Partitions divide storage devices into logical sections.</p>
              <p>✓ File systems organise and manage stored information.</p>
              <p>✓ Encryption and backups protect stored data.</p>
              <p>✓ Storage devices can contain valuable forensic evidence.</p>
            </div>

            <p className="mt-5 border-t border-slate-700 pt-5 text-sm leading-6 text-cyan-300">
              Professional takeaway: Storage devices preserve information
              about a computer's files, applications and activities. Protecting
              that information is essential to cybersecurity and digital
              investigations.
            </p>
          </section>

          {/* Navigation */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-700 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/03"
              className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:bg-slate-700"
            >
              ← Previous Lesson
            </Link>

            <Link
              href="/academy/foundations/computer-systems/modules/01/lessons/05"
              className="inline-flex items-center justify-center rounded-xl bg-green-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-400"
            >
              Next Lesson: Operating Systems →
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

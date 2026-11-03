
"use client";

import { usePathname } from "next/navigation";

type AppHeaderProps = {
  onMenuClick: () => void;
};

const pageTitles: Record<string, string> = {
  "/": "Learner Dashboard",
  "/academy": "Professional Academy",
  "/operations": "Cyber Operations Centre",
  "/laboratory": "Cyber Laboratory",
  "/missions": "Cyber Missions",
  "/portfolio": "Assessments & Portfolio",
};

export default function AppHeader({ onMenuClick }: AppHeaderProps) {
  const pathname = usePathname();

  const pageTitle =
    pageTitles[pathname] ||
    Object.entries(pageTitles).find(
      ([path]) => path !== "/" && pathname.startsWith(`${path}/`)
    )?.[1] ||
    "Professional Workspace";

  const breadcrumbTitle =
    pathname === "/" ? "Overview" : pageTitle;

  return (
    <header className="flex h-[104px] items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-5 sm:px-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-xl text-white transition hover:bg-white/5 lg:hidden"
        >
          ☰
        </button>

        <div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-slate-500 sm:inline">
              Professional Workspace
            </span>
            <span className="hidden text-slate-600 sm:inline">/</span>
            <span className="text-slate-400">
              {breadcrumbTitle}
            </span>
          </div>

          <h2 className="mt-1 text-base font-bold text-white sm:text-lg">
            {pageTitle}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          ♧
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-sm font-bold text-cyan-400">
          L
        </div>
      </div>
    </header>
  );
}

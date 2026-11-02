
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type AppSidebarProps = {
  mobileOpen: boolean;
  onClose: () => void;
};

const navigation = [
  { label: "Overview", href: "/", icon: "◫" },
  { label: "Professional Academy", href: "/academy", icon: "▤" },
  { label: "Operations Centre", href: "/operations", icon: "⌘" },
  { label: "Cyber Laboratory", href: "/laboratory", icon: "⌁" },
  { label: "Cyber Missions", href: "/missions", icon: "◎" },
  { label: "Assessments & Portfolio", href: "/portfolio", icon: "▣" },
];

export default function AppSidebar({
  mobileOpen,
  onClose,
}: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex w-[280px] flex-col
          border-r border-[var(--border)]
          bg-[var(--surface)]
          transition-transform duration-300 ease-in-out
          lg:translate-x-0
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* Brand */}
        <div className="flex h-[104px] shrink-0 items-center border-b border-[var(--border)] px-7">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-2xl text-cyan-400">
              ✥
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-[0.16em] text-white">
                VERIFY
              </h1>
              <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                CYBER RANGE
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="ml-auto rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white lg:hidden"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-9">
          <p className="mb-6 px-2 text-xs font-bold tracking-[0.2em] text-slate-500">
            WORKSPACE
          </p>

          <div className="space-y-2">
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`
                    flex min-h-[58px] items-center gap-4
                    rounded-xl border px-4 py-3
                    transition-colors duration-200
                    ${
                      active
                        ? "border-cyan-500/20 bg-cyan-500/10 text-white"
                        : "border-transparent text-slate-300 hover:border-white/5 hover:bg-white/5 hover:text-white"
                    }
                  `}
                >
                  <span
                    className={`w-7 text-center text-xl ${
                      active ? "text-cyan-400" : "text-slate-400"
                    }`}
                  >
                    {item.icon}
                  </span>

                  <span className="text-sm font-medium">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-[var(--border)] p-5">
          <div className="rounded-xl border border-cyan-500/10 bg-cyan-500/5 p-4">
            <p className="text-sm font-semibold text-white">
              AI Learning Mentor
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Your intelligent cybersecurity learning companion.
            </p>
            <span className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="h-2 w-2 rounded-full bg-slate-500" />
              Coming soon
            </span>
          </div>

          <p className="mt-5 text-center text-[10px] tracking-wider text-slate-600">
            VERIFY CYBER RANGE
          </p>
        </div>
      </aside>
    </>
  );
}


"use client";

import { ReactNode, useState } from "react";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";

export default function AppShell({
  children,
}: {
  children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--background)] text-white">
      <AppSidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-h-screen lg:pl-[280px]">
        <AppHeader onMenuClick={() => setMobileOpen(true)} />

        <main className="min-w-0">
          {children}
        </main>
      </div>
    </div>
  );

  
}

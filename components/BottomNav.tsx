"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home", icon: "🪪" },
  { href: "/training", label: "Train", icon: "🎯" },
  { href: "/academy", label: "Academy", icon: "📖" },
  { href: "/report", label: "Report", icon: "🏅" },
  { href: "/profile", label: "Profile", icon: "⚙️" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-md border-t border-line bg-pitch/95 backdrop-blur">
        <div className="flex">
          {tabs.map((tab) => {
            const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-display transition-colors ${
                  active ? "text-gold" : "text-muted"
                }`}
              >
                <span className={`text-lg ${active ? "" : "opacity-60"}`}>{tab.icon}</span>
                {tab.label}
                {active && <span className="h-0.5 w-6 rounded-full bg-xolos-red" />}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

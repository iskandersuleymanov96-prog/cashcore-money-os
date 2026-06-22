"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Target,
  Calculator,
  GitBranch,
  CheckSquare,
  Settings,
  Search,
  Bell,
  MoreHorizontal,
  Map,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const navGroups = [
  {
    label: "Обзор",
    items: [
      { href: "/", label: "Главная", icon: LayoutDashboard },
    ],
  },
  {
    label: "Трекинг",
    items: [
      { href: "/income", label: "Доходы", icon: TrendingUp },
      { href: "/expenses", label: "Расходы", icon: TrendingDown },
      { href: "/goals", label: "Цели", icon: Target },
      { href: "/money-map", label: "Money Map", icon: Map },
    ],
  },
  {
    label: "Инструменты",
    items: [
      { href: "/calculator", label: "Калькулятор роста", icon: Calculator },
      { href: "/scenarios", label: "Сценарии", icon: GitBranch },
      { href: "/daily", label: "Money Actions", icon: CheckSquare },
    ],
  },
];

const allNavItems = navGroups.flatMap((g) => g.items);

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-60 border-r border-border bg-sidebar h-screen sticky top-0">
      <div className="p-4 pb-2">
        <Link href="/" className="flex items-center gap-2.5 mb-6 px-1">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_12px_rgba(34,197,94,0.3)]">
            <span className="text-primary-foreground font-bold text-sm">$</span>
          </div>
          <span className="font-semibold text-lg tracking-tight">CashCore</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-4">
            <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
              {group.label}
            </div>
            {group.items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 bg-secondary rounded-lg"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    />
                  )}
                  <item.icon className="relative z-10 w-4 h-4" />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-1">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-gold/30 flex items-center justify-center text-xs font-semibold border border-border">
            A
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">Account</div>
            <div className="text-[11px] text-muted-foreground truncate">Free Plan</div>
          </div>
          <Link href="/settings" className="text-muted-foreground hover:text-foreground transition-colors">
            <Settings className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

export function TopBar() {
  return (
    <header className="lg:hidden sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="flex items-center justify-between px-4 h-14">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(34,197,94,0.25)]">
            <span className="text-primary-foreground font-bold text-xs">$</span>
          </div>
          <span className="font-semibold tracking-tight">CashCore</span>
        </Link>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
            <Search className="w-4.5 h-4.5" />
          </button>
          <button className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors relative">
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);

  const primaryItems = allNavItems.slice(0, 4);
  const secondaryItems = allNavItems.slice(4);

  return (
    <>
      {showMore && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60" onClick={() => setShowMore(false)}>
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", bounce: 0.1, duration: 0.4 }}
            className="absolute bottom-0 left-0 right-0 bg-sidebar border-t border-border rounded-t-2xl p-4 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-muted-foreground/30 mx-auto mb-4" />
            <div className="grid grid-cols-4 gap-3">
              {secondaryItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setShowMore(false)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 p-3 rounded-xl transition-colors",
                      isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-[10px] font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-sidebar/90 backdrop-blur-xl border-t border-border z-50 px-2 pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-around h-16">
          {primaryItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-200",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
          <button
            onClick={() => setShowMore(true)}
            className={cn(
              "flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-200",
              secondaryItems.some((i) => pathname === i.href) ? "text-primary" : "text-muted-foreground"
            )}
          >
            <MoreHorizontal className="w-5 h-5" />
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </nav>
    </>
  );
}

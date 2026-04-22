import * as React from "react"
import Link from "next/link"
import { Battery, Home, BookOpen, Calendar, Users, MessageSquare } from "lucide-react"

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-bg-alternative)] flex flex-col">
      {/* TopNav */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-[20px] bg-[rgba(255,255,255,0.92)] border-b border-[var(--color-line-neutral)]">
        <div className="mx-auto max-w-[1280px] px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Battery className="w-6 h-6 text-[var(--color-primary-normal)]" />
            <span className="font-[family-name:var(--font-brand)] font-bold text-[20px] tracking-tight">
              mySUNI Battery Forum
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="wds-label-1 text-[var(--color-label-neutral)]">2026-Q2</span>
            <div className="w-8 h-8 rounded-full bg-[var(--color-neutral-94)] flex items-center justify-center">
              <span className="wds-label-2 text-[var(--color-label-strong)]">A</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 mx-auto max-w-[1280px] w-full px-6 py-8 gap-8">
        {/* Sidebar Nav */}
        <aside className="w-[200px] shrink-0">
          <nav className="flex flex-col gap-2">
            <NavItem href="/" icon={<Home className="w-4 h-4" />} label="현황" />
            <NavItem href="/topics" icon={<BookOpen className="w-4 h-4" />} label="토픽" />
            <NavItem href="/agenda" icon={<Calendar className="w-4 h-4" />} label="아젠다" />
            <NavItem href="/speakers" icon={<Users className="w-4 h-4" />} label="연사" />
            <NavItem href="/feedback" icon={<MessageSquare className="w-4 h-4" />} label="피드백" />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  )
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  // In a real app, we'd use usePathname to determine active state.
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 rounded-lg text-[var(--color-label-normal)] hover:bg-[var(--color-neutral-98)] hover:text-[var(--color-label-strong)] transition-colors wds-body-2"
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}

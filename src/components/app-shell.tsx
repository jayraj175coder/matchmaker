"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeartHandshake, LayoutDashboard, LogOut, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuthStore } from "@/features/auth/auth-store";

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 border-r bg-card px-4 py-5 lg:block">
        <Link href="/dashboard" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-primary text-primary-foreground">
            <HeartHandshake className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold">The Date Crew</span>
            <span className="text-xs text-muted-foreground">Matchmaker CRM</span>
          </span>
        </Link>
        <nav className="mt-8 space-y-2">
          <Link className="flex items-center gap-3 rounded-md bg-muted px-3 py-2 text-sm font-medium" href="/dashboard">
            <LayoutDashboard className="h-4 w-4" /> Dashboard
          </Link>
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background/88 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold lg:hidden">
              <HeartHandshake className="h-5 w-5 text-primary" /> TDC
            </Link>
            <div className="hidden items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm text-muted-foreground md:flex">
              <Search className="h-4 w-4" /> Search, review, and send curated matches
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Logout"
              onClick={() => {
                logout();
                router.replace("/login");
              }}
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>
        <main className="px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}

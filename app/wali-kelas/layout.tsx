"use client";

import { Bell, Search, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { AppSidebar } from "@/components/layout/sidebar";
import { WALI_KELAS_MENU_ITEMS, WALI_KELAS_SIDEBAR_CONFIG } from "@/config/menus/menu-wali-kelas";

import { useRouter } from "next/navigation";

// ════════════════════════════════════════════════════════════════════
// ── ROOT LAYOUT FOR WALI KELAS ─────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

export default function WaliKelasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const handleLogout = () => {
    // 1. Clear session data
    localStorage.removeItem('userRole'); 
    localStorage.removeItem('isLoggedIn');
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    
    // 2. Redirect to Login Page
    router.push('/login');
    router.refresh(); // Ensure strict refresh to clear client capabilities
  };

  return (
    <div className="flex h-screen overflow-hidden bg-muted/30">

      {/* ── Mobile Sidebar ────────────────────────────────────────── */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 md:hidden absolute left-4 top-3 z-50"
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0 w-64">
          <AppSidebar
            menuItems={WALI_KELAS_MENU_ITEMS}
            roleLabel={WALI_KELAS_SIDEBAR_CONFIG.roleLabel}
            homePath={WALI_KELAS_SIDEBAR_CONFIG.homePath}
            defaultExpanded={WALI_KELAS_SIDEBAR_CONFIG.defaultExpanded}
            user={WALI_KELAS_SIDEBAR_CONFIG.user}
            onLogout={handleLogout}
          />
        </SheetContent>
      </Sheet>

      {/* ── Desktop Sidebar ───────────────────────────────────────── */}
      <div className="hidden md:flex">
        <AppSidebar
          menuItems={WALI_KELAS_MENU_ITEMS}
          roleLabel={WALI_KELAS_SIDEBAR_CONFIG.roleLabel}
          homePath={WALI_KELAS_SIDEBAR_CONFIG.homePath}
          defaultExpanded={WALI_KELAS_SIDEBAR_CONFIG.defaultExpanded}
          user={WALI_KELAS_SIDEBAR_CONFIG.user}
          onLogout={handleLogout}
        />
      </div>

      {/* ── Main Content Area ─────────────────────────────────────── */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* Top Header */}
        <header className="flex h-14 shrink-0 items-center gap-4 border-b border-border bg-card px-6">
          {/* Context Label — visible on md+ */}
          <div className="hidden md:flex items-center gap-2 mr-auto">
            <span className="text-sm font-medium">Wali Kelas X-IPA-1</span>
          </div>

          {/* Search */}
          <div className="relative ml-auto flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Cari siswa, data..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
            />
          </div>

          {/* Notification */}
          <Button variant="outline" size="icon" className="rounded-full">
            <Bell className="size-4" />
            <span className="sr-only">Notifikasi</span>
          </Button>

          {/* Avatar */}
          <Avatar className="md:hidden">
            <AvatarImage src="/avatars/wali-kelas.png" />
            <AvatarFallback>SH</AvatarFallback>
          </Avatar>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}

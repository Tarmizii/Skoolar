"use client";

import { AppSidebar } from "@/components/layout/sidebar";
import { ADMIN_MENU_ITEMS, ADMIN_SIDEBAR_CONFIG } from "@/config/menus/menu-admin";
import { KURIKULUM_MENU_ITEMS, KURIKULUM_SIDEBAR_CONFIG } from "@/config/menus/menu-kurikulum";
import { SARPRAS_MENU_ITEMS, SARPRAS_SIDEBAR_CONFIG } from "@/config/menus/menu-sarpras";
import { KESISWAAN_MENU_ITEMS, KESISWAAN_SIDEBAR_CONFIG } from "@/config/menus/menu-kesiswaan";
import { BK_MENU_ITEMS, BK_SIDEBAR_CONFIG } from "@/config/menus/menu-bk";
import { BENDAHARA_MENU_ITEMS, BENDAHARA_SIDEBAR_CONFIG } from "@/config/menus/menu-bendahara";
import { KEPSEK_MENU_ITEMS, KEPSEK_SIDEBAR_CONFIG } from "@/config/menus/menu-kepala-sekolah";
import { OWNER_MENU_ITEMS, OWNER_SIDEBAR_CONFIG } from "@/config/menus/menu-owner";
import { SUPER_ADMIN_MENU_ITEMS, SUPER_ADMIN_SIDEBAR_CONFIG } from "@/config/menus/menu-super-admin";
import { DashboardHeader } from "@/components/dashboard/header";
import { useRouter, usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    // 1. Clear session data
    localStorage.removeItem('userRole'); 
    localStorage.removeItem('isLoggedIn');
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    
    // 2. Redirect to Login Page
    router.push('/login');
    router.refresh(); 
  };

  // Determine which menu to show based on the path
  const isAdminKurikulum = pathname?.startsWith("/dashboard/admin/kurikulum");
  const isAdminSarpras = pathname?.startsWith("/dashboard/admin/sarpras");
  const isAdminKesiswaan = pathname?.startsWith("/dashboard/admin/kesiswaan");
  const isAdminBK = pathname?.startsWith("/dashboard/admin/bk");
  const isBendahara = pathname?.startsWith("/dashboard/admin/bendahara");
  const isKepalaSekolah = pathname?.startsWith("/dashboard/admin/kepala-sekolah");
  const isOwner = pathname?.startsWith("/dashboard/owner");
  const isSuperAdmin = pathname?.startsWith("/dashboard/super-admin");
  
  let menuItems = ADMIN_MENU_ITEMS;
  let sidebarConfig = ADMIN_SIDEBAR_CONFIG;

  if (isAdminKurikulum) {
    menuItems = KURIKULUM_MENU_ITEMS;
    sidebarConfig = KURIKULUM_SIDEBAR_CONFIG;
  } else if (isAdminSarpras) {
    menuItems = SARPRAS_MENU_ITEMS;
    sidebarConfig = SARPRAS_SIDEBAR_CONFIG;
  } else if (isAdminKesiswaan) {
    menuItems = KESISWAAN_MENU_ITEMS;
    sidebarConfig = KESISWAAN_SIDEBAR_CONFIG;
  } else if (isAdminBK) {
    menuItems = BK_MENU_ITEMS;
    sidebarConfig = BK_SIDEBAR_CONFIG;
  } else if (isBendahara) {
    menuItems = BENDAHARA_MENU_ITEMS;
    sidebarConfig = BENDAHARA_SIDEBAR_CONFIG;
  } else if (isKepalaSekolah) {
    menuItems = KEPSEK_MENU_ITEMS;
    sidebarConfig = KEPSEK_SIDEBAR_CONFIG;
  } else if (isOwner) {
    menuItems = OWNER_MENU_ITEMS;
    sidebarConfig = OWNER_SIDEBAR_CONFIG;
  } else if (isSuperAdmin) {
    menuItems = SUPER_ADMIN_MENU_ITEMS;
    sidebarConfig = SUPER_ADMIN_SIDEBAR_CONFIG;
  }

  if (pathname?.startsWith("/dashboard/siswa")) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-muted/30">
      {/* Sidebar */}
      <AppSidebar
        menuItems={menuItems}
        roleLabel={sidebarConfig.roleLabel}
        homePath={sidebarConfig.homePath}
        defaultExpanded={sidebarConfig.defaultExpanded}
        user={sidebarConfig.user}
        onLogout={handleLogout}
      />

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}

"use client";

import { AppSidebar } from "@/components/layout/sidebar";
import { ADMIN_MENU_ITEMS, ADMIN_SIDEBAR_CONFIG } from "@/config/menus/menu-admin";
import { KURIKULUM_MENU_ITEMS, KURIKULUM_SIDEBAR_CONFIG } from "@/config/menus/menu-kurikulum";
import { SARPRAS_MENU_ITEMS, SARPRAS_SIDEBAR_CONFIG } from "@/config/menus/menu-sarpras";
import { KESISWAAN_MENU_ITEMS, KESISWAAN_SIDEBAR_CONFIG } from "@/config/menus/menu-kesiswaan";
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

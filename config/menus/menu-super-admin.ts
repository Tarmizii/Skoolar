import {
  LayoutDashboard,
  Building,
  Settings,
  Activity,
  ShieldAlert,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const SUPER_ADMIN_MENU_ITEMS: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard/super-admin",
  },
  {
    key: "tenants",
    label: "Manajemen Tenant",
    icon: Building,
    href: "/dashboard/super-admin/tenants",
  },
  {
    key: "modules",
    label: "Konfigurasi Modul",
    icon: Settings,
    href: "/dashboard/super-admin/modules",
  },
  {
    key: "monitoring",
    label: "Monitoring Sistem",
    icon: Activity,
    href: "/dashboard/super-admin/monitoring",
  },
  {
    key: "maintenance",
    label: "Maintenance & Security",
    icon: ShieldAlert,
    href: "/dashboard/super-admin/maintenance",
  },
];

export const SUPER_ADMIN_SIDEBAR_CONFIG = {
  roleLabel: "Super Admin",
  homePath: "/dashboard/super-admin",
  defaultExpanded: "",
  user: {
    name: "System Administrator",
    subtitle: "Vendor / Developer",
    initials: "SA",
  },
};

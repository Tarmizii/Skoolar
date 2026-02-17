import {
  LayoutDashboard,
  Activity,
  BarChart3,
  FileCheck,
  Users,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const KEPSEK_MENU_ITEMS: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard/admin/kepala-sekolah",
  },
  {
    key: "aktivitas",
    label: "Monitoring Aktivitas",
    icon: Activity,
    href: "/dashboard/admin/kepala-sekolah/aktivitas",
  },
  {
    key: "data-sekolah",
    label: "Data Akademik & Keuangan",
    icon: BarChart3,
    href: "/dashboard/admin/kepala-sekolah/data-sekolah",
  },
  {
    key: "kebijakan",
    label: "Persetujuan Kebijakan",
    icon: FileCheck,
    href: "/dashboard/admin/kepala-sekolah/kebijakan",
  },
  {
    key: "admin",
    label: "Manajemen Admin",
    icon: Users,
    href: "/dashboard/admin/kepala-sekolah/admin",
  },
];

export const KEPSEK_SIDEBAR_CONFIG = {
  roleLabel: "Kepala Sekolah",
  homePath: "/dashboard/admin/kepala-sekolah",
  defaultExpanded: "",
  user: {
    name: "Dr. Budi Santoso, M.Pd",
    subtitle: "Kepala Sekolah",
    initials: "BS",
  },
};

import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Monitor,
  BarChart3
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const KURIKULUM_MENU_ITEMS: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard/admin/kurikulum",
  },
  {
    key: "mata-pelajaran",
    label: "Mata Pelajaran",
    icon: BookOpen,
    href: "/dashboard/admin/kurikulum/mata-pelajaran",
  },
  {
    key: "kurikulum-kkm",
    label: "Kurikulum & KKM",
    icon: FileText,
    href: "/dashboard/admin/kurikulum/kurikulum-kkm",
  },
  {
    key: "monitoring",
    label: "Monitoring",
    icon: Monitor,
    children: [
      { key: "monitoring-nilai", label: "Input Nilai Guru", href: "/dashboard/admin/kurikulum/monitoring-nilai" },
      { key: "monitoring-rapor", label: "Proses Rapor", href: "/dashboard/admin/kurikulum/monitoring-rapor" },
    ],
  },
  {
    key: "statistik",
    label: "Statistik & Laporan",
    icon: BarChart3,
    href: "/dashboard/admin/kurikulum/statistik",
  },
];

export const KURIKULUM_SIDEBAR_CONFIG = {
  roleLabel: "Admin Kurikulum",
  homePath: "/dashboard/admin/kurikulum",
  defaultExpanded: "monitoring",
  user: {
    name: "Staf Kurikulum",
    subtitle: "Manajemen Akademik",
    initials: "AK",
  },
};

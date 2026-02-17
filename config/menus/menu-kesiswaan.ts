import {
  LayoutDashboard,
  UserCheck,
  CalendarDays,
  ShieldAlert,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const KESISWAAN_MENU_ITEMS: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard/admin/kesiswaan",
  },
  {
    key: "kehadiran",
    label: "Monitoring Kehadiran",
    icon: UserCheck,
    href: "/dashboard/admin/kesiswaan/kehadiran",
  },
  {
    key: "kegiatan",
    label: "Kegiatan & Ekskul",
    icon: CalendarDays,
    href: "/dashboard/admin/kesiswaan/kegiatan",
  },
  {
    key: "kedisiplinan",
    label: "Kedisiplinan",
    icon: ShieldAlert,
    href: "/dashboard/admin/kesiswaan/kedisiplinan",
  },
];

export const KESISWAAN_SIDEBAR_CONFIG = {
  roleLabel: "Admin Kesiswaan",
  homePath: "/dashboard/admin/kesiswaan",
  defaultExpanded: "",
  user: {
    name: "Staf Kesiswaan",
    subtitle: "Manajemen Siswa",
    initials: "KS",
  },
};

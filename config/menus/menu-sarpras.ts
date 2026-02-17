import {
  LayoutDashboard,
  Box,
  MapPin,
  CalendarClock,
  Wrench,
  FileBarChart,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const SARPRAS_MENU_ITEMS: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard/admin/sarpras",
  },
  {
    key: "aset",
    label: "Data Aset",
    icon: Box,
    href: "/dashboard/admin/sarpras/aset",
  },
  {
    key: "lokasi",
    label: "Lokasi Aset",
    icon: MapPin,
    href: "/dashboard/admin/sarpras/lokasi",
  },
  {
    key: "jadwal",
    label: "Jadwal Pemeliharaan",
    icon: CalendarClock,
    href: "/dashboard/admin/sarpras/jadwal",
  },
  {
    key: "tiket",
    label: "Tiket & Perbaikan",
    icon: Wrench,
    href: "/dashboard/admin/sarpras/tiket",
  },
  {
    key: "laporan",
    label: "Laporan Kondisi",
    icon: FileBarChart,
    href: "/dashboard/admin/sarpras/laporan",
  },
];

export const SARPRAS_SIDEBAR_CONFIG = {
  roleLabel: "Admin Sarpras",
  homePath: "/dashboard/admin/sarpras",
  defaultExpanded: "",
  user: {
    name: "Staf Sarpras",
    subtitle: "Manajemen Aset",
    initials: "SP",
  },
};

import {
  LayoutDashboard,
  Receipt,
  BadgeCheck,
  UserX,
  PieChart,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const BENDAHARA_MENU_ITEMS: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard/admin/bendahara",
  },
  {
    key: "tagihan",
    label: "Data Tagihan",
    icon: Receipt,
    href: "/dashboard/admin/bendahara/tagihan",
  },
  {
    key: "pembayaran",
    label: "Verifikasi Pembayaran",
    icon: BadgeCheck,
    href: "/dashboard/admin/bendahara/pembayaran",
  },
  {
    key: "tunggakan",
    label: "Monitoring Tunggakan",
    icon: UserX,
    href: "/dashboard/admin/bendahara/tunggakan",
  },
  {
    key: "laporan",
    label: "Laporan Keuangan",
    icon: PieChart,
    href: "/dashboard/admin/bendahara/laporan",
  },
];

export const BENDAHARA_SIDEBAR_CONFIG = {
  roleLabel: "Bendahara",
  homePath: "/dashboard/admin/bendahara",
  defaultExpanded: "",
  user: {
    name: "Staf Keuangan",
    subtitle: "Bendahara Sekolah",
    initials: "BD",
  },
};

import {
  LayoutDashboard,
  Building2,
  TrendingUp,
  LineChart,
  PieChart,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const OWNER_MENU_ITEMS: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard/owner",
  },
  {
    key: "yayasan",
    label: "Data Yayasan & Sekolah",
    icon: Building2,
    href: "/dashboard/owner/yayasan",
  },
  {
    key: "akademik",
    label: "Monitoring Akademik",
    icon: TrendingUp,
    href: "/dashboard/owner/akademik",
  },
  {
    key: "keuangan",
    label: "Monitoring Keuangan",
    icon: PieChart,
    href: "/dashboard/owner/keuangan",
  },
  {
    key: "laporan",
    label: "Laporan Performa",
    icon: LineChart,
    href: "/dashboard/owner/laporan",
  },
];

export const OWNER_SIDEBAR_CONFIG = {
  roleLabel: "Ketua Yayasan",
  homePath: "/dashboard/owner",
  defaultExpanded: "",
  user: {
    name: "H. Abdullah",
    subtitle: "Ketua Yayasan",
    initials: "HA",
  },
};

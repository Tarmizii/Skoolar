import {
  LayoutDashboard,
  Users,
  MessageCircleHeart,
  UserX,
  ClipboardList,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const BK_MENU_ITEMS: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard/admin/bk",
  },
  {
    key: "siswa",
    label: "Monitoring Siswa",
    icon: Users,
    href: "/dashboard/admin/bk/siswa",
  },
  {
    key: "konseling",
    label: "Konseling",
    icon: MessageCircleHeart,
    href: "/dashboard/admin/bk/konseling",
  },
  {
    key: "kehadiran",
    label: "Monitoring Kehadiran",
    icon: UserX,
    href: "/dashboard/admin/bk/kehadiran",
  },
  {
    key: "kasus",
    label: "Kasus Siswa",
    icon: ClipboardList,
    href: "/dashboard/admin/bk/kasus",
  },
];

export const BK_SIDEBAR_CONFIG = {
  roleLabel: "Guru BK",
  homePath: "/dashboard/admin/bk",
  defaultExpanded: "",
  user: {
    name: "Staf BK",
    subtitle: "Bimbingan Konseling",
    initials: "BK",
  },
};

import {
  Home,
  Users,
  BookOpen,
  PenTool,
  FileOutput,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const WALI_KELAS_MENU_ITEMS: MenuItem[] = [
  {
    key: "beranda",
    label: "Beranda",
    icon: Home,
    href: "/wali-kelas",
  },
  {
    key: "data-siswa",
    label: "Data Siswa",
    icon: Users,
    href: "/wali-kelas/siswa",
  },
  {
    key: "akademik",
    label: "Akademik (Leger)",
    icon: BookOpen,
    href: "/wali-kelas/leger",
  },
  {
    key: "input-rapor",
    label: "Input Rapor",
    icon: PenTool,
    href: "/wali-kelas/input-rapor",
  },
  {
    key: "manajemen-rapor",
    label: "Manajemen Rapor",
    icon: FileOutput,
    href: "/wali-kelas/manajemen-rapor",
  },
];

export const WALI_KELAS_SIDEBAR_CONFIG = {
  roleLabel: "Wali Kelas",
  homePath: "/wali-kelas",
  defaultExpanded: "",
  user: {
    name: "Sri Handayani",
    subtitle: "Wali Kelas X-IPA-1",
    initials: "SH",
  },
};

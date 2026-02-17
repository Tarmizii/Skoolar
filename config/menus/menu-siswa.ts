import {
  Home,
  BookOpen,
  Calendar,
  GraduationCap,
  User,
} from "lucide-react";

export const SISWA_MENU_ITEMS = [
  {
    key: "home",
    label: "Beranda",
    icon: Home,
    href: "/dashboard/siswa",
  },
  {
    key: "jadwal",
    label: "Jadwal",
    icon: Calendar,
    href: "/dashboard/siswa/jadwal",
  },
  {
    key: "pembelajaran",
    label: "Belajar",
    icon: BookOpen,
    href: "/dashboard/siswa/pembelajaran",
  },
  {
    key: "nilai",
    label: "Nilai",
    icon: GraduationCap,
    href: "/dashboard/siswa/nilai",
  },
  {
    key: "akun",
    label: "Akun",
    icon: User,
    href: "/dashboard/siswa/akun",
  },
];

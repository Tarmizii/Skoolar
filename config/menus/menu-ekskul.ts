import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Award,
  ClipboardCheck
} from "lucide-react";

export const EKSKUL_MENU_ITEMS = [
  {
    key: "dashboard",
    label: "Beranda",
    icon: LayoutDashboard,
    href: "/ekskul",
  },
  {
    key: "kegiatan",
    label: "Kegiatan & Jadwal",
    icon: CalendarDays,
    href: "/ekskul/kegiatan",
  },
  {
    key: "peserta",
    label: "Peserta & Absensi",
    icon: Users,
    href: "/ekskul/peserta",
  },
  {
    key: "penilaian",
    label: "Penilaian & Prestasi",
    icon: Award,
    href: "/ekskul/penilaian",
  },
];

export const EKSKUL_SIDEBAR_CONFIG = {
  roleLabel: "Guru Ekstrakurikuler",
  homePath: "/ekskul",
  defaultExpanded: "",
  user: {
    name: "Budi Santoso",
    subtitle: "Pembina Pramuka",
    initials: "BS",
  },
};

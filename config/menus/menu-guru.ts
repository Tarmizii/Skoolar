import {
  Home,
  Calendar,
  BookOpen,
  PenTool,
  ClipboardList,
  FileText,
  Timer,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const GURU_MENU_ITEMS: MenuItem[] = [
  {
    key: "beranda",
    label: "Beranda",
    icon: Home,
    href: "/guru",
  },
  {
    key: "akademik",
    label: "Akademik",
    icon: BookOpen,
    children: [
      { key: "jadwal", label: "Jadwal Mengajar", href: "/guru/jadwal" },
      { key: "materi", label: "Materi & Tugas", href: "/guru/materi" },
      { key: "penilaian", label: "Penilaian & Koreksi", href: "/guru/penilaian" },
      { key: "buku-nilai", label: "Buku Nilai", href: "/guru/buku-nilai" },
    ],
  },
  {
    key: "cbt",
    label: "CBT / Ujian",
    icon: FileText,
    children: [
      { key: "bank-soal", label: "Bank Soal", href: "/guru/bank-soal" },
      { key: "jadwal-monitoring", label: "Jadwal & Monitoring", href: "/guru/ujian/jadwal" },
    ],
  },
];

export const GURU_SIDEBAR_CONFIG = {
  roleLabel: "Guru Mapel",
  homePath: "/guru",
  defaultExpanded: "akademik",
  user: {
    name: "Budi Santoso",
    subtitle: "Guru Mapel",
    initials: "BS",
  },
};

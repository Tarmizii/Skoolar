import {
  LayoutDashboard,
  Users,
  BookOpen,
  Wallet,
  Mail,
  Settings,
} from "lucide-react";
import type { MenuItem } from "@/components/layout/sidebar";

export const ADMIN_MENU_ITEMS: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard/admin/tu/beranda",
  },
  {
    key: "data-induk",
    label: "Data Induk",
    icon: Users,
    children: [
      { key: "siswa", label: "Siswa", href: "/dashboard/admin/tu/siswa" },
      { key: "guru", label: "Guru & Tendik", href: "/dashboard/admin/tu/guru" },
      { key: "ortu", label: "Orang Tua", href: "/dashboard/admin/tu/orang-tua" },
      { key: "alumni", label: "Alumni", href: "/dashboard/admin/tu/alumni" },
    ],
  },
  {
    key: "akademik",
    label: "Akademik",
    icon: BookOpen,
    children: [
      { key: "kelas", label: "Kelas & Rombel", href: "/dashboard/admin/tu/kelas" },
      { key: "mapel", label: "Mata Pelajaran", href: "/dashboard/admin/tu/mapel" },
      { key: "tahun-ajaran", label: "Tahun Ajaran", href: "/dashboard/admin/tu/tahun-ajaran" },
      { key: "jadwal", label: "Jadwal Pelajaran", href: "/dashboard/admin/tu/jadwal" },
      { key: "presensi", label: "Presensi Harian", href: "/dashboard/admin/tu/presensi" },
    ],
  },
  {
    key: "laporan",
    label: "Laporan & Keuangan",
    icon: Wallet,
    children: [
      { key: "pusat-laporan", label: "Pusat Laporan", href: "/dashboard/admin/tu/laporan" },
      { key: "tagihan", label: "Tagihan & SPP", href: "/dashboard/admin/tu/tagihan" },
    ],
  },
  {
    key: "persuratan",
    label: "Persuratan",
    icon: Mail,
    children: [
      { key: "surat-masuk", label: "Surat Masuk", href: "/dashboard/admin/tu/surat-masuk" },
      { key: "surat-keluar", label: "Surat Keluar", href: "/dashboard/admin/tu/surat-keluar" },
      { key: "pengumuman", label: "Pengumuman", href: "/dashboard/admin/tu/pengumuman" },
    ],
  },
  {
    key: "pengaturan",
    label: "Pengaturan",
    icon: Settings,
    href: "/dashboard/admin/tu/pengaturan",
  },
];

export const ADMIN_SIDEBAR_CONFIG = {
  roleLabel: "Manajemen Sekolah",
  homePath: "/dashboard/admin/tu/beranda",
  defaultExpanded: "data-induk",
  user: {
    name: "Staf Tata Usaha",
    subtitle: "Admin Sekolah",
    initials: "TU",
  },
};

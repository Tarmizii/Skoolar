"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Wallet,
  Mail,
  Settings,
  ChevronDown,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

// ── Menu structure ─────────────────────────────────────────────────
interface MenuItem {
  key: string;
  label: string;
  icon: React.ElementType;
  href?: string;
  children?: { key: string; label: string; href: string }[];
}

const MENU_ITEMS: MenuItem[] = [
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
      {
        key: "ortu",
        label: "Orang Tua",
        href: "/dashboard/admin/tu/orang-tua",
      },
      { key: "alumni", label: "Alumni", href: "/dashboard/admin/tu/alumni" },
    ],
  },
  {
    key: "akademik",
    label: "Akademik",
    icon: BookOpen,
    children: [
      {
        key: "kelas",
        label: "Kelas & Rombel",
        href: "/dashboard/admin/tu/kelas",
      },
      {
        key: "mapel",
        label: "Mata Pelajaran",
        href: "/dashboard/admin/tu/mapel",
      },
      {
        key: "tahun-ajaran",
        label: "Tahun Ajaran",
        href: "/dashboard/admin/tu/tahun-ajaran",
      },
      {
        key: "jadwal",
        label: "Jadwal Pelajaran",
        href: "/dashboard/admin/tu/jadwal",
      },
      {
        key: "presensi",
        label: "Presensi Harian",
        href: "/dashboard/admin/tu/presensi",
      },

    ],
  },
  {
    key: "laporan",
    label: "Laporan & Keuangan",
    icon: Wallet,
    children: [
      {
        key: "pusat-laporan",
        label: "Pusat Laporan",
        href: "/dashboard/admin/tu/laporan",
      },
      {
        key: "tagihan",
        label: "Tagihan & SPP",
        href: "/dashboard/admin/tu/tagihan",
      },
    ],
  },
  {
    key: "persuratan",
    label: "Persuratan",
    icon: Mail,
    children: [
      {
        key: "surat-masuk",
        label: "Surat Masuk",
        href: "/dashboard/admin/tu/surat-masuk",
      },
      {
        key: "surat-keluar",
        label: "Surat Keluar",
        href: "/dashboard/admin/tu/surat-keluar",
      },
      {
        key: "pengumuman",
        label: "Pengumuman",
        href: "/dashboard/admin/tu/pengumuman",
      },
    ],
  },
  {
    key: "pengaturan",
    label: "Pengaturan",
    icon: Settings,
    href: "/dashboard/admin/tu/pengaturan",
  },
];

// ── Helper: determine active child key from pathname ───────────────
function getActiveKeyFromPath(pathname: string): string {
  // Check children first (more specific paths)
  for (const item of MENU_ITEMS) {
    if (item.children) {
      for (const child of item.children) {
        if (pathname === child.href) return child.key;
      }
    }
  }
  // Fallback: check top-level items
  for (const item of MENU_ITEMS) {
    if (item.href && pathname === item.href) return item.key;
  }
  return "siswa";
}

function getExpandedParentsFromPath(pathname: string): string[] {
  const expanded: string[] = [];
  for (const item of MENU_ITEMS) {
    if (item.children) {
      for (const child of item.children) {
        if (pathname === child.href) {
          expanded.push(item.key);
        }
      }
    }
  }
  return expanded.length > 0 ? expanded : ["data-induk"];
}

// ── Sidebar Component ──────────────────────────────────────────────
export function DashboardSidebar() {
  const pathname = usePathname();
  const activeItem = getActiveKeyFromPath(pathname);

  const [expandedMenus, setExpandedMenus] = useState<string[]>(() =>
    getExpandedParentsFromPath(pathname)
  );

  function toggleMenu(key: string) {
    setExpandedMenus((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-card">
      {/* ── Logo ────────────────────────────────────── */}
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <GraduationCap className="size-5" />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight tracking-tight">
            Skoolar
          </p>
          <p className="text-[0.65rem] text-muted-foreground leading-tight">
            Manajemen Sekolah
          </p>
        </div>
      </div>

      <Separator />

      {/* ── Navigation ──────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="grid gap-0.5">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedMenus.includes(item.key);
            const hasChildren = !!item.children?.length;
            const isParentActive =
              hasChildren &&
              item.children!.some((c) => c.key === activeItem);

            return (
              <li key={item.key}>
                {/* Parent button / link */}
                {hasChildren ? (
                  <button
                    onClick={() => toggleMenu(item.key)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isParentActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "size-3.5 transition-transform duration-200",
                        isExpanded && "rotate-180"
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href!}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      activeItem === item.key
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                  </Link>
                )}

                {/* Children */}
                {hasChildren && isExpanded && (
                  <ul className="mt-0.5 ml-4 grid gap-0.5 border-l border-border pl-3">
                    {item.children!.map((child) => (
                      <li key={child.key}>
                        <Link
                          href={child.href}
                          className={cn(
                            "flex w-full items-center rounded-md px-2.5 py-1.5 text-[0.8rem] transition-colors",
                            activeItem === child.key
                              ? "bg-primary/10 font-medium text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── Footer ──────────────────────────────────── */}
      <Separator />
      <div className="px-4 py-3">
        <p className="text-[0.65rem] text-muted-foreground">
          © 2026 Skoolar v0.1.0
        </p>
      </div>
    </aside>
  );
}

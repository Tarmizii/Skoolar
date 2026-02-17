"use client";

import {
  Users, TrendingUp, BookCheck, FileCheck2,
  AlertTriangle, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";

/* ═══════════════════════════════════════════
   Mock Data
   ═══════════════════════════════════════════ */

const CLASS_INFO = {
  className: "X-IPA-1",
  semester: "Genap 2025/2026",
  waliKelas: "Sri Handayani, S.Pd.",
};

const STATS = [
  {
    label: "Total Siswa",
    value: "32",
    unit: "Siswa",
    icon: Users,
    color: "text-blue-600 bg-blue-500/10",
    detail: "16 Laki-laki • 16 Perempuan",
  },
  {
    label: "Kehadiran Hari Ini",
    value: "94%",
    unit: "",
    icon: TrendingUp,
    color: "text-emerald-600 bg-emerald-500/10",
    detail: "2 Sakit • 1 Alpa",
  },
  {
    label: "Status Nilai Masuk",
    value: "12/15",
    unit: "Mapel Lengkap",
    icon: BookCheck,
    color: "text-amber-600 bg-amber-500/10",
    detail: "3 guru belum menginput",
  },
  {
    label: "Status Rapor",
    value: "5/32",
    unit: "Siap Cetak",
    icon: FileCheck2,
    color: "text-violet-600 bg-violet-500/10",
    detail: "27 masih proses verifikasi",
  },
];

const ALERTS = [
  {
    id: 1,
    type: "warning" as const,
    message: "Guru Matematika belum menginput nilai UAS.",
    action: "Hubungi Guru",
  },
  {
    id: 2,
    type: "danger" as const,
    message: "3 Siswa memiliki Alpa > 3 hari bulan ini.",
    action: "Lihat Detail",
  },
  {
    id: 3,
    type: "info" as const,
    message: "Batas akhir input nilai sikap: 20 Feb 2026.",
    action: "Input Sekarang",
  },
];

/* ═══════════════════════════════════════════
   Page Component
   ═══════════════════════════════════════════ */

export default function WaliKelasDashboard() {
  return (
    <div className="flex flex-col gap-6">
      {/* ═══ BREADCRUMB ═══ */}
      <CustomBreadcrumb homePath="/wali-kelas" items={[
        { label: "Dashboard" },
      ]} />

      {/* ═══ HEADER ═══ */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Selamat Datang, Wali Kelas {CLASS_INFO.className}
        </h1>
        <p className="text-sm text-muted-foreground">
          {CLASS_INFO.waliKelas} • Semester {CLASS_INFO.semester}
        </p>
      </div>

      {/* ═══ STAT CARDS ═══ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      {stat.label}
                    </p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-bold tracking-tight">{stat.value}</span>
                      {stat.unit && (
                        <span className="text-xs text-muted-foreground">{stat.unit}</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{stat.detail}</p>
                  </div>
                  <div className={cn("flex size-10 items-center justify-center rounded-lg shrink-0", stat.color)}>
                    <Icon className="size-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ═══ ALERTS ═══ */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Peringatan & Pengingat
        </h2>
        <div className="space-y-2">
          {ALERTS.map((alert) => {
            const isWarning = alert.type === "warning";
            const isDanger = alert.type === "danger";
            return (
              <div
                key={alert.id}
                className={cn(
                  "flex items-center gap-4 rounded-lg border p-4 transition-colors",
                  isDanger && "border-rose-200 bg-rose-50/50",
                  isWarning && "border-amber-200 bg-amber-50/50",
                  !isDanger && !isWarning && "border-blue-200 bg-blue-50/50",
                )}
              >
                <div className={cn(
                  "flex size-9 items-center justify-center rounded-full shrink-0",
                  isDanger && "bg-rose-100 text-rose-600",
                  isWarning && "bg-amber-100 text-amber-600",
                  !isDanger && !isWarning && "bg-blue-100 text-blue-600",
                )}>
                  <AlertTriangle className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-sm font-medium",
                    isDanger && "text-rose-800",
                    isWarning && "text-amber-800",
                    !isDanger && !isWarning && "text-blue-800",
                  )}>
                    Perhatian
                  </p>
                  <p className={cn(
                    "text-sm",
                    isDanger && "text-rose-700",
                    isWarning && "text-amber-700",
                    !isDanger && !isWarning && "text-blue-700",
                  )}>
                    {alert.message}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className={cn(
                    "shrink-0 gap-1.5",
                    isDanger && "border-rose-300 text-rose-700 hover:bg-rose-100",
                    isWarning && "border-amber-300 text-amber-700 hover:bg-amber-100",
                    !isDanger && !isWarning && "border-blue-300 text-blue-700 hover:bg-blue-100",
                  )}
                >
                  {alert.action}
                  <ChevronRight className="size-3.5" />
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══ QUICK ACTIONS ═══ */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Aksi Cepat
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "Input Sikap & Catatan", desc: "Nilai sikap dan catatan wali kelas", href: "/wali-kelas/input-rapor" },
            { label: "Lihat Leger Kelas", desc: "Rekap nilai semua mata pelajaran", href: "/wali-kelas/leger" },
            { label: "Cetak Rapor", desc: "Generate dan unduh rapor siswa", href: "/wali-kelas/rapor" },
          ].map((action) => (
            <Card
              key={action.label}
              className="hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group"
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium group-hover:text-primary transition-colors">{action.label}</p>
                  <p className="text-xs text-muted-foreground">{action.desc}</p>
                </div>
                <ChevronRight className="size-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

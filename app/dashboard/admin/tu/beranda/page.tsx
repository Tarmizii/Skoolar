"use client";

import {
  Users,
  GraduationCap,
  BookOpen,
  Activity,
  Megaphone,
  Clock,
  AlertCircle,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// ── Mock data ──────────────────────────────────────────────────────
const STATS = [
  {
    label: "Total Siswa",
    value: "1.240",
    change: "+12 bulan ini",
    icon: Users,
    color: "bg-blue-500/10 text-blue-600",
    iconColor: "text-blue-600",
  },
  {
    label: "Total Guru & Tendik",
    value: "54",
    change: "+2 bulan ini",
    icon: GraduationCap,
    color: "bg-violet-500/10 text-violet-600",
    iconColor: "text-violet-600",
  },
  {
    label: "Rombel Aktif",
    value: "32",
    change: "Kelas aktif",
    icon: BookOpen,
    color: "bg-amber-500/10 text-amber-600",
    iconColor: "text-amber-600",
  },
  {
    label: "Kehadiran Hari Ini",
    value: "94%",
    change: "1.166 dari 1.240 siswa",
    icon: Activity,
    color: "bg-emerald-500/10 text-emerald-600",
    iconColor: "text-emerald-600",
    isHighlight: true,
  },
];

const CHART_DATA = [
  { hari: "Sen", hadir: 92 },
  { hari: "Sel", hadir: 88 },
  { hari: "Rab", hadir: 95 },
  { hari: "Kam", hadir: 91 },
  { hari: "Jum", hadir: 87 },
  { hari: "Sab", hadir: 94 },
  { hari: "Min", hadir: 0 },
];

const ANNOUNCEMENTS = [
  {
    id: 1,
    title: "Rapat Wali Murid Semester Genap",
    date: "10 Feb 2026",
    category: "Rapat",
    categoryColor: "bg-blue-500/10 text-blue-600 border-0",
  },
  {
    id: 2,
    title: "Libur Awal Puasa — 28 Februari 2026",
    date: "08 Feb 2026",
    category: "Libur",
    categoryColor: "bg-amber-500/10 text-amber-600 border-0",
  },
  {
    id: 3,
    title: "Jadwal UTS Semester Genap 2025/2026",
    date: "05 Feb 2026",
    category: "Akademik",
    categoryColor: "bg-violet-500/10 text-violet-600 border-0",
  },
];

const ACTIVE_CLASSES = [
  {
    kelas: "X-MIPA-1",
    mapel: "Matematika Wajib",
    guru: "Rina Fitriani, S.Pd.",
    jam: "07:00 - 08:30",
  },
  {
    kelas: "XI-SOS-1",
    mapel: "Sosiologi",
    guru: "Drs. Supriyadi, M.Pd.",
    jam: "07:00 - 08:30",
  },
  {
    kelas: "XII-MIPA-1",
    mapel: "Fisika",
    guru: "Pak Hendra, S.Pd.",
    jam: "07:00 - 08:30",
  },
];

const RECENT_ACTIVITY = [
  {
    id: 1,
    text: "Bu Siti input nilai UTS Bahasa Inggris",
    time: "5 menit lalu",
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
  {
    id: 2,
    text: "Admin menambah siswa baru: Andi Prasetyo",
    time: "15 menit lalu",
    icon: Users,
    color: "text-blue-500",
  },
  {
    id: 3,
    text: "Jadwal Kelas XII-MIPA-1 diperbarui",
    time: "1 jam lalu",
    icon: CalendarDays,
    color: "text-violet-500",
  },
  {
    id: 4,
    text: "Pengumuman baru: Libur Awal Puasa",
    time: "2 jam lalu",
    icon: Megaphone,
    color: "text-amber-500",
  },
  {
    id: 5,
    text: "Presensi X-IPS-1 disimpan oleh Wali Kelas",
    time: "3 jam lalu",
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
];

// ── Helpers ────────────────────────────────────────────────────────
function getInitials(name: string) {
  return name
    .split(" ")
    .filter((w) => !w.endsWith(".") || w.length > 4)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function getTodayIndo() {
  return new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ════════════════════════════════════════════════════════════════════
// ── MAIN COMPONENT ─────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
export default function DashboardHome() {
  return (
    <div className="grid gap-6">
      {/* ── Breadcrumb ──────────────────────────────── */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">
              Beranda
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dashboard</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Header ─────────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Selamat Datang, <span className="text-primary">Admin Tata Usaha</span>.
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {getTodayIndo()}
          </p>
        </div>
        <Button className="h-9 gap-1.5 font-semibold">
          <Megaphone className="size-4" />
          Buat Pengumuman Baru
        </Button>
      </div>

      {/* ── Stats Cards ────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-4 pt-0">
                <div
                  className={`flex size-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon className={`size-5 ${stat.iconColor}`} />
                </div>
                <div className="flex-1">
                  <p
                    className={`text-2xl font-bold ${
                      stat.isHighlight ? "text-emerald-600" : ""
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
              <div className="px-6 pb-4 -mt-2">
                <p className="text-[0.65rem] text-muted-foreground">
                  {stat.change}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* ── Main Content Grid ─────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* ── Left Column (2/3) ────────────────────── */}
        <div className="lg:col-span-2 grid gap-6">
          {/* ── Chart ──────────────────────────────── */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Statistik Kehadiran 7 Hari Terakhir
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Persentase kehadiran siswa harian (%)
              </p>
            </CardHeader>
            <CardContent>
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={CHART_DATA}
                    margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="hsl(var(--border))"
                    />
                    <XAxis
                      dataKey="hari"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis
                      domain={[0, 100]}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12 }}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid hsl(var(--border))",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                        fontSize: "12px",
                      }}
                      formatter={(value) => [`${value}%`, "Kehadiran"]}
                    />
                    <Bar
                      dataKey="hadir"
                      fill="hsl(var(--primary))"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* ── Announcements ──────────────────────── */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold">
                  Pengumuman Sekolah
                </CardTitle>
                <Button variant="ghost" size="sm" className="h-7 text-xs">
                  Lihat Semua
                </Button>
              </div>
            </CardHeader>
            <CardContent className="grid gap-3 pt-0">
              {ANNOUNCEMENTS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="flex size-9 items-center justify-center rounded-lg bg-muted shrink-0 mt-0.5">
                    <AlertCircle className="size-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-tight">
                      {item.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <Badge className={item.categoryColor}>
                        {item.category}
                      </Badge>
                      <span className="text-[0.65rem] text-muted-foreground">
                        {item.date}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* ── Right Column (1/3) ───────────────────── */}
        <div className="grid gap-6 content-start">
          {/* ── Active Classes ─────────────────────── */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Clock className="size-4 text-primary" />
                Kelas Aktif Sekarang
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 pt-0">
              {ACTIVE_CLASSES.map((cls) => (
                <div
                  key={cls.kelas}
                  className="flex items-center gap-3 rounded-lg border border-border p-3"
                >
                  <Avatar size="sm">
                    <AvatarFallback className="text-[0.6rem]">
                      {getInitials(cls.guru)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-tight">
                      {cls.kelas}: {cls.mapel}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {cls.guru}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[0.6rem] shrink-0"
                  >
                    {cls.jam}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* ── Recent Activity ─────────────────────── */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold">
                Aktivitas Terbaru
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />

                <div className="grid gap-4">
                  {RECENT_ACTIVITY.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.id}
                        className="flex items-start gap-3 relative"
                      >
                        <div className="flex size-6 items-center justify-center rounded-full bg-background border border-border shrink-0 z-10">
                          <Icon className={`size-3 ${item.color}`} />
                        </div>
                        <div className="flex-1 min-w-0 -mt-0.5">
                          <p className="text-xs leading-snug">{item.text}</p>
                          <p className="text-[0.6rem] text-muted-foreground mt-0.5">
                            {item.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

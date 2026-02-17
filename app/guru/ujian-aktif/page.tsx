"use client";

import { useState, useEffect } from "react";
import {
  Clock,
  Users,
  CheckCircle2,
  Wifi,
  WifiOff,
  Monitor,
  AlertTriangle,
  Shield,
  BarChart3,
  Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// ── Types ──────────────────────────────────────────────────────────

type StudentStatus = "online" | "offline" | "submitted";

interface ExamStudent {
  id: string;
  name: string;
  initials: string;
  answeredCount: number;
  totalQuestions: number;
  status: StudentStatus;
  lastActive: string;
}

// ── Mock Data ──────────────────────────────────────────────────────

const EXAM_INFO = {
  title: "Ujian Akhir Semester — Matematika Wajib",
  className: "X-MIPA-1",
  totalQuestions: 40,
  duration: 120, // minutes
  startedAt: "08:30",
};

// Initial remaining seconds for demo: 1h 14m 33s
const INITIAL_REMAINING = 1 * 3600 + 14 * 60 + 33;

const STUDENTS: ExamStudent[] = [
  { id: "S001", name: "Andi Prasetyo", initials: "AP", answeredCount: 40, totalQuestions: 40, status: "submitted", lastActive: "09:15" },
  { id: "S002", name: "Bunga Citra Lestari", initials: "BC", answeredCount: 32, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S003", name: "Cahya Dewi Pertiwi", initials: "CD", answeredCount: 28, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S004", name: "Dimas Arya Nugraha", initials: "DA", answeredCount: 18, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S005", name: "Eka Putri Rahayu", initials: "EP", answeredCount: 35, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S006", name: "Farhan Rizky Maulana", initials: "FR", answeredCount: 12, totalQuestions: 40, status: "offline", lastActive: "09:02" },
  { id: "S007", name: "Gita Nirmala Sari", initials: "GN", answeredCount: 40, totalQuestions: 40, status: "submitted", lastActive: "09:22" },
  { id: "S008", name: "Hadi Kusuma Wijaya", initials: "HK", answeredCount: 25, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S009", name: "Indah Permata Sari", initials: "IP", answeredCount: 30, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S010", name: "Joko Susilo Prabowo", initials: "JS", answeredCount: 22, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S011", name: "Kartika Sari Dewi", initials: "KS", answeredCount: 38, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S012", name: "Lukman Hakim", initials: "LH", answeredCount: 5, totalQuestions: 40, status: "offline", lastActive: "08:55" },
  { id: "S013", name: "Maya Anggraini", initials: "MA", answeredCount: 40, totalQuestions: 40, status: "submitted", lastActive: "09:10" },
  { id: "S014", name: "Nadia Putri", initials: "NP", answeredCount: 33, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S015", name: "Oscar Firmansyah", initials: "OF", answeredCount: 15, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
  { id: "S016", name: "Putri Ayu Lestari", initials: "PA", answeredCount: 27, totalQuestions: 40, status: "online", lastActive: "Sekarang" },
];

// ── Helpers ────────────────────────────────────────────────────────

function formatTime(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return {
    hours: String(h).padStart(2, "0"),
    minutes: String(m).padStart(2, "0"),
    seconds: String(s).padStart(2, "0"),
  };
}

function getStatusConfig(status: StudentStatus) {
  switch (status) {
    case "online":
      return {
        dot: "bg-emerald-500",
        ring: "ring-emerald-500/20",
        label: "Online",
        icon: Wifi,
        badgeClass: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
      };
    case "offline":
      return {
        dot: "bg-gray-400",
        ring: "ring-gray-400/20",
        label: "Offline",
        icon: WifiOff,
        badgeClass: "bg-gray-100 text-gray-600 hover:bg-gray-100",
      };
    case "submitted":
      return {
        dot: "bg-blue-500",
        ring: "ring-blue-500/20",
        label: "Selesai",
        icon: CheckCircle2,
        badgeClass: "bg-blue-100 text-blue-700 hover:bg-blue-100",
      };
  }
}

// ════════════════════════════════════════════════════════════════════
// ── STUDENT CARD ───────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function StudentCard({ student }: { student: ExamStudent }) {
  const progress = Math.round(
    (student.answeredCount / student.totalQuestions) * 100
  );
  const config = getStatusConfig(student.status);
  const StatusIcon = config.icon;
  const isSubmitted = student.status === "submitted";
  const isOffline = student.status === "offline";

  return (
    <Card
      className={cn(
        "transition-all overflow-hidden",
        isSubmitted && "bg-blue-50/50 border-blue-200/50",
        isOffline && "opacity-60"
      )}
    >
      <CardContent className="p-4 space-y-3">
        {/* Header: Avatar + Name + Status */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Avatar with status dot */}
            <div className="relative shrink-0">
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-full text-xs font-bold",
                  isSubmitted
                    ? "bg-blue-100 text-blue-700"
                    : isOffline
                      ? "bg-gray-100 text-gray-500"
                      : "bg-primary/10 text-primary"
                )}
              >
                {isSubmitted ? (
                  <CheckCircle2 className="size-5" />
                ) : (
                  student.initials
                )}
              </div>
              {/* Status dot */}
              <span
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background ring-2",
                  config.dot,
                  config.ring
                )}
              />
            </div>

            <div className="min-w-0">
              <p className="font-medium text-sm leading-tight truncate">
                {student.name}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <StatusIcon className="size-3 text-muted-foreground" />
                <span className="text-[0.65rem] text-muted-foreground">
                  {config.label}
                  {!isSubmitted && ` • ${student.lastActive}`}
                </span>
              </div>
            </div>
          </div>

          {/* Progress percentage */}
          <span
            className={cn(
              "text-lg font-bold tabular-nums shrink-0",
              isSubmitted
                ? "text-blue-600"
                : progress >= 75
                  ? "text-emerald-600"
                  : progress >= 40
                    ? "text-amber-600"
                    : "text-rose-600"
            )}
          >
            {progress}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                isSubmitted
                  ? "bg-blue-500"
                  : progress >= 75
                    ? "bg-emerald-500"
                    : progress >= 40
                      ? "bg-amber-500"
                      : "bg-rose-500"
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[0.6rem] text-muted-foreground">
            <span>
              {student.answeredCount}/{student.totalQuestions} soal
            </span>
            {isSubmitted && (
              <span className="text-blue-600 font-medium">Dikumpulkan</span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── MAIN PAGE ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

export default function ActiveExamPage() {
  const [remaining, setRemaining] = useState(INITIAL_REMAINING);

  // Live countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const time = formatTime(remaining);
  const isLowTime = remaining < 15 * 60; // under 15 min

  // Stats
  const onlineCount = STUDENTS.filter((s) => s.status === "online").length;
  const offlineCount = STUDENTS.filter((s) => s.status === "offline").length;
  const submittedCount = STUDENTS.filter((s) => s.status === "submitted").length;
  const avgProgress = Math.round(
    STUDENTS.reduce(
      (acc, s) => acc + (s.answeredCount / s.totalQuestions) * 100,
      0
    ) / STUDENTS.length
  );

  return (
    <div className="flex flex-col gap-5">
      {/* ── Page Header ─────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Monitor className="size-6 text-primary" />
            Monitoring Ujian
          </h1>
          <p className="text-sm text-muted-foreground">
            Pantau aktivitas siswa secara real-time.
          </p>
        </div>
        <Button variant="destructive" size="sm" className="gap-1.5">
          <AlertTriangle className="size-4" />
          Akhiri Ujian
        </Button>
      </div>

      {/* ── Active Session Card ─────────────────────── */}
      <Card className="border-primary/30 bg-gradient-to-r from-primary/5 via-background to-primary/5 overflow-hidden">
        <CardContent className="p-5 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            {/* Left: Exam Info */}
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary text-primary-foreground gap-1 animate-pulse">
                  <span className="relative flex size-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-75" />
                    <span className="relative inline-flex rounded-full size-2 bg-primary-foreground" />
                  </span>
                  Sedang Berlangsung
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {EXAM_INFO.className}
                </Badge>
              </div>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                {EXAM_INFO.title}
              </h2>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" />
                  Mulai {EXAM_INFO.startedAt}
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="size-3.5" />
                  {EXAM_INFO.totalQuestions} Soal
                </span>
                <span className="flex items-center gap-1">
                  <Users className="size-3.5" />
                  {STUDENTS.length} Peserta
                </span>
              </div>
            </div>

            {/* Right: Timer */}
            <div className="text-center md:text-right shrink-0">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                Sisa Waktu
              </p>
              <div
                className={cn(
                  "flex items-center gap-1 font-mono text-4xl md:text-5xl font-bold tabular-nums",
                  isLowTime ? "text-rose-600" : "text-foreground"
                )}
              >
                <span className="bg-muted/80 rounded-lg px-3 py-2">
                  {time.hours}
                </span>
                <span className={cn("text-2xl", isLowTime && "animate-pulse")}>
                  :
                </span>
                <span className="bg-muted/80 rounded-lg px-3 py-2">
                  {time.minutes}
                </span>
                <span className={cn("text-2xl", isLowTime && "animate-pulse")}>
                  :
                </span>
                <span className="bg-muted/80 rounded-lg px-3 py-2">
                  {time.seconds}
                </span>
              </div>
              {isLowTime && (
                <p className="text-xs text-rose-500 mt-1 font-medium">
                  ⚠ Waktu hampir habis!
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Summary Stats ───────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10">
              <Wifi className="size-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">{onlineCount}</p>
              <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider">
                Online
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-gray-500/10">
              <WifiOff className="size-5 text-gray-500" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">{offlineCount}</p>
              <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider">
                Offline
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-500/10">
              <CheckCircle2 className="size-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">
                {submittedCount}
              </p>
              <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider">
                Selesai
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <BarChart3 className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">{avgProgress}%</p>
              <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider">
                Rata-rata
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Section Header ──────────────────────────── */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold flex items-center gap-2">
          <Eye className="size-4 text-muted-foreground" />
          Progress Peserta
        </h3>
        <p className="text-xs text-muted-foreground">
          {submittedCount}/{STUDENTS.length} telah mengumpulkan
        </p>
      </div>

      {/* ── Student Progress Grid ───────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {STUDENTS.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}

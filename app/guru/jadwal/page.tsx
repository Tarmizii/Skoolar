"use client";

import { useState } from "react";
import {
  MapPin,
  BookOpen,
  Users,
  Clock,
  CheckCircle2,
  ChevronRight,
  CalendarDays,
} from "lucide-react";
import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ── Types ──────────────────────────────────────────────────────────

type SessionStatus = "past" | "active" | "upcoming";

interface ScheduleSession {
  id: string;
  time: string;
  endTime: string;
  subject: string;
  className: string;
  room: string;
  topic: string;
  studentCount: number;
  status: SessionStatus;
}

// ── Mock Data ──────────────────────────────────────────────────────

const TODAY_SCHEDULE: ScheduleSession[] = [
  {
    id: "1",
    time: "07:00",
    endTime: "08:30",
    subject: "Matematika Wajib",
    className: "X-MIPA-1",
    room: "Ruang 201",
    topic: "Persamaan Kuadrat",
    studentCount: 32,
    status: "past",
  },
  {
    id: "2",
    time: "08:30",
    endTime: "10:00",
    subject: "Matematika Peminatan",
    className: "XI-MIPA-2",
    room: "Ruang 305",
    topic: "Aljabar Linear & Matriks",
    studentCount: 28,
    status: "active",
  },
  {
    id: "3",
    time: "10:15",
    endTime: "11:45",
    subject: "Matematika Wajib",
    className: "X-MIPA-3",
    room: "Ruang 102",
    topic: "Fungsi Logaritma",
    studentCount: 30,
    status: "upcoming",
  },
  {
    id: "4",
    time: "12:30",
    endTime: "14:00",
    subject: "Matematika Peminatan",
    className: "XII-MIPA-1",
    room: "Ruang 401",
    topic: "Limit Fungsi Trigonometri",
    studentCount: 26,
    status: "upcoming",
  },
  {
    id: "5",
    time: "14:00",
    endTime: "15:30",
    subject: "Matematika Wajib",
    className: "X-IPS-1",
    room: "Ruang 203",
    topic: "Statistika Dasar",
    studentCount: 34,
    status: "upcoming",
  },
];

const TOMORROW_SCHEDULE: ScheduleSession[] = [
  {
    id: "t1",
    time: "07:00",
    endTime: "08:30",
    subject: "Matematika Peminatan",
    className: "XI-MIPA-1",
    room: "Ruang 301",
    topic: "Transformasi Geometri",
    studentCount: 30,
    status: "upcoming",
  },
  {
    id: "t2",
    time: "08:30",
    endTime: "10:00",
    subject: "Matematika Wajib",
    className: "X-MIPA-2",
    room: "Ruang 202",
    topic: "Trigonometri Dasar",
    studentCount: 32,
    status: "upcoming",
  },
  {
    id: "t3",
    time: "10:15",
    endTime: "11:45",
    subject: "Matematika Wajib",
    className: "X-MIPA-1",
    room: "Ruang 201",
    topic: "Latihan Persamaan Kuadrat",
    studentCount: 32,
    status: "upcoming",
  },
];

// ── Status Config ──────────────────────────────────────────────────

function getStatusBadge(status: SessionStatus) {
  switch (status) {
    case "past":
      return (
        <Badge
          variant="secondary"
          className="bg-muted text-muted-foreground border-0 text-[0.7rem] gap-1"
        >
          <CheckCircle2 className="size-3" />
          Selesai
        </Badge>
      );
    case "active":
      return (
        <Badge className="bg-primary text-primary-foreground border-0 text-[0.7rem] gap-1 animate-pulse">
          <span className="relative flex size-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-75" />
            <span className="relative inline-flex rounded-full size-2 bg-primary-foreground" />
          </span>
          Sedang Berlangsung
        </Badge>
      );
    case "upcoming":
      return (
        <Badge
          variant="outline"
          className="text-[0.7rem] gap-1 text-muted-foreground"
        >
          <Clock className="size-3" />
          Akan Datang
        </Badge>
      );
  }
}

// ════════════════════════════════════════════════════════════════════
// ── TIMELINE CARD ──────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function TimelineCard({ session }: { session: ScheduleSession }) {
  const isPast = session.status === "past";
  const isActive = session.status === "active";

  return (
    <div className="relative flex gap-4 md:gap-6">
      {/* ── Time Column ─────────────────────────────── */}
      <div
        className={cn(
          "flex flex-col items-end pt-4 w-16 md:w-20 shrink-0",
          isPast && "opacity-40"
        )}
      >
        <span className="text-lg md:text-xl font-bold tabular-nums leading-none">
          {session.time}
        </span>
        <span className="text-[0.65rem] text-muted-foreground mt-0.5">
          {session.endTime}
        </span>
      </div>

      {/* ── Timeline Line + Dot ─────────────────────── */}
      <div className="relative flex flex-col items-center">
        {/* Dot */}
        <div
          className={cn(
            "relative z-10 mt-5 flex size-3.5 items-center justify-center rounded-full border-2 shrink-0",
            isPast && "bg-muted border-muted-foreground/30",
            isActive && "bg-primary border-primary shadow-[0_0_0_4px] shadow-primary/20",
            !isPast && !isActive && "bg-background border-border"
          )}
        >
          {isActive && (
            <span className="absolute inline-flex size-full rounded-full bg-primary opacity-40 animate-ping" />
          )}
        </div>

        {/* Vertical line */}
        <div className="w-px flex-1 bg-border" />
      </div>

      {/* ── Card Column ─────────────────────────────── */}
      <div className="flex-1 pb-8">
        <Card
          className={cn(
            "transition-all duration-300 overflow-hidden",
            isPast && "opacity-50 bg-muted/30 border-muted",
            isActive &&
              "border-primary/50 shadow-lg shadow-primary/10 ring-1 ring-primary/20",
            !isPast && !isActive && "hover:shadow-md hover:border-border/80"
          )}
        >
          <CardContent className="p-4 md:p-5">
            {/* Top row: Subject + Badge */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="space-y-1">
                <h3
                  className={cn(
                    "font-semibold text-base md:text-lg leading-tight",
                    isPast && "text-muted-foreground"
                  )}
                >
                  {session.subject}
                </h3>
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={cn(
                      "flex items-center gap-1 text-xs",
                      isPast
                        ? "text-muted-foreground/70"
                        : "text-muted-foreground"
                    )}
                  >
                    <Users className="size-3" />
                    {session.className}
                  </span>
                  <span className="text-border">•</span>
                  <span
                    className={cn(
                      "flex items-center gap-1 text-xs",
                      isPast
                        ? "text-muted-foreground/70"
                        : "text-muted-foreground"
                    )}
                  >
                    <MapPin className="size-3" />
                    {session.room}
                  </span>
                  <span className="text-border">•</span>
                  <span
                    className={cn(
                      "text-xs",
                      isPast
                        ? "text-muted-foreground/70"
                        : "text-muted-foreground"
                    )}
                  >
                    {session.studentCount} siswa
                  </span>
                </div>
              </div>
              {getStatusBadge(session.status)}
            </div>

            {/* Topic */}
            <div
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                isPast
                  ? "bg-muted/50 text-muted-foreground/70"
                  : isActive
                    ? "bg-primary/5 text-primary border border-primary/10"
                    : "bg-muted/50 text-foreground"
              )}
            >
              <BookOpen className="size-3.5 shrink-0" />
              <span>
                Topik:{" "}
                <span className="font-medium">{session.topic}</span>
              </span>
            </div>

            {/* Action Button (Active only) */}
            {isActive && (
              <div className="mt-4 flex items-center gap-3">
                <Button size="sm" className="gap-2">
                  Masuk Kelas / Absensi
                  <ChevronRight className="size-4" />
                </Button>
                <span className="text-xs text-muted-foreground">
                  Sesi sedang berjalan
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── MAIN PAGE ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

export default function TeacherSchedulePage() {
  const [activeDay, setActiveDay] = useState<"today" | "tomorrow">("today");

  const schedule =
    activeDay === "today" ? TODAY_SCHEDULE : TOMORROW_SCHEDULE;

  const totalClasses = schedule.length;
  const completedClasses = schedule.filter((s) => s.status === "past").length;

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {/* ── Page Header ─────────────────────────────── */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <CalendarDays className="size-6 text-primary" />
          Jadwal Mengajar
        </h1>
        <p className="text-muted-foreground text-sm">
          {activeDay === "today"
            ? `${completedClasses} dari ${totalClasses} sesi telah selesai hari ini.`
            : `${totalClasses} sesi terjadwal untuk besok.`}
        </p>
      </div>

      {/* ── Day Tabs ────────────────────────────────── */}
      <Tabs
        value={activeDay}
        onValueChange={(v) => setActiveDay(v as "today" | "tomorrow")}
      >
        <TabsList className="w-fit">
          <TabsTrigger value="today" className="gap-1.5 px-4">
            <Clock className="size-3.5" />
            Hari Ini
          </TabsTrigger>
          <TabsTrigger value="tomorrow" className="gap-1.5 px-4">
            <CalendarDays className="size-3.5" />
            Besok
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* ── Timeline ────────────────────────────────── */}
      <div className="relative">
        {schedule.map((session, index) => (
          <div key={session.id}>
            {/* Break indicator between morning and afternoon */}
            {index > 0 &&
              session.time === "12:30" &&
              schedule[index - 1].time !== "12:30" && (
                <div className="relative flex gap-4 md:gap-6 py-2">
                  <div className="w-16 md:w-20 shrink-0" />
                  <div className="relative flex flex-col items-center">
                    <div className="w-px h-full bg-border" />
                  </div>
                  <div className="flex-1 flex items-center gap-3 py-2">
                    <div className="h-px flex-1 bg-border" />
                    <span className="text-xs text-muted-foreground font-medium px-2">
                      🕐 Istirahat Siang
                    </span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                </div>
              )}
            <TimelineCard session={session} />
          </div>
        ))}

        {/* End dot */}
        <div className="relative flex gap-4 md:gap-6">
          <div className="w-16 md:w-20 shrink-0" />
          <div className="flex items-center justify-center">
            <div className="size-2 rounded-full bg-border" />
          </div>
        </div>
      </div>
    </div>
  );
}

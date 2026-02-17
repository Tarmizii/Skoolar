"use client";
import { useState } from "react";
import {
  BookOpen, Clock, Users, CheckCircle2,
  Save, Pencil, UserCheck, Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";

/* ═══════════════════════════════════════════
   Types & Constants
   ═══════════════════════════════════════════ */

type AttendanceStatus = "H" | "S" | "I" | "A";

interface StudentAttendance {
  id: string;
  name: string;
  nis: string;
  status: AttendanceStatus;
}

const STATUS_CFG: Record<AttendanceStatus, { label: string; fullLabel: string; bg: string; ring: string; text: string }> = {
  H: { label: "H", fullLabel: "Hadir", bg: "bg-emerald-600", ring: "ring-emerald-300", text: "text-white" },
  S: { label: "S", fullLabel: "Sakit", bg: "bg-sky-600", ring: "ring-sky-300", text: "text-white" },
  I: { label: "I", fullLabel: "Izin", bg: "bg-amber-500", ring: "ring-amber-300", text: "text-white" },
  A: { label: "A", fullLabel: "Alpa", bg: "bg-rose-600", ring: "ring-rose-300", text: "text-white" },
};

const STATUSES: AttendanceStatus[] = ["H", "S", "I", "A"];

/* ═══════════════════════════════════════════
   Mock Data
   ═══════════════════════════════════════════ */

const SESSION_INFO = {
  subject: "Matematika Peminatan",
  className: "XI-MIPA-2",
  time: "08:30 - 10:00",
  topic: "Aljabar Linear & Matriks",
  date: "13 Feb 2026",
};

function buildMockStudents(): StudentAttendance[] {
  const names = [
    "Andi Prasetyo", "Bunga Citra Lestari", "Cahya Dewi Pertiwi",
    "Dimas Arya Nugraha", "Eka Putri Rahayu", "Farhan Rizky Maulana",
    "Gita Nirmala Sari", "Hadi Kusuma Wijaya", "Indah Permata Sari",
    "Joko Susilo Prabowo", "Kevin Aditya Putra", "Lina Marlina",
    "Muhammad Faisal", "Nadia Safitri", "Oscar Ramadhan",
    "Putri Anggraini", "Qori Amelia", "Rizal Firmansyah",
    "Siti Nurhaliza", "Taufik Hidayat", "Umi Kalsum",
    "Vina Panduwinata", "Wahyu Setiawan", "Xena Gabriella",
    "Yoga Pratama", "Zahra Aulia", "Bayu Segara", "Cinta Pertiwi",
  ];

  return names.map((name, i) => ({
    id: `STD-${String(i + 1).padStart(3, "0")}`,
    name,
    nis: `1124${String(i + 1).padStart(3, "0")}`,
    status: "H" as AttendanceStatus,
  }));
}

/* ═══════════════════════════════════════════
   Attendance Toggle Button
   ═══════════════════════════════════════════ */

function AttendanceToggle({
  status,
  currentValue,
  onChange,
}: {
  status: AttendanceStatus;
  currentValue: AttendanceStatus;
  onChange: (s: AttendanceStatus) => void;
}) {
  const cfg = STATUS_CFG[status];
  const isActive = currentValue === status;

  return (
    <button
      type="button"
      onClick={() => onChange(status)}
      className={cn(
        "flex items-center justify-center size-11 rounded-lg font-bold text-sm transition-all",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        isActive
          ? `${cfg.bg} ${cfg.text} ${cfg.ring} shadow-md scale-105`
          : "bg-muted/60 text-muted-foreground hover:bg-muted border border-transparent hover:border-muted-foreground/20"
      )}
      title={cfg.fullLabel}
    >
      {cfg.label}
    </button>
  );
}

/* ═══════════════════════════════════════════
   Main Page
   ═══════════════════════════════════════════ */

export default function ClassSessionPage() {
  const [students, setStudents] = useState<StudentAttendance[]>(() => buildMockStudents());
  const [journal, setJournal] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const updateStatus = (id: string, status: AttendanceStatus) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  };

  const markAllPresent = () => {
    setStudents((prev) => prev.map((s) => ({ ...s, status: "H" as AttendanceStatus })));
    toast.success("Semua siswa ditandai Hadir.");
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsSaving(false);
    toast.success("Sesi berhasil disimpan!", {
      description: `Presensi ${SESSION_INFO.className} dan jurnal mengajar telah tersimpan.`,
    });
  };

  /* Stats */
  const counts = STATUSES.reduce<Record<AttendanceStatus, number>>((acc, s) => {
    acc[s] = students.filter((st) => st.status === s).length;
    return acc;
  }, { H: 0, S: 0, I: 0, A: 0 });

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      {/* ═══ BREADCRUMB ═══ */}
      <CustomBreadcrumb homePath="/guru" items={[
        { label: "Akademik" },
        { label: "Jadwal", href: "/guru/jadwal" },
        { label: "Sesi Kelas" },
      ]} />

      {/* ═══ HEADER ═══ */}
      <div className="space-y-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <UserCheck className="size-6 text-primary" />
            Sesi Pembelajaran Aktif
          </h1>
          <p className="text-sm text-muted-foreground">
            {SESSION_INFO.subject} • {SESSION_INFO.className}
          </p>
        </div>

        {/* Session info card */}
        <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-background">
          <CardContent className="p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="space-y-1">
                <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                  <BookOpen className="size-3" />Mata Pelajaran
                </p>
                <p className="text-sm font-semibold">{SESSION_INFO.subject}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                  <Users className="size-3" />Kelas
                </p>
                <p className="text-sm font-semibold">{SESSION_INFO.className}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                  <Clock className="size-3" />Waktu
                </p>
                <p className="text-sm font-semibold">{SESSION_INFO.time}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                  <Calendar className="size-3" />Tanggal
                </p>
                <p className="text-sm font-semibold">{SESSION_INFO.date}</p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-primary/10">
              <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider flex items-center gap-1 mb-1">
                <Pencil className="size-3" />Topik Hari Ini
              </p>
              <p className="text-sm font-medium">{SESSION_INFO.topic}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ═══ JURNAL MENGAJAR ═══ */}
      <Card>
        <CardContent className="p-5 space-y-3">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Pencil className="size-4 text-primary" />
            Catatan Pembelajaran (Jurnal)
          </h3>
          <Textarea
            placeholder="Apa yang dibahas hari ini? Ada catatan khusus? (misal: siswa X tidak bawa buku, topik dilanjutkan minggu depan, dll.)"
            rows={4}
            value={journal}
            onChange={(e) => setJournal(e.target.value)}
            className="resize-none"
          />
          <p className="text-[0.65rem] text-muted-foreground">
            Catatan ini akan tersimpan ke rekap jurnal harian.
          </p>
        </CardContent>
      </Card>

      {/* ═══ PRESENSI SISWA ═══ */}
      <Card>
        <CardContent className="p-5 space-y-4">
          {/* Header & Quick Action */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Users className="size-4 text-primary" />
                Presensi Siswa
                <Badge variant="secondary" className="text-[0.6rem]">{students.length} Siswa</Badge>
              </h3>
              <div className="flex items-center gap-3 mt-2 text-xs">
                {STATUSES.map((s) => {
                  const cfg = STATUS_CFG[s];
                  return (
                    <span key={s} className="flex items-center gap-1.5">
                      <span className={cn("size-2.5 rounded-full", cfg.bg)} />
                      <span className="text-muted-foreground">{cfg.fullLabel}:</span>
                      <strong>{counts[s]}</strong>
                    </span>
                  );
                })}
              </div>
            </div>
            <Button variant="outline" size="sm" className="gap-1.5" onClick={markAllPresent}>
              <CheckCircle2 className="size-4 text-emerald-600" />Tandai Semua Hadir
            </Button>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 p-2.5 rounded-lg bg-muted/40 border text-xs text-muted-foreground">
            <span className="font-medium mr-1">Keterangan:</span>
            {STATUSES.map((s) => (
              <span key={s} className="flex items-center gap-1">
                <span className={cn("size-5 rounded font-bold text-[0.6rem] flex items-center justify-center", STATUS_CFG[s].bg, STATUS_CFG[s].text)}>
                  {s}
                </span>
                {STATUS_CFG[s].fullLabel}
              </span>
            ))}
          </div>

          {/* Student list */}
          <div className="divide-y rounded-lg border overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[40px_1fr_200px] sm:grid-cols-[50px_1fr_240px] items-center px-3 py-2 bg-muted/50 text-xs font-medium text-muted-foreground">
              <span>No</span>
              <span>Nama Siswa</span>
              <span className="text-center">Status Kehadiran</span>
            </div>

            {students.map((student, idx) => (
              <div
                key={student.id}
                className={cn(
                  "grid grid-cols-[40px_1fr_200px] sm:grid-cols-[50px_1fr_240px] items-center px-3 py-2.5 transition-colors",
                  idx % 2 === 1 && "bg-muted/20",
                  student.status === "A" && "bg-rose-50/50",
                )}
              >
                {/* No */}
                <span className="text-xs text-muted-foreground font-mono">{idx + 1}</span>

                {/* Name */}
                <div>
                  <p className="text-sm font-medium leading-tight">{student.name}</p>
                  <p className="text-[0.65rem] text-muted-foreground">NIS: {student.nis}</p>
                </div>

                {/* Status toggles */}
                <div className="flex items-center justify-center gap-2">
                  {STATUSES.map((s) => (
                    <AttendanceToggle
                      key={s}
                      status={s}
                      currentValue={student.status}
                      onChange={(val) => updateStatus(student.id, val)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ═══ FOOTER ═══ */}
      <div className="flex items-center justify-between pt-2 pb-4 border-t">
        <div className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{SESSION_INFO.className}</span> •{" "}
          {SESSION_INFO.subject} • {SESSION_INFO.date} • {SESSION_INFO.time}
        </div>
        <Button className="gap-2 px-6" size="lg" onClick={handleSave} disabled={isSaving}>
          {isSaving ? (
            <><Save className="size-4 animate-spin" />Menyimpan...</>
          ) : (
            <><Save className="size-4" />Simpan &amp; Kembali</>
          )}
        </Button>
      </div>
    </div>
  );
}

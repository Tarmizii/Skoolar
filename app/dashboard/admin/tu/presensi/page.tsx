"use client";

import { useState, useMemo } from "react";
import {
  CheckCircle2,
  Thermometer,
  Clock,
  XCircle,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// ── Types ──────────────────────────────────────────────────────────
type StatusKehadiran = "H" | "S" | "I" | "A";

interface Siswa {
  id: string;
  nama: string;
  nisn: string;
}

// ── Mock students for X-MIPA-1 ─────────────────────────────────────
const STUDENTS: Siswa[] = [
  { id: "STU-001", nama: "Andi Prasetyo", nisn: "0054829102" },
  { id: "STU-002", nama: "Bunga Citra Lestari", nisn: "0054829103" },
  { id: "STU-003", nama: "Cahya Dewi Pertiwi", nisn: "0054829104" },
  { id: "STU-004", nama: "Dimas Arya Nugraha", nisn: "0054829105" },
  { id: "STU-005", nama: "Eka Putri Rahayu", nisn: "0054829106" },
  { id: "STU-006", nama: "Farhan Rizky Maulana", nisn: "0054829107" },
  { id: "STU-007", nama: "Gita Nirmala Sari", nisn: "0054829108" },
  { id: "STU-008", nama: "Hadi Wijaya Kusuma", nisn: "0054829109" },
  { id: "STU-009", nama: "Intan Permata Hati", nisn: "0054829110" },
  { id: "STU-010", nama: "Joko Susilo Prabowo", nisn: "0054829111" },
];

// ── Class options ──────────────────────────────────────────────────
const CLASS_OPTIONS = [
  { value: "X-MIPA-1", label: "X-MIPA-1" },
  { value: "X-MIPA-2", label: "X-MIPA-2" },
  { value: "X-IPS-1", label: "X-IPS-1" },
  { value: "XI-MIPA-1", label: "XI-MIPA-1" },
  { value: "XI-SOS-1", label: "XI-SOS-1" },
  { value: "XII-MIPA-1", label: "XII-MIPA-1" },
];

// ── Status config ──────────────────────────────────────────────────
const STATUS_CONFIG: Record<
  StatusKehadiran,
  { label: string; color: string; activeColor: string; icon: React.ElementType }
> = {
  H: {
    label: "Hadir",
    color: "border-emerald-200 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950/30",
    activeColor:
      "bg-emerald-500 text-white border-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600 dark:border-emerald-600",
    icon: CheckCircle2,
  },
  S: {
    label: "Sakit",
    color: "border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-950/30",
    activeColor:
      "bg-blue-500 text-white border-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:border-blue-600",
    icon: Thermometer,
  },
  I: {
    label: "Izin",
    color: "border-amber-200 text-amber-600 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-400 dark:hover:bg-amber-950/30",
    activeColor:
      "bg-amber-500 text-white border-amber-500 hover:bg-amber-600 dark:bg-amber-600 dark:border-amber-600",
    icon: Clock,
  },
  A: {
    label: "Alpa",
    color: "border-red-200 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/30",
    activeColor:
      "bg-red-500 text-white border-red-500 hover:bg-red-600 dark:bg-red-600 dark:border-red-600",
    icon: XCircle,
  },
};

// ── Helpers ────────────────────────────────────────────────────────
function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function getTodayString() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

function formatDateIndo(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ════════════════════════════════════════════════════════════════════
// ── MAIN MODULE ────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
export default function AttendanceModule() {
  // Filters
  const [tanggal, setTanggal] = useState(getTodayString());
  const [kelas, setKelas] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Attendance state: studentId → status
  const [attendance, setAttendance] = useState<Record<string, StatusKehadiran>>(
    {}
  );
  // Keterangan state: studentId → text
  const [keterangan, setKeterangan] = useState<Record<string, string>>({});

  const [isSaving, setIsSaving] = useState(false);

  // Summary counts
  const summary = useMemo(() => {
    const counts = { H: 0, S: 0, I: 0, A: 0 };
    Object.values(attendance).forEach((s) => {
      counts[s]++;
    });
    return counts;
  }, [attendance]);

  function handleLoadData() {
    if (!kelas) return;
    // Initialize all students to "H" (Hadir)
    const initial: Record<string, StatusKehadiran> = {};
    STUDENTS.forEach((s) => {
      initial[s.id] = "H";
    });
    setAttendance(initial);
    setKeterangan({});
    setIsLoaded(true);
  }

  function setStudentStatus(studentId: string, status: StatusKehadiran) {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  }

  function setStudentKeterangan(studentId: string, text: string) {
    setKeterangan((prev) => ({ ...prev, [studentId]: text }));
  }

  function markAllHadir() {
    const allHadir: Record<string, StatusKehadiran> = {};
    STUDENTS.forEach((s) => {
      allHadir[s.id] = "H";
    });
    setAttendance(allHadir);
  }

  async function handleSave() {
    setIsSaving(true);

    const payload = {
      tanggal,
      kelas,
      data: STUDENTS.map((s) => ({
        studentId: s.id,
        nama: s.nama,
        status: attendance[s.id] || "H",
        keterangan: keterangan[s.id] || "",
      })),
    };

    console.log(
      "📤 Data Presensi (simulated POST):",
      JSON.stringify(payload, null, 2)
    );

    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Absensi Berhasil Disimpan!", {
      description: `Kelas ${kelas} — ${formatDateIndo(tanggal)}`,
    });

    setIsSaving(false);
  }

  return (
    <div className="grid gap-6">
      {/* ── Breadcrumb ──────────────────────────────── */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu">Beranda</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu">
              Akademik
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Presensi Harian</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div>
        <h1 className="text-xl font-bold tracking-tight">
          Pencatatan Kehadiran Siswa
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Catat kehadiran harian siswa per kelas.
        </p>
      </div>

      {/* ── Filter bar ────────────────────────────────── */}
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-end pt-0">
          <div className="grid gap-1.5 flex-1 max-w-[200px]">
            <Label htmlFor="tanggal" className="text-xs font-medium">
              Tanggal
            </Label>
            <Input
              id="tanggal"
              type="date"
              value={tanggal}
              onChange={(e) => {
                setTanggal(e.target.value);
                setIsLoaded(false);
              }}
              className="h-9"
            />
          </div>
          <div className="grid gap-1.5 flex-1 max-w-[200px]">
            <Label htmlFor="kelas" className="text-xs font-medium">
              Kelas
            </Label>
            <select
              id="kelas"
              value={kelas}
              onChange={(e) => {
                setKelas(e.target.value);
                setIsLoaded(false);
              }}
              className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
            >
              <option value="">— Pilih Kelas —</option>
              {CLASS_OPTIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <Button
            className="h-9 gap-1.5 font-semibold"
            onClick={handleLoadData}
            disabled={!kelas}
          >
            <Users className="size-4" />
            Tampilkan Data
          </Button>
        </CardContent>
      </Card>

      {/* ── Empty state ──────────────────────────────── */}
      {!isLoaded && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-muted mb-4">
              <Users className="size-7 text-muted-foreground" />
            </div>
            <h3 className="text-sm font-semibold">
              Pilih Kelas & Tanggal
            </h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm">
              Pilih tanggal dan kelas di atas, lalu klik &quot;Tampilkan
              Data&quot; untuk memulai pencatatan kehadiran.
            </p>
          </CardContent>
        </Card>
      )}

      {/* ── Attendance sheet ──────────────────────────── */}
      {isLoaded && (
        <>
          {/* ── Context & Summary ──────────────────────── */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium">
                Kelas {kelas} —{" "}
                <span className="text-muted-foreground">
                  {formatDateIndo(tanggal)}
                </span>
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5"
              onClick={markAllHadir}
            >
              <CheckCircle2 className="size-3.5" />
              Tandai Semua Hadir
            </Button>
          </div>

          {/* ── Summary cards ──────────────────────────── */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(["H", "S", "I", "A"] as StatusKehadiran[]).map((status) => {
              const config = STATUS_CONFIG[status];
              const Icon = config.icon;
              return (
                <Card key={status}>
                  <CardContent className="flex items-center gap-3 py-3 px-4">
                    <div
                      className={`flex size-9 items-center justify-center rounded-lg ${
                        status === "H"
                          ? "bg-emerald-500/10"
                          : status === "S"
                            ? "bg-blue-500/10"
                            : status === "I"
                              ? "bg-amber-500/10"
                              : "bg-red-500/10"
                      }`}
                    >
                      <Icon
                        className={`size-4.5 ${
                          status === "H"
                            ? "text-emerald-600"
                            : status === "S"
                              ? "text-blue-600"
                              : status === "I"
                                ? "text-amber-600"
                                : "text-red-600"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="text-xl font-bold">{summary[status]}</p>
                      <p className="text-[0.65rem] text-muted-foreground">
                        {config.label}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* ── Attendance table ───────────────────────── */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-4 w-12 text-center">
                      No
                    </TableHead>
                    <TableHead>Siswa</TableHead>
                    <TableHead className="w-[280px]">
                      Status Kehadiran
                    </TableHead>
                    <TableHead>Keterangan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {STUDENTS.map((siswa, idx) => {
                    const currentStatus = attendance[siswa.id] || "H";
                    return (
                      <TableRow key={siswa.id}>
                        {/* No */}
                        <TableCell className="pl-4 text-center text-sm text-muted-foreground">
                          {idx + 1}
                        </TableCell>

                        {/* Siswa */}
                        <TableCell>
                          <div className="flex items-center gap-2.5">
                            <Avatar size="sm">
                              <AvatarFallback className="text-[0.6rem]">
                                {getInitials(siswa.nama)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium leading-tight">
                                {siswa.nama}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                NISN: {siswa.nisn}
                              </p>
                            </div>
                          </div>
                        </TableCell>

                        {/* Status Kehadiran */}
                        <TableCell>
                          <div className="flex items-center gap-1.5">
                            {(
                              ["H", "S", "I", "A"] as StatusKehadiran[]
                            ).map((status) => {
                              const config = STATUS_CONFIG[status];
                              const isActive = currentStatus === status;
                              return (
                                <button
                                  key={status}
                                  type="button"
                                  onClick={() =>
                                    setStudentStatus(siswa.id, status)
                                  }
                                  className={`inline-flex items-center justify-center rounded-md border px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                                    isActive
                                      ? config.activeColor
                                      : config.color
                                  }`}
                                >
                                  {status}
                                </button>
                              );
                            })}
                          </div>
                        </TableCell>

                        {/* Keterangan */}
                        <TableCell>
                          <Input
                            placeholder="Opsional..."
                            value={keterangan[siswa.id] || ""}
                            onChange={(e) =>
                              setStudentKeterangan(siswa.id, e.target.value)
                            }
                            className="h-8 text-xs"
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* ── Footer action ─────────────────────────── */}
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {STUDENTS.length} siswa terdaftar
            </p>
            <Button
              size="lg"
              className="h-10 gap-1.5 font-semibold px-8"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <svg
                    className="animate-spin size-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Menyimpan…
                </>
              ) : (
                "Simpan Absensi"
              )}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

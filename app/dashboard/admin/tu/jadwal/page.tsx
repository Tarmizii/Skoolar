"use client";

import { useState } from "react";
import {
  ArrowLeft,
  MoreHorizontal,
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  Clock,
  Info,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// ── Types ──────────────────────────────────────────────────────────
type Hari = "senin" | "selasa" | "rabu" | "kamis" | "jumat" | "sabtu";

interface JadwalItem {
  id: string;
  hari: Hari;
  jamMulai: string;
  jamSelesai: string;
  mapel: string;
  guru: string;
  ruangan: string;
  status: "aktif" | "libur";
}

// ── Class options ──────────────────────────────────────────────────
const CLASS_OPTIONS = [
  { value: "X-MIPA-1", label: "X-MIPA-1" },
  { value: "X-MIPA-2", label: "X-MIPA-2" },
  { value: "X-IPS-1", label: "X-IPS-1" },
  { value: "XI-MIPA-1", label: "XI-MIPA-1" },
  { value: "XI-SOS-1", label: "XI-SOS-1" },
  { value: "XII-MIPA-1", label: "XII-MIPA-1" },
  { value: "XII-SOS-2", label: "XII-SOS-2" },
];

// ── Subject options (from Mapel module) ────────────────────────────
const SUBJECT_OPTIONS = [
  { value: "mat-wajib", label: "Matematika Wajib" },
  { value: "b-indo", label: "Bahasa Indonesia" },
  { value: "b-inggris", label: "Bahasa Inggris" },
  { value: "pkn", label: "Pendidikan Pancasila" },
  { value: "fisika", label: "Fisika" },
  { value: "biologi", label: "Biologi" },
  { value: "informatika", label: "Informatika" },
  { value: "pjk", label: "Pendidikan Jasmani" },
  { value: "seni", label: "Seni Budaya" },
];

// ── Teacher options (from Guru module) ─────────────────────────────
const TEACHER_OPTIONS = [
  { value: "rina", label: "Rina Fitriani, S.Pd." },
  { value: "sari", label: "Sari Dewi Lestari, S.Pd." },
  { value: "ahmad", label: "Ahmad Fauzi, S.Pd." },
  { value: "putri", label: "Putri Wulandari, S.Kom." },
  { value: "supriyadi", label: "Drs. Supriyadi, M.Pd." },
  { value: "hendra", label: "Pak Hendra, S.Pd." },
  { value: "kartini", label: "Bu Kartini, S.Pd." },
  { value: "lestari", label: "Ibu Lestari, S.S." },
];

// ── Days ───────────────────────────────────────────────────────────
const HARI_LIST: { value: Hari; label: string }[] = [
  { value: "senin", label: "Senin" },
  { value: "selasa", label: "Selasa" },
  { value: "rabu", label: "Rabu" },
  { value: "kamis", label: "Kamis" },
  { value: "jumat", label: "Jumat" },
  { value: "sabtu", label: "Sabtu" },
];

// ── Mock schedule data per class ───────────────────────────────────
const SCHEDULE_DATA: Record<string, JadwalItem[]> = {
  "X-MIPA-1": [
    // Senin
    {
      id: "JDW-001",
      hari: "senin",
      jamMulai: "07:00",
      jamSelesai: "08:30",
      mapel: "Matematika Wajib",
      guru: "Rina Fitriani, S.Pd.",
      ruangan: "Ruang Kelas X-MIPA-1",
      status: "aktif",
    },
    {
      id: "JDW-002",
      hari: "senin",
      jamMulai: "08:30",
      jamSelesai: "10:00",
      mapel: "Fisika",
      guru: "Pak Hendra, S.Pd.",
      ruangan: "Lab Fisika",
      status: "aktif",
    },
    {
      id: "JDW-003",
      hari: "senin",
      jamMulai: "10:15",
      jamSelesai: "11:45",
      mapel: "Bahasa Indonesia",
      guru: "Ibu Lestari, S.S.",
      ruangan: "Ruang Kelas X-MIPA-1",
      status: "aktif",
    },
    {
      id: "JDW-004",
      hari: "senin",
      jamMulai: "12:30",
      jamSelesai: "14:00",
      mapel: "Pendidikan Pancasila",
      guru: "Drs. Supriyadi, M.Pd.",
      ruangan: "Ruang Kelas X-MIPA-1",
      status: "aktif",
    },
    // Selasa
    {
      id: "JDW-005",
      hari: "selasa",
      jamMulai: "07:00",
      jamSelesai: "08:30",
      mapel: "Bahasa Inggris",
      guru: "Ahmad Fauzi, S.Pd.",
      ruangan: "Ruang Kelas X-MIPA-1",
      status: "aktif",
    },
    {
      id: "JDW-006",
      hari: "selasa",
      jamMulai: "08:30",
      jamSelesai: "10:00",
      mapel: "Biologi",
      guru: "Sari Dewi Lestari, S.Pd.",
      ruangan: "Lab Biologi",
      status: "aktif",
    },
    {
      id: "JDW-007",
      hari: "selasa",
      jamMulai: "10:15",
      jamSelesai: "11:45",
      mapel: "Informatika",
      guru: "Putri Wulandari, S.Kom.",
      ruangan: "Lab Komputer 1",
      status: "aktif",
    },
    {
      id: "JDW-008",
      hari: "selasa",
      jamMulai: "12:30",
      jamSelesai: "14:00",
      mapel: "Seni Budaya",
      guru: "Bu Kartini, S.Pd.",
      ruangan: "Ruang Seni",
      status: "aktif",
    },
    // Rabu
    {
      id: "JDW-009",
      hari: "rabu",
      jamMulai: "07:00",
      jamSelesai: "08:30",
      mapel: "Matematika Wajib",
      guru: "Rina Fitriani, S.Pd.",
      ruangan: "Ruang Kelas X-MIPA-1",
      status: "aktif",
    },
    {
      id: "JDW-010",
      hari: "rabu",
      jamMulai: "08:30",
      jamSelesai: "10:00",
      mapel: "Bahasa Indonesia",
      guru: "Ibu Lestari, S.S.",
      ruangan: "Ruang Kelas X-MIPA-1",
      status: "aktif",
    },
    {
      id: "JDW-011",
      hari: "rabu",
      jamMulai: "10:15",
      jamSelesai: "11:45",
      mapel: "Fisika",
      guru: "Pak Hendra, S.Pd.",
      ruangan: "Lab Fisika",
      status: "aktif",
    },
    // Kamis
    {
      id: "JDW-012",
      hari: "kamis",
      jamMulai: "07:00",
      jamSelesai: "08:30",
      mapel: "Biologi",
      guru: "Sari Dewi Lestari, S.Pd.",
      ruangan: "Lab Biologi",
      status: "aktif",
    },
    {
      id: "JDW-013",
      hari: "kamis",
      jamMulai: "08:30",
      jamSelesai: "10:00",
      mapel: "Bahasa Inggris",
      guru: "Ahmad Fauzi, S.Pd.",
      ruangan: "Ruang Kelas X-MIPA-1",
      status: "aktif",
    },
    {
      id: "JDW-014",
      hari: "kamis",
      jamMulai: "10:15",
      jamSelesai: "11:45",
      mapel: "Pendidikan Jasmani",
      guru: "Drs. Supriyadi, M.Pd.",
      ruangan: "Lapangan Olahraga",
      status: "aktif",
    },
    // Jumat
    {
      id: "JDW-015",
      hari: "jumat",
      jamMulai: "07:00",
      jamSelesai: "08:30",
      mapel: "Pendidikan Pancasila",
      guru: "Drs. Supriyadi, M.Pd.",
      ruangan: "Ruang Kelas X-MIPA-1",
      status: "aktif",
    },
    {
      id: "JDW-016",
      hari: "jumat",
      jamMulai: "08:30",
      jamSelesai: "10:00",
      mapel: "Informatika",
      guru: "Putri Wulandari, S.Kom.",
      ruangan: "Lab Komputer 1",
      status: "aktif",
    },
  ],
};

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

// ════════════════════════════════════════════════════════════════════
// ── SCHEDULE LIST VIEW ─────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function ScheduleListView({ onAddNew }: { onAddNew: () => void }) {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDay, setSelectedDay] = useState<Hari>("senin");

  const scheduleForClass = SCHEDULE_DATA[selectedClass] || [];
  const filteredByDay = scheduleForClass.filter(
    (j) => j.hari === selectedDay
  );

  // Count per day for badge
  function countForDay(day: Hari) {
    return scheduleForClass.filter((j) => j.hari === day).length;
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
            <BreadcrumbPage>Jadwal Pelajaran</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Pengaturan Jadwal Kelas
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Kelola jadwal mata pelajaran per kelas dan hari.
          </p>
        </div>
        {selectedClass && (
          <Button
            size="lg"
            className="h-9 gap-1.5 font-semibold"
            onClick={onAddNew}
          >
            <Plus className="size-4" />
            Tambah Jadwal
          </Button>
        )}
      </div>

      {/* ── Class Selector ────────────────────────────── */}
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center pt-0">
          <div className="flex items-center gap-2 flex-1">
            <CalendarDays className="size-4 text-muted-foreground shrink-0" />
            <Label htmlFor="classSelect" className="text-sm font-medium whitespace-nowrap">
              Pilih Kelas:
            </Label>
            <select
              id="classSelect"
              value={selectedClass}
              onChange={(e) => {
                setSelectedClass(e.target.value);
                setSelectedDay("senin");
              }}
              className="h-9 flex-1 max-w-xs rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
            >
              <option value="">— Pilih Kelas —</option>
              {CLASS_OPTIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          {selectedClass && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="size-4" />
              <span>
                {scheduleForClass.length} sesi / minggu
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── Empty state / Schedule table ───────────────── */}
      {!selectedClass ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-muted mb-4">
              <CalendarDays className="size-7 text-muted-foreground" />
            </div>
            <h3 className="text-sm font-semibold">
              Silakan Pilih Kelas Terlebih Dahulu
            </h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm">
              Gunakan dropdown di atas untuk memilih kelas, maka jadwal
              pelajaran akan ditampilkan sesuai hari.
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* ── Day Tabs ──────────────────────────────── */}
          <Tabs
            value={selectedDay}
            onValueChange={(v) => setSelectedDay(v as Hari)}
          >
            <TabsList className="w-full justify-start">
              {HARI_LIST.map((h) => {
                const count = countForDay(h.value);
                return (
                  <TabsTrigger
                    key={h.value}
                    value={h.value}
                    className="gap-1.5"
                  >
                    {h.label}
                    {count > 0 && (
                      <span className="ml-1 inline-flex size-5 items-center justify-center rounded-full bg-primary/10 text-[0.65rem] font-semibold text-primary">
                        {count}
                      </span>
                    )}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>

          {/* ── Schedule table ─────────────────────────── */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-4 w-36">Jam</TableHead>
                    <TableHead>Mata Pelajaran</TableHead>
                    <TableHead>Guru Pengampu</TableHead>
                    <TableHead>Ruangan</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12 text-center">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredByDay.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="h-24 text-center text-muted-foreground"
                      >
                        Belum ada jadwal untuk hari{" "}
                        {HARI_LIST.find((h) => h.value === selectedDay)?.label}.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredByDay.map((jadwal) => (
                      <TableRow key={jadwal.id}>
                        {/* Jam */}
                        <TableCell className="pl-4">
                          <div className="flex items-center gap-2">
                            <Clock className="size-3.5 text-muted-foreground shrink-0" />
                            <span className="text-sm font-mono font-medium">
                              {jadwal.jamMulai} - {jadwal.jamSelesai}
                            </span>
                          </div>
                        </TableCell>

                        {/* Mata Pelajaran */}
                        <TableCell>
                          <p className="text-sm font-semibold">
                            {jadwal.mapel}
                          </p>
                        </TableCell>

                        {/* Guru Pengampu */}
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar size="sm">
                              <AvatarFallback className="text-[0.6rem]">
                                {getInitials(jadwal.guru)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{jadwal.guru}</span>
                          </div>
                        </TableCell>

                        {/* Ruangan */}
                        <TableCell>
                          <span className="text-sm text-muted-foreground">
                            {jadwal.ruangan}
                          </span>
                        </TableCell>

                        {/* Status */}
                        <TableCell>
                          <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
                            Aktif
                          </Badge>
                        </TableCell>

                        {/* Aksi */}
                        <TableCell className="text-center">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                className="text-muted-foreground"
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() =>
                                  console.log("Edit:", jadwal.id)
                                }
                              >
                                <Pencil className="size-4" />
                                Edit Jadwal
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={() =>
                                  console.log("Hapus:", jadwal.id)
                                }
                              >
                                <Trash2 className="size-4" />
                                Hapus Jadwal
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* ── Footer info ────────────────────────────── */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <p>
              {filteredByDay.length} sesi pada hari{" "}
              {HARI_LIST.find((h) => h.value === selectedDay)?.label} •{" "}
              {scheduleForClass.length} sesi total
            </p>
            <p>Kelas {selectedClass} • Semester Ganjil 2025/2026</p>
          </div>
        </>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── FORM VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function ScheduleFormView({
  selectedClass,
  onCancel,
}: {
  selectedClass: string;
  onCancel: () => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Waktu
  const [hari, setHari] = useState("");
  const [jamMulai, setJamMulai] = useState("07:00");
  const [jamSelesai, setJamSelesai] = useState("08:30");

  // Materi
  const [mapel, setMapel] = useState("");
  const [guru, setGuru] = useState("");

  // Lokasi
  const [ruangan, setRuangan] = useState(`Ruang Kelas ${selectedClass}`);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      kelas: selectedClass,
      hari,
      jamMulai,
      jamSelesai,
      mapel,
      guru,
      ruangan,
    };

    console.log(
      "📤 Jadwal Baru (simulated POST):",
      JSON.stringify(formData, null, 2)
    );

    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Jadwal Berhasil Ditambahkan!", {
      description: `${SUBJECT_OPTIONS.find((s) => s.value === mapel)?.label || mapel} pada hari ${HARI_LIST.find((h) => h.value === hari)?.label || hari}.`,
    });

    setIsSubmitting(false);
    setTimeout(() => onCancel(), 1000);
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
            <BreadcrumbLink
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onCancel();
              }}
            >
              Jadwal Pelajaran
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Tambah Jadwal Baru</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          className="shrink-0"
          onClick={onCancel}
        >
          <ArrowLeft className="size-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Tambah Jadwal Baru
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Tambahkan sesi pelajaran baru ke dalam jadwal kelas.
          </p>
        </div>
      </div>

      {/* ── Context banner ─────────────────────────────── */}
      <div className="flex items-center gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-800 dark:bg-blue-950/30">
        <Info className="size-4 text-blue-600 dark:text-blue-400 shrink-0" />
        <p className="text-sm text-blue-800 dark:text-blue-300">
          Menambahkan jadwal untuk Kelas:{" "}
          <span className="font-bold">{selectedClass}</span>
        </p>
      </div>

      {/* ── Form ──────────────────────────────────────── */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="grid gap-8 pt-6">
            {/* ── Section A: Waktu ──────────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">A. Waktu</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Hari dan jam pelaksanaan pelajaran
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="grid gap-2">
                  <Label htmlFor="hari">
                    Hari <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="hari"
                    value={hari}
                    onChange={(e) => setHari(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Hari
                    </option>
                    {HARI_LIST.map((h) => (
                      <option key={h.value} value={h.value}>
                        {h.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="jamMulai">
                    Jam Mulai <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="jamMulai"
                    type="time"
                    value={jamMulai}
                    onChange={(e) => setJamMulai(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="jamSelesai">
                    Jam Selesai <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="jamSelesai"
                    type="time"
                    value={jamSelesai}
                    onChange={(e) => setJamSelesai(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section B: Materi ─────────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">B. Materi</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Mata pelajaran dan guru pengampu
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="mapel">
                    Mata Pelajaran <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="mapel"
                    value={mapel}
                    onChange={(e) => setMapel(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Mata Pelajaran
                    </option>
                    {SUBJECT_OPTIONS.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-muted-foreground">
                    Data dari modul Mata Pelajaran.
                  </p>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="guru">
                    Guru Pengampu <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="guru"
                    value={guru}
                    onChange={(e) => setGuru(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Guru
                    </option>
                    {TEACHER_OPTIONS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-muted-foreground">
                    Data dari modul Guru & Tendik.
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section C: Lokasi ─────────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">C. Lokasi</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Lokasi ruang kelas
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="ruangan">
                    Ruangan <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="ruangan"
                    placeholder="Contoh: Lab Komputer 1"
                    value={ruangan}
                    onChange={(e) => setRuangan(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ── Action Buttons ──────────────────────────── */}
        <div className="flex items-center justify-end gap-3 mt-6">
          <Button
            type="button"
            variant="outline"
            className="h-9"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Batal
          </Button>
          <Button
            type="submit"
            className="h-9 gap-1.5 font-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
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
              "Simpan Jadwal"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── MAIN MODULE ────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
export default function ScheduleModule() {
  const [currentView, setCurrentView] = useState<"list" | "create">("list");
  const [selectedClass, setSelectedClass] = useState("X-MIPA-1");

  if (currentView === "create") {
    return (
      <ScheduleFormView
        selectedClass={selectedClass}
        onCancel={() => setCurrentView("list")}
      />
    );
  }

  return <ScheduleListView onAddNew={() => setCurrentView("create")} />;
}

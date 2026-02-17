"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  CalendarRange,
  CheckCircle2,
  Power,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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
type Semester = "ganjil" | "genap";

interface TahunAjaran {
  id: string;
  periode: string;
  semester: Semester;
  tanggalMulai: string;
  tanggalSelesai: string;
  aktif: boolean;
}

// ── Mock data ──────────────────────────────────────────────────────
const INITIAL_DATA: TahunAjaran[] = [
  {
    id: "TA-001",
    periode: "2025/2026",
    semester: "genap",
    tanggalMulai: "06 Jan 2026",
    tanggalSelesai: "20 Jun 2026",
    aktif: true,
  },
  {
    id: "TA-002",
    periode: "2025/2026",
    semester: "ganjil",
    tanggalMulai: "14 Jul 2025",
    tanggalSelesai: "20 Des 2025",
    aktif: false,
  },
  {
    id: "TA-003",
    periode: "2024/2025",
    semester: "genap",
    tanggalMulai: "06 Jan 2025",
    tanggalSelesai: "21 Jun 2025",
    aktif: false,
  },
  {
    id: "TA-004",
    periode: "2024/2025",
    semester: "ganjil",
    tanggalMulai: "15 Jul 2024",
    tanggalSelesai: "21 Des 2024",
    aktif: false,
  },
  {
    id: "TA-005",
    periode: "2023/2024",
    semester: "genap",
    tanggalMulai: "08 Jan 2024",
    tanggalSelesai: "22 Jun 2024",
    aktif: false,
  },
  {
    id: "TA-006",
    periode: "2023/2024",
    semester: "ganjil",
    tanggalMulai: "17 Jul 2023",
    tanggalSelesai: "22 Des 2023",
    aktif: false,
  },
];

// ════════════════════════════════════════════════════════════════════
// ── LIST VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function AcademicYearListView({
  data,
  onAddNew,
  onActivate,
}: {
  data: TahunAjaran[];
  onAddNew: () => void;
  onActivate: (id: string) => void;
}) {
  // Confirmation state
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const activeItem = data.find((d) => d.aktif);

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
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">
              Akademik
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Tahun Ajaran</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Pengaturan Tahun Ajaran & Semester
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Kelola periode akademik dan semester yang berlaku.
          </p>
        </div>
        <Button
          size="lg"
          className="h-9 gap-1.5 font-semibold"
          onClick={onAddNew}
        >
          <Plus className="size-4" />
          Tambah Tahun Ajaran
        </Button>
      </div>

      {/* ── Active period card ─────────────────────────── */}
      {activeItem && (
        <Card className="border-emerald-200 dark:border-emerald-800">
          <CardContent className="flex items-center gap-4 pt-0">
            <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10">
              <CheckCircle2 className="size-5 text-emerald-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">Periode Aktif Saat Ini</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                <span className="font-medium text-foreground">
                  {activeItem.periode}
                </span>{" "}
                — Semester{" "}
                {activeItem.semester === "ganjil" ? "Ganjil" : "Genap"} •{" "}
                {activeItem.tanggalMulai} s/d {activeItem.tanggalSelesai}
              </p>
            </div>
            <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
              Aktif
            </Badge>
          </CardContent>
        </Card>
      )}

      {/* ── Data table ────────────────────────────────── */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Periode</TableHead>
                <TableHead>Semester</TableHead>
                <TableHead>Tanggal Mulai</TableHead>
                <TableHead>Tanggal Selesai</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-36 text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item) => (
                <TableRow
                  key={item.id}
                  className={
                    item.aktif
                      ? "bg-emerald-50/50 dark:bg-emerald-950/10"
                      : ""
                  }
                >
                  {/* Periode */}
                  <TableCell className="pl-4">
                    <div className="flex items-center gap-2">
                      <CalendarRange className="size-3.5 text-muted-foreground shrink-0" />
                      <span className="text-sm font-bold">
                        {item.periode}
                      </span>
                    </div>
                  </TableCell>

                  {/* Semester */}
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        item.semester === "ganjil"
                          ? "border-blue-200 text-blue-600 bg-blue-500/5 dark:border-blue-800 dark:text-blue-400"
                          : "border-violet-200 text-violet-600 bg-violet-500/5 dark:border-violet-800 dark:text-violet-400"
                      }
                    >
                      {item.semester === "ganjil" ? "Ganjil" : "Genap"}
                    </Badge>
                  </TableCell>

                  {/* Tanggal Mulai */}
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {item.tanggalMulai}
                    </span>
                  </TableCell>

                  {/* Tanggal Selesai */}
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {item.tanggalSelesai}
                    </span>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    {item.aktif ? (
                      <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
                        Aktif
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="text-muted-foreground"
                      >
                        Non-Aktif
                      </Badge>
                    )}
                  </TableCell>

                  {/* Aksi */}
                  <TableCell className="text-center">
                    {item.aktif ? (
                      <span className="text-xs text-muted-foreground italic">
                        Sedang aktif
                      </span>
                    ) : confirmId === item.id ? (
                      <div className="flex items-center justify-center gap-1.5">
                        <Button
                          size="sm"
                          className="h-7 text-xs gap-1 font-semibold"
                          onClick={() => {
                            onActivate(item.id);
                            setConfirmId(null);
                          }}
                        >
                          <CheckCircle2 className="size-3" />
                          Ya
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 text-xs"
                          onClick={() => setConfirmId(null)}
                        >
                          Batal
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs gap-1"
                        onClick={() => setConfirmId(item.id)}
                      >
                        <Power className="size-3" />
                        Aktifkan
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* ── Footer info ────────────────────────────── */}
      <p className="text-xs text-muted-foreground">
        {data.length} periode terdaftar • Hanya 1 semester yang aktif pada satu
        waktu
      </p>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── FORM VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function AcademicYearFormView({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (item: TahunAjaran) => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [periode, setPeriode] = useState("");
  const [semester, setSemester] = useState<Semester | "">("");
  const [tanggalMulai, setTanggalMulai] = useState("");
  const [tanggalSelesai, setTanggalSelesai] = useState("");
  const [setAktif, setSetAktif] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const newItem: TahunAjaran = {
      id: `TA-${Date.now()}`,
      periode,
      semester: semester as Semester,
      tanggalMulai: new Date(tanggalMulai).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      tanggalSelesai: new Date(tanggalSelesai).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      aktif: setAktif,
    };

    console.log(
      "📤 Tahun Ajaran (simulated POST):",
      JSON.stringify(newItem, null, 2)
    );

    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Tahun Ajaran Berhasil Ditambahkan!", {
      description: `${periode} — Semester ${semester === "ganjil" ? "Ganjil" : "Genap"}`,
    });

    onSubmit(newItem);
    setIsSubmitting(false);
  }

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
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">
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
              Tahun Ajaran
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Tambah Tahun Ajaran</BreadcrumbPage>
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
            Tambah Tahun Ajaran Baru
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Tentukan periode, semester, dan tanggal pelaksanaan.
          </p>
        </div>
      </div>

      {/* ── Form ──────────────────────────────────────── */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="grid gap-8 pt-6">
            {/* ── Section A: Periode ────────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">A. Identitas Periode</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Nama periode dan semester akademik
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="periode">
                    Nama Periode{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="periode"
                    placeholder="Contoh: 2026/2027"
                    value={periode}
                    onChange={(e) => setPeriode(e.target.value)}
                    required
                    className="h-9"
                  />
                  <p className="text-xs text-muted-foreground">
                    Format: Tahun/Tahun (contoh: 2026/2027)
                  </p>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="semester">
                    Semester <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="semester"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value as Semester)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Semester
                    </option>
                    <option value="ganjil">Ganjil</option>
                    <option value="genap">Genap</option>
                  </select>
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section B: Tanggal ────────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">B. Durasi Pelaksanaan</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Tanggal mulai dan berakhirnya periode
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="tanggalMulai">
                    Tanggal Mulai{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="tanggalMulai"
                    type="date"
                    value={tanggalMulai}
                    onChange={(e) => setTanggalMulai(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="tanggalSelesai">
                    Tanggal Selesai{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="tanggalSelesai"
                    type="date"
                    value={tanggalSelesai}
                    onChange={(e) => setTanggalSelesai(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section C: Status ─────────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">C. Status Aktivasi</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Apakah periode ini langsung diaktifkan?
                </p>
              </div>

              <label className="flex items-center justify-between cursor-pointer rounded-lg border border-input px-4 py-3 transition-colors has-[:checked]:border-emerald-300 has-[:checked]:bg-emerald-50/50 dark:has-[:checked]:border-emerald-800 dark:has-[:checked]:bg-emerald-950/20">
                <div>
                  <p className="text-sm font-medium">
                    Aktifkan sebagai periode berjalan
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Mengaktifkan periode ini akan menonaktifkan periode aktif
                    sebelumnya secara otomatis.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={setAktif}
                  onChange={(e) => setSetAktif(e.target.checked)}
                  className="size-4 accent-emerald-600 cursor-pointer"
                />
              </label>

              {setAktif && (
                <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-800 dark:bg-amber-950/30">
                  <Power className="size-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                    Periode aktif saat ini akan{" "}
                    <span className="font-bold">otomatis dinonaktifkan</span>{" "}
                    saat Anda menyimpan tahun ajaran baru ini sebagai aktif.
                  </p>
                </div>
              )}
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
              "Simpan Tahun Ajaran"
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
export default function AcademicYearModule() {
  const [currentView, setCurrentView] = useState<"list" | "create">("list");
  const [data, setData] = useState<TahunAjaran[]>(INITIAL_DATA);

  function handleActivate(id: string) {
    setData((prev) =>
      prev.map((item) => ({
        ...item,
        aktif: item.id === id,
      }))
    );
    const activated = data.find((d) => d.id === id);
    if (activated) {
      toast.success("Periode Berhasil Diaktifkan!", {
        description: `${activated.periode} — Semester ${activated.semester === "ganjil" ? "Ganjil" : "Genap"}`,
      });
    }
  }

  function handleAddNew(newItem: TahunAjaran) {
    if (newItem.aktif) {
      // Deactivate all others
      setData((prev) => [
        newItem,
        ...prev.map((item) => ({ ...item, aktif: false })),
      ]);
    } else {
      setData((prev) => [newItem, ...prev]);
    }
    setCurrentView("list");
  }

  if (currentView === "create") {
    return (
      <AcademicYearFormView
        onCancel={() => setCurrentView("list")}
        onSubmit={handleAddNew}
      />
    );
  }

  return (
    <AcademicYearListView
      data={data}
      onAddNew={() => setCurrentView("create")}
      onActivate={handleActivate}
    />
  );
}

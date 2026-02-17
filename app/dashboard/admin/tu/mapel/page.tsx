"use client";

import { useState } from "react";
import {
  ArrowLeft,
  MoreHorizontal,
  Plus,
  Search,
  Pencil,
  UserX,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
type KelompokMapel =
  | "muatan-a"
  | "muatan-b"
  | "c1-dasar-bidang"
  | "c2-dasar-program"
  | "c3-kompetensi";
type MapelStatus = "aktif" | "nonaktif";

interface Subject {
  id: string;
  kode: string;
  nama: string;
  kelompok: KelompokMapel;
  kkm: number;
  koordinator: string;
  mapelKoord: string;
  tingkat: number[];
  status: MapelStatus;
}

// ── Mock data ──────────────────────────────────────────────────────
const SUBJECTS: Subject[] = [
  {
    id: "MPL-001",
    kode: "MAT-W-X",
    nama: "Matematika Wajib",
    kelompok: "muatan-a",
    kkm: 75,
    koordinator: "Rina Fitriani, S.Pd.",
    mapelKoord: "Matematika",
    tingkat: [10, 11, 12],
    status: "aktif",
  },
  {
    id: "MPL-002",
    kode: "BIN-W-X",
    nama: "Bahasa Indonesia",
    kelompok: "muatan-a",
    kkm: 75,
    koordinator: "Ibu Lestari, S.S.",
    mapelKoord: "Bahasa",
    tingkat: [10, 11, 12],
    status: "aktif",
  },
  {
    id: "MPL-003",
    kode: "BIG-W-X",
    nama: "Bahasa Inggris",
    kelompok: "muatan-a",
    kkm: 70,
    koordinator: "Ahmad Fauzi, S.Pd.",
    mapelKoord: "Bahasa Inggris",
    tingkat: [10, 11, 12],
    status: "aktif",
  },
  {
    id: "MPL-004",
    kode: "PKN-W-X",
    nama: "Pendidikan Pancasila",
    kelompok: "muatan-a",
    kkm: 75,
    koordinator: "",
    mapelKoord: "",
    tingkat: [10, 11, 12],
    status: "aktif",
  },
  {
    id: "MPL-005",
    kode: "SBD-W-X",
    nama: "Seni Budaya",
    kelompok: "muatan-b",
    kkm: 70,
    koordinator: "",
    mapelKoord: "",
    tingkat: [10, 11],
    status: "aktif",
  },
  {
    id: "MPL-006",
    kode: "PJK-W-X",
    nama: "Pendidikan Jasmani",
    kelompok: "muatan-b",
    kkm: 75,
    koordinator: "",
    mapelKoord: "",
    tingkat: [10, 11, 12],
    status: "aktif",
  },
  {
    id: "MPL-007",
    kode: "FIS-P-XI",
    nama: "Fisika",
    kelompok: "c1-dasar-bidang",
    kkm: 70,
    koordinator: "Pak Hendra, S.Pd.",
    mapelKoord: "Fisika",
    tingkat: [11, 12],
    status: "aktif",
  },
  {
    id: "MPL-008",
    kode: "BIO-P-XI",
    nama: "Biologi",
    kelompok: "c1-dasar-bidang",
    kkm: 70,
    koordinator: "Sari Dewi Lestari, S.Pd.",
    mapelKoord: "Biologi",
    tingkat: [11, 12],
    status: "aktif",
  },
  {
    id: "MPL-009",
    kode: "EKO-P-XI",
    nama: "Ekonomi",
    kelompok: "c2-dasar-program",
    kkm: 70,
    koordinator: "Bu Kartini, S.Pd.",
    mapelKoord: "Ekonomi",
    tingkat: [11, 12],
    status: "aktif",
  },
  {
    id: "MPL-010",
    kode: "INF-P-X",
    nama: "Informatika",
    kelompok: "c3-kompetensi",
    kkm: 75,
    koordinator: "Putri Wulandari, S.Kom.",
    mapelKoord: "Informatika",
    tingkat: [10, 11],
    status: "aktif",
  },
  {
    id: "MPL-011",
    kode: "MUL-L-X",
    nama: "Muatan Lokal (Bahasa Daerah)",
    kelompok: "muatan-b",
    kkm: 65,
    koordinator: "",
    mapelKoord: "",
    tingkat: [10],
    status: "nonaktif",
  },
];

// ── Helpers ────────────────────────────────────────────────────────
const KELOMPOK_LABELS: Record<KelompokMapel, string> = {
  "muatan-a": "Muatan A (Nasional)",
  "muatan-b": "Muatan B (Kewilayahan)",
  "c1-dasar-bidang": "C1 Dasar Bidang",
  "c2-dasar-program": "C2 Dasar Program",
  "c3-kompetensi": "C3 Kompetensi",
};

const KELOMPOK_COLORS: Record<KelompokMapel, string> = {
  "muatan-a": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-0",
  "muatan-b": "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-0",
  "c1-dasar-bidang":
    "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-0",
  "c2-dasar-program":
    "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-0",
  "c3-kompetensi":
    "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-0",
};

function getKelompokBadge(kelompok: KelompokMapel) {
  return (
    <Badge className={KELOMPOK_COLORS[kelompok]}>
      {KELOMPOK_LABELS[kelompok]}
    </Badge>
  );
}

function getStatusBadge(status: MapelStatus) {
  if (status === "aktif") {
    return (
      <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
        Aktif
      </Badge>
    );
  }
  return (
    <Badge className="bg-gray-500/10 text-gray-600 dark:text-gray-400 border-0">
      Non-Aktif
    </Badge>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter((w) => !w.endsWith(".") || w.length > 4)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const FILTER_OPTIONS = [
  { value: "semua", label: "Semua Kelompok" },
  { value: "muatan-a", label: "Muatan A (Nasional)" },
  { value: "muatan-b", label: "Muatan B (Kewilayahan)" },
  { value: "c1-dasar-bidang", label: "C1 Dasar Bidang" },
  { value: "c2-dasar-program", label: "C2 Dasar Program" },
  { value: "c3-kompetensi", label: "C3 Kompetensi" },
];

// Dummy teacher list for Guru Pengampu dropdown
const TEACHER_OPTIONS = [
  { value: "rina-fitriani", label: "Rina Fitriani, S.Pd. (Matematika)" },
  { value: "sari-dewi", label: "Sari Dewi Lestari, S.Pd. (Biologi)" },
  { value: "ahmad-fauzi", label: "Ahmad Fauzi, S.Pd. (Bahasa Inggris)" },
  { value: "putri-wulan", label: "Putri Wulandari, S.Kom. (Informatika)" },
  { value: "supriyadi", label: "Drs. Supriyadi, M.Pd. (Sosiologi)" },
  { value: "hendra", label: "Pak Hendra, S.Pd. (Fisika)" },
  { value: "kartini", label: "Bu Kartini, S.Pd. (Ekonomi)" },
  { value: "lestari", label: "Ibu Lestari, S.S. (Bahasa Indonesia)" },
];

// ════════════════════════════════════════════════════════════════════
// ── LIST VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function SubjectListView({ onAddNew }: { onAddNew: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [kelompokFilter, setKelompokFilter] = useState("semua");

  const filtered = SUBJECTS.filter((s) => {
    const matchSearch =
      searchQuery === "" ||
      s.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.kode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchKelompok =
      kelompokFilter === "semua" || s.kelompok === kelompokFilter;
    return matchSearch && matchKelompok;
  });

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
            <BreadcrumbPage>Mata Pelajaran</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Master Mata Pelajaran & KKM
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Kelola daftar pelajaran, kode mapel, dan standar ketuntasan (KKM).
          </p>
        </div>
        <Button
          size="lg"
          className="h-9 gap-1.5 font-semibold"
          onClick={onAddNew}
        >
          <Plus className="size-4" />
          Tambah Mapel
        </Button>
      </div>

      {/* ── Filter bar ────────────────────────────────── */}
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center pt-0">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari Nama / Kode Mapel..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 pl-8"
            />
          </div>
          <select
            value={kelompokFilter}
            onChange={(e) => setKelompokFilter(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
          >
            {FILTER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {/* ── Data table ────────────────────────────────── */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4 w-24">Kode</TableHead>
                <TableHead>Nama Mata Pelajaran</TableHead>
                <TableHead>Kelompok</TableHead>
                <TableHead className="w-16 text-center">KKM</TableHead>
                <TableHead>Koordinator</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12 text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-24 text-center text-muted-foreground"
                  >
                    Tidak ada data mata pelajaran ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((subj) => (
                  <TableRow key={subj.id}>
                    {/* Kode */}
                    <TableCell className="pl-4">
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                        {subj.kode}
                      </code>
                    </TableCell>

                    {/* Nama */}
                    <TableCell>
                      <div>
                        <p className="text-sm font-semibold">{subj.nama}</p>
                        <p className="text-xs text-muted-foreground">
                          Kelas{" "}
                          {subj.tingkat.map((t) => (t === 10 ? "X" : t === 11 ? "XI" : "XII")).join(", ")}
                        </p>
                      </div>
                    </TableCell>

                    {/* Kelompok */}
                    <TableCell>{getKelompokBadge(subj.kelompok)}</TableCell>

                    {/* KKM */}
                    <TableCell className="text-center">
                      <span className="text-sm font-semibold">{subj.kkm}</span>
                    </TableCell>

                    {/* Koordinator */}
                    <TableCell>
                      {subj.koordinator ? (
                        <div className="flex items-center gap-2">
                          <Avatar size="sm">
                            <AvatarFallback className="text-[0.6rem]">
                              {getInitials(subj.koordinator)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{subj.koordinator}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground italic">
                          Belum ditentukan
                        </span>
                      )}
                    </TableCell>

                    {/* Status */}
                    <TableCell>{getStatusBadge(subj.status)}</TableCell>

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
                              console.log("Edit KKM:", subj.id)
                            }
                          >
                            <Pencil className="size-4" />
                            Edit KKM
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() =>
                              console.log("Non-aktifkan:", subj.id)
                            }
                          >
                            <UserX className="size-4" />
                            Non-aktifkan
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

      {/* ── Footer info ───────────────────────────────── */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <p>
          Menampilkan {filtered.length} dari {SUBJECTS.length} mata pelajaran
        </p>
        <p>Kurikulum 2024</p>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── FORM VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function SubjectFormView({ onCancel }: { onCancel: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Identitas Mapel
  const [namaMapel, setNamaMapel] = useState("");
  const [kodeMapel, setKodeMapel] = useState("");
  const [koordinator, setKoordinator] = useState("");
  const [kelompok, setKelompok] = useState("");

  // Standar Penilaian
  const [kkm, setKkm] = useState("75");
  const [tingkatKelas, setTingkatKelas] = useState<number[]>([]);
  const [statusMapel, setStatusMapel] = useState("aktif");

  function toggleTingkat(t: number) {
    setTingkatKelas((prev) =>
      prev.includes(t) ? prev.filter((v) => v !== t) : [...prev, t]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      namaMapel,
      kodeMapel,
      koordinator,
      kelompok,
      kkm: Number(kkm),
      tingkatKelas,
      statusMapel,
    };

    console.log(
      "📤 Data Mapel (simulated POST):",
      JSON.stringify(formData, null, 2)
    );

    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Mata Pelajaran Berhasil Disimpan!", {
      description: `${namaMapel} (${kodeMapel}) telah ditambahkan.`,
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
              Mata Pelajaran
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Tambah Mapel</BreadcrumbPage>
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
            Formulir Mata Pelajaran
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Tambahkan mata pelajaran baru beserta standar KKM.
          </p>
        </div>
      </div>

      {/* ── Form ──────────────────────────────────────── */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="grid gap-8 pt-6">
            {/* ── Section A: Identitas Mapel ────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">A. Identitas Mapel</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Informasi dasar mata pelajaran
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="namaMapel">
                    Nama Mata Pelajaran{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="namaMapel"
                    placeholder="Contoh: Matematika Wajib"
                    value={namaMapel}
                    onChange={(e) => setNamaMapel(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="kodeMapel">
                    Kode Mapel <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="kodeMapel"
                    placeholder="Contoh: MAT-W-X"
                    value={kodeMapel}
                    onChange={(e) =>
                      setKodeMapel(e.target.value.toUpperCase())
                    }
                    required
                    className="h-9 font-mono"
                  />
                  <p className="text-xs text-muted-foreground">
                    Kode harus unik, gunakan format HURUF-SINGKATAN-TINGKAT.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="koordinator">
                    Guru Pengampu / Koordinator
                  </Label>
                  <select
                    id="koordinator"
                    value={koordinator}
                    onChange={(e) => setKoordinator(e.target.value)}
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="">Pilih Guru Pengampu</option>
                    {TEACHER_OPTIONS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-muted-foreground">
                    Data guru diambil dari modul Guru & Tendik.
                  </p>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="kelompok">
                    Kelompok Mapel{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="kelompok"
                    value={kelompok}
                    onChange={(e) => setKelompok(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Kelompok
                    </option>
                    <option value="muatan-a">Muatan A (Nasional)</option>
                    <option value="muatan-b">Muatan B (Kewilayahan)</option>
                    <option value="c1-dasar-bidang">C1 Dasar Bidang</option>
                    <option value="c2-dasar-program">C2 Dasar Program</option>
                    <option value="c3-kompetensi">C3 Kompetensi</option>
                  </select>
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section B: Standar Penilaian ──────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">B. Standar Penilaian</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  KKM, tingkat kelas, dan status implementasi
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="grid gap-2">
                  <Label htmlFor="kkm">
                    KKM <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="kkm"
                    type="number"
                    min={0}
                    max={100}
                    placeholder="75"
                    value={kkm}
                    onChange={(e) => setKkm(e.target.value)}
                    required
                    className="h-9"
                  />
                  <p className="text-xs text-muted-foreground">
                    Kriteria Ketuntasan Minimal (0–100)
                  </p>
                </div>

                <div className="grid gap-2">
                  <Label>
                    Tingkat Kelas <span className="text-destructive">*</span>
                  </Label>
                  <div className="flex items-center gap-4 h-9">
                    {[10, 11, 12].map((t) => (
                      <label
                        key={t}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={tingkatKelas.includes(t)}
                          onChange={() => toggleTingkat(t)}
                          className="size-4 rounded border-input accent-primary"
                        />
                        <span className="text-sm">
                          Kelas {t === 10 ? "X" : t === 11 ? "XI" : "XII"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="statusMapel">Status Mapel</Label>
                  <select
                    id="statusMapel"
                    value={statusMapel}
                    onChange={(e) => setStatusMapel(e.target.value)}
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="aktif">Aktif</option>
                    <option value="arsip">Arsip</option>
                  </select>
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
              "Simpan Mapel"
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
export default function SubjectModule() {
  const [currentView, setCurrentView] = useState<"list" | "create">("list");

  if (currentView === "create") {
    return <SubjectFormView onCancel={() => setCurrentView("list")} />;
  }

  return <SubjectListView onAddNew={() => setCurrentView("create")} />;
}

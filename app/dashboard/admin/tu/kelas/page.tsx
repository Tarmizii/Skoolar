"use client";

import { useState } from "react";
import {
  ArrowLeft,
  MoreHorizontal,
  Plus,
  Search,
  Eye,
  Pencil,
  UserX,
  Users,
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
type KelasStatus = "aktif" | "nonaktif";

interface Kelas {
  id: string;
  nama: string;
  tingkat: 10 | 11 | 12;
  jurusan: string;
  waliKelas: string;
  mapelWali: string;
  kapasitas: number;
  terisi: number;
  ruangan: string;
  status: KelasStatus;
}

// ── Mock data ──────────────────────────────────────────────────────
const CLASS_DATA: Kelas[] = [
  {
    id: "KLS-001",
    nama: "X-MIPA-1",
    tingkat: 10,
    jurusan: "IPA",
    waliKelas: "Rina Fitriani, S.Pd.",
    mapelWali: "Matematika",
    kapasitas: 36,
    terisi: 34,
    ruangan: "Gedung A, Lt 2 - R.201",
    status: "aktif",
  },
  {
    id: "KLS-002",
    nama: "X-MIPA-2",
    tingkat: 10,
    jurusan: "IPA",
    waliKelas: "Sari Dewi Lestari, S.Pd.",
    mapelWali: "Biologi",
    kapasitas: 36,
    terisi: 35,
    ruangan: "Gedung A, Lt 2 - R.202",
    status: "aktif",
  },
  {
    id: "KLS-003",
    nama: "X-IPS-1",
    tingkat: 10,
    jurusan: "IPS",
    waliKelas: "Ahmad Fauzi, S.Pd.",
    mapelWali: "Bahasa Inggris",
    kapasitas: 36,
    terisi: 30,
    ruangan: "Gedung B, Lt 1 - R.101",
    status: "aktif",
  },
  {
    id: "KLS-004",
    nama: "XI-MIPA-1",
    tingkat: 11,
    jurusan: "IPA",
    waliKelas: "Putri Wulandari, S.Kom.",
    mapelWali: "Informatika",
    kapasitas: 36,
    terisi: 32,
    ruangan: "Gedung A, Lt 3 - R.301",
    status: "aktif",
  },
  {
    id: "KLS-005",
    nama: "XI-SOS-1",
    tingkat: 11,
    jurusan: "IPS",
    waliKelas: "Drs. Supriyadi, M.Pd.",
    mapelWali: "Sosiologi",
    kapasitas: 36,
    terisi: 28,
    ruangan: "Gedung B, Lt 2 - R.203",
    status: "aktif",
  },
  {
    id: "KLS-006",
    nama: "XII-MIPA-1",
    tingkat: 12,
    jurusan: "IPA",
    waliKelas: "Pak Hendra, S.Pd.",
    mapelWali: "Fisika",
    kapasitas: 36,
    terisi: 36,
    ruangan: "Gedung A, Lt 3 - R.302",
    status: "aktif",
  },
  {
    id: "KLS-007",
    nama: "XII-SOS-2",
    tingkat: 12,
    jurusan: "IPS",
    waliKelas: "Bu Kartini, S.Pd.",
    mapelWali: "Ekonomi",
    kapasitas: 36,
    terisi: 31,
    ruangan: "Gedung B, Lt 3 - R.304",
    status: "aktif",
  },
  {
    id: "KLS-008",
    nama: "XII-Bahasa",
    tingkat: 12,
    jurusan: "Bahasa",
    waliKelas: "Ibu Lestari, S.S.",
    mapelWali: "Bahasa Indonesia",
    kapasitas: 30,
    terisi: 18,
    ruangan: "Gedung C, Lt 1 - R.101",
    status: "nonaktif",
  },
];

// Dummy teacher list for form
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

// ── Helpers ────────────────────────────────────────────────────────
function getStatusBadge(status: KelasStatus) {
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

function getTingkatBadge(tingkat: number) {
  const colors: Record<number, string> = {
    10: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-0",
    11: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-0",
    12: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-0",
  };
  return <Badge className={colors[tingkat]}>Kelas {tingkat}</Badge>;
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

function getCapacityPercent(terisi: number, kapasitas: number) {
  return Math.round((terisi / kapasitas) * 100);
}

function getCapacityColor(percent: number) {
  if (percent >= 95) return "bg-red-500";
  if (percent >= 75) return "bg-amber-500";
  return "bg-emerald-500";
}

// ════════════════════════════════════════════════════════════════════
// ── LIST VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function ClassListView({ onAddNew }: { onAddNew: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [tingkatFilter, setTingkatFilter] = useState("semua");
  const [tahunFilter, setTahunFilter] = useState("2025/2026");

  const filtered = CLASS_DATA.filter((k) => {
    const matchSearch =
      searchQuery === "" ||
      k.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.waliKelas.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTingkat =
      tingkatFilter === "semua" || k.tingkat === Number(tingkatFilter);
    return matchSearch && matchTingkat;
  });

  const totalSiswa = CLASS_DATA.reduce((sum, k) => sum + k.terisi, 0);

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
            <BreadcrumbPage>Kelas & Rombel</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Manajemen Rombongan Belajar
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Atur kelas, wali kelas, dan kapasitas siswa.
          </p>
        </div>
        <Button
          size="lg"
          className="h-9 gap-1.5 font-semibold"
          onClick={onAddNew}
        >
          <Plus className="size-4" />
          Buat Kelas Baru
        </Button>
      </div>

      {/* ── Summary cards ─────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 pt-0">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-500/10">
              <Users className="size-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{CLASS_DATA.length}</p>
              <p className="text-xs text-muted-foreground">Total Rombel</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-0">
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10">
              <Users className="size-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalSiswa}</p>
              <p className="text-xs text-muted-foreground">Siswa Terdaftar</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-0">
            <div className="flex size-10 items-center justify-center rounded-lg bg-amber-500/10">
              <Users className="size-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {CLASS_DATA.filter((k) => k.status === "aktif").length}
              </p>
              <p className="text-xs text-muted-foreground">Rombel Aktif</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Filter bar ────────────────────────────────── */}
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center pt-0">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari Nama Kelas / Wali Kelas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 pl-8"
            />
          </div>
          <select
            value={tingkatFilter}
            onChange={(e) => setTingkatFilter(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
          >
            <option value="semua">Semua Tingkat</option>
            <option value="10">Kelas X</option>
            <option value="11">Kelas XI</option>
            <option value="12">Kelas XII</option>
          </select>
          <select
            value={tahunFilter}
            onChange={(e) => setTahunFilter(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
          >
            <option value="2025/2026">TA 2025/2026</option>
            <option value="2024/2025">TA 2024/2025</option>
          </select>
        </CardContent>
      </Card>

      {/* ── Data table ────────────────────────────────── */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Nama Kelas</TableHead>
                <TableHead>Tingkat</TableHead>
                <TableHead>Wali Kelas</TableHead>
                <TableHead>Kapasitas</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12 text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-24 text-center text-muted-foreground"
                  >
                    Tidak ada data kelas ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((kelas) => {
                  const pct = getCapacityPercent(kelas.terisi, kelas.kapasitas);
                  return (
                    <TableRow key={kelas.id}>
                      {/* Nama Kelas */}
                      <TableCell className="pl-4">
                        <div>
                          <p className="text-sm font-semibold">
                            {kelas.nama}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {kelas.ruangan}
                          </p>
                        </div>
                      </TableCell>

                      {/* Tingkat */}
                      <TableCell>{getTingkatBadge(kelas.tingkat)}</TableCell>

                      {/* Wali Kelas */}
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar size="sm">
                            <AvatarFallback className="text-[0.6rem]">
                              {getInitials(kelas.waliKelas)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm leading-tight">
                              {kelas.waliKelas}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {kelas.mapelWali}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      {/* Kapasitas */}
                      <TableCell>
                        <div className="grid gap-1.5 min-w-[120px]">
                          <div className="flex items-center justify-between text-xs">
                            <span>
                              {kelas.terisi} / {kelas.kapasitas} Siswa
                            </span>
                            <span className="text-muted-foreground">
                              {pct}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${getCapacityColor(pct)}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </TableCell>

                      {/* Status */}
                      <TableCell>{getStatusBadge(kelas.status)}</TableCell>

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
                                console.log("Edit:", kelas.id)
                              }
                            >
                              <Pencil className="size-4" />
                              Edit Kelas
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                console.log("Anggota:", kelas.id)
                              }
                            >
                              <Eye className="size-4" />
                              Lihat Anggota Rombel
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              variant="destructive"
                              onClick={() =>
                                console.log("Non-aktifkan:", kelas.id)
                              }
                            >
                              <UserX className="size-4" />
                              Non-aktifkan
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* ── Footer info ───────────────────────────────── */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <p>
          Menampilkan {filtered.length} dari {CLASS_DATA.length} rombel
        </p>
        <p>Tahun Ajaran {tahunFilter}</p>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── FORM VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function ClassFormView({ onCancel }: { onCancel: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Identitas Kelas
  const [namaKelas, setNamaKelas] = useState("");
  const [tingkat, setTingkat] = useState("");
  const [jurusan, setJurusan] = useState("");

  // Wali Kelas
  const [waliKelas, setWaliKelas] = useState("");

  // Kapasitas & Jadwal
  const [kuotaMaksimal, setKuotaMaksimal] = useState("36");
  const [ruangan, setRuangan] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      namaKelas,
      tingkat,
      jurusan,
      waliKelas,
      kuotaMaksimal: Number(kuotaMaksimal),
      ruangan,
    };

    console.log(
      "📤 Data Kelas (simulated POST):",
      JSON.stringify(formData, null, 2)
    );

    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Kelas Berhasil Dibuat!", {
      description: `${namaKelas} telah ditambahkan ke database.`,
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
              Kelas & Rombel
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Buat Kelas Baru</BreadcrumbPage>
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
            Formulir Kelas Baru
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Buat rombongan belajar baru dan tentukan wali kelas.
          </p>
        </div>
      </div>

      {/* ── Form ──────────────────────────────────────── */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="grid gap-8 pt-6">
            {/* ── Section A: Identitas Kelas ───────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">A. Identitas Kelas</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Informasi dasar rombongan belajar
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="grid gap-2">
                  <Label htmlFor="namaKelas">
                    Nama Kelas <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="namaKelas"
                    placeholder="Contoh: X-MIPA-1"
                    value={namaKelas}
                    onChange={(e) => setNamaKelas(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="tingkat">
                    Tingkat <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="tingkat"
                    value={tingkat}
                    onChange={(e) => setTingkat(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Tingkat
                    </option>
                    <option value="10">Kelas 10 (X)</option>
                    <option value="11">Kelas 11 (XI)</option>
                    <option value="12">Kelas 12 (XII)</option>
                  </select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="jurusan">
                    Jurusan / Peminatan{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="jurusan"
                    value={jurusan}
                    onChange={(e) => setJurusan(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Jurusan
                    </option>
                    <option value="IPA">IPA / MIPA</option>
                    <option value="IPS">IPS / Sosial</option>
                    <option value="Bahasa">Bahasa</option>
                    <option value="Merdeka">Kurikulum Merdeka</option>
                  </select>
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section B: Wali Kelas ────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">B. Wali Kelas</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Tentukan guru yang bertanggung jawab atas rombel ini
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="waliKelas">
                    Pilih Wali Kelas{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="waliKelas"
                    value={waliKelas}
                    onChange={(e) => setWaliKelas(e.target.value)}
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
                    Data guru diambil dari modul Guru & Tendik.
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section C: Kapasitas & Ruangan ────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">
                  C. Kapasitas & Ruangan
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Tentukan kuota dan lokasi ruang kelas
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="kuotaMaksimal">
                    Kuota Maksimal <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="kuotaMaksimal"
                    type="number"
                    min={1}
                    max={50}
                    placeholder="36"
                    value={kuotaMaksimal}
                    onChange={(e) => setKuotaMaksimal(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="ruangan">
                    Ruangan <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="ruangan"
                    placeholder="Contoh: Gedung A, Lt 2 - R.201"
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
              "Simpan Kelas"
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
export default function ClassModule() {
  const [currentView, setCurrentView] = useState<"list" | "create">("list");

  if (currentView === "create") {
    return <ClassFormView onCancel={() => setCurrentView("list")} />;
  }

  return <ClassListView onAddNew={() => setCurrentView("create")} />;
}

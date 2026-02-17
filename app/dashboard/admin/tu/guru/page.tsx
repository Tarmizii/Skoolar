"use client";

import { useState } from "react";
import {
  ArrowLeft,
  MoreHorizontal,
  Plus,
  Search,
  Eye,
  Pencil,
  BookOpen,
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
type StatusKepegawaian = "tetap" | "honorer" | "kontrak";
type StatusAktif = "aktif" | "cuti";

interface Teacher {
  id: string;
  nip: string;
  nama: string;
  email: string;
  noHp: string;
  jabatan: string;
  mapelUtama: string;
  statusKepegawaian: StatusKepegawaian;
  statusAktif: StatusAktif;
  jenisPtk: "guru" | "tendik";
}

// ── Mock data ──────────────────────────────────────────────────────
const TEACHERS: Teacher[] = [
  {
    id: "TCH-001",
    nip: "198501012010011001",
    nama: "Drs. Supriyadi, M.Pd.",
    email: "supriyadi@skoolar.id",
    noHp: "0812-3000-1001",
    jabatan: "Kepala Sekolah",
    mapelUtama: "",
    statusKepegawaian: "tetap",
    statusAktif: "aktif",
    jenisPtk: "guru",
  },
  {
    id: "TCH-002",
    nip: "199003152015021002",
    nama: "Rina Fitriani, S.Pd.",
    email: "rina.fitriani@skoolar.id",
    noHp: "0813-4500-2002",
    jabatan: "Guru Mapel",
    mapelUtama: "Matematika",
    statusKepegawaian: "tetap",
    statusAktif: "aktif",
    jenisPtk: "guru",
  },
  {
    id: "TCH-003",
    nip: "198807222012031003",
    nama: "Ahmad Fauzi, S.Pd.",
    email: "ahmad.fauzi@skoolar.id",
    noHp: "0821-7800-3003",
    jabatan: "Guru Mapel",
    mapelUtama: "Bahasa Inggris",
    statusKepegawaian: "tetap",
    statusAktif: "cuti",
    jenisPtk: "guru",
  },
  {
    id: "TCH-004",
    nip: "199505102020012004",
    nama: "Putri Wulandari, S.Kom.",
    email: "putri.wulan@skoolar.id",
    noHp: "0856-1200-4004",
    jabatan: "Guru Mapel",
    mapelUtama: "Informatika",
    statusKepegawaian: "honorer",
    statusAktif: "aktif",
    jenisPtk: "guru",
  },
  {
    id: "TCH-005",
    nip: "199201082018041005",
    nama: "Bambang Setiawan",
    email: "bambang.s@skoolar.id",
    noHp: "0878-9900-5005",
    jabatan: "Staf TU",
    mapelUtama: "",
    statusKepegawaian: "tetap",
    statusAktif: "aktif",
    jenisPtk: "tendik",
  },
  {
    id: "TCH-006",
    nip: "199708142021012006",
    nama: "Sari Dewi Lestari, S.Pd.",
    email: "sari.dewi@skoolar.id",
    noHp: "0895-3300-6006",
    jabatan: "Guru Mapel",
    mapelUtama: "Biologi",
    statusKepegawaian: "kontrak",
    statusAktif: "aktif",
    jenisPtk: "guru",
  },
  {
    id: "TCH-007",
    nip: "198604302014032007",
    nama: "Yuni Rahayu, A.Md.",
    email: "yuni.rahayu@skoolar.id",
    noHp: "0811-6600-7007",
    jabatan: "Pustakawan",
    mapelUtama: "",
    statusKepegawaian: "tetap",
    statusAktif: "aktif",
    jenisPtk: "tendik",
  },
];

// ── Helpers ────────────────────────────────────────────────────────
function getStatusBadge(status: StatusAktif) {
  if (status === "aktif") {
    return (
      <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
        Aktif
      </Badge>
    );
  }
  return (
    <Badge className="bg-gray-500/10 text-gray-600 dark:text-gray-400 border-0">
      Cuti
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

const STATUS_FILTER_OPTIONS = [
  { value: "semua", label: "Semua Status" },
  { value: "tetap", label: "Tetap" },
  { value: "honorer", label: "Honorer" },
  { value: "kontrak", label: "Kontrak" },
];

// ════════════════════════════════════════════════════════════════════
// ── LIST VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function TeacherListView({
  onAddNew,
}: {
  onAddNew: () => void;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("semua");

  const filtered = TEACHERS.filter((t) => {
    const matchSearch =
      searchQuery === "" ||
      t.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.nip.includes(searchQuery);
    const matchStatus =
      statusFilter === "semua" || t.statusKepegawaian === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="grid gap-6">
      {/* ── Breadcrumb ──────────────────────────────── */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">Beranda</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">
              Data Induk
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Guru & Tendik</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Direktori Pengajar & Staf
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Total{" "}
            <span className="font-semibold text-foreground">
              {TEACHERS.length}
            </span>{" "}
            tenaga pendidik & kependidikan
          </p>
        </div>
        <Button
          size="lg"
          className="h-9 gap-1.5 font-semibold"
          onClick={onAddNew}
        >
          <Plus className="size-4" />
          Tambah Pengajar
        </Button>
      </div>

      {/* ── Filter bar ────────────────────────────────── */}
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center pt-0">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari Nama / NIP..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 pl-8"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
          >
            {STATUS_FILTER_OPTIONS.map((opt) => (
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
                <TableHead className="pl-4">Pegawai</TableHead>
                <TableHead>NIP / NIK</TableHead>
                <TableHead>Jabatan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12 text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    Tidak ada data guru/tendik ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((teacher) => (
                  <TableRow key={teacher.id}>
                    {/* Pegawai */}
                    <TableCell className="pl-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="text-xs">
                            {getInitials(teacher.nama)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium leading-tight">
                            {teacher.nama}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {teacher.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* NIP */}
                    <TableCell>
                      <span className="text-sm font-mono text-muted-foreground">
                        {teacher.nip}
                      </span>
                    </TableCell>

                    {/* Jabatan */}
                    <TableCell>
                      <div>
                        <p className="text-sm">{teacher.jabatan}</p>
                        {teacher.mapelUtama && (
                          <p className="text-xs text-muted-foreground">
                            {teacher.mapelUtama}
                          </p>
                        )}
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      {getStatusBadge(teacher.statusAktif)}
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
                              console.log("Detail:", teacher.id)
                            }
                          >
                            <Eye className="size-4" />
                            Lihat Detail
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              console.log("Edit:", teacher.id)
                            }
                          >
                            <Pencil className="size-4" />
                            Edit Data
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() =>
                              console.log("Assign Mapel:", teacher.id)
                            }
                          >
                            <BookOpen className="size-4" />
                            Assign Mapel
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
          Menampilkan {filtered.length} dari {TEACHERS.length} pegawai
        </p>
        <p>Halaman 1 dari 1</p>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── FORM VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function TeacherFormView({ onCancel }: { onCancel: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Identitas
  const [namaLengkap, setNamaLengkap] = useState("");
  const [nipNik, setNipNik] = useState("");
  const [email, setEmail] = useState("");
  const [noHp, setNoHp] = useState("");

  // Kepegawaian
  const [jenisPtk, setJenisPtk] = useState("");
  const [statusKepegawaian, setStatusKepegawaian] = useState("");

  // Tugas Tambahan
  const [isWaliKelas, setIsWaliKelas] = useState(false);
  const [isPembinaEkskul, setIsPembinaEkskul] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      namaLengkap,
      nipNik,
      email,
      noHp,
      jenisPtk,
      statusKepegawaian,
      tugasTambahan: {
        waliKelas: isWaliKelas,
        pembinaEkskul: isPembinaEkskul,
      },
    };

    console.log(
      "📤 Data Guru/Tendik (simulated POST):",
      JSON.stringify(formData, null, 2)
    );

    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Data Pengajar Berhasil Disimpan!", {
      description: `${namaLengkap} telah ditambahkan ke database.`,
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
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">Beranda</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">
              Data Induk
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
              Guru & Tendik
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Tambah Pengajar</BreadcrumbPage>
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
            Formulir Pengajar & Staf
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Pastikan email valid — digunakan sebagai akun login sistem.
          </p>
        </div>
      </div>

      {/* ── Form ──────────────────────────────────────── */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="grid gap-8 pt-6">
            {/* ── Section A: Identitas ─────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">A. Identitas</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Informasi data pribadi pengajar atau staf
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="namaLengkap">
                    Nama Lengkap <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="namaLengkap"
                    placeholder="Contoh: Rina Fitriani, S.Pd."
                    value={namaLengkap}
                    onChange={(e) => setNamaLengkap(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="nipNik">
                    NIP / NIK <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="nipNik"
                    inputMode="numeric"
                    placeholder="Contoh: 198501012010011001"
                    value={nipNik}
                    onChange={(e) =>
                      setNipNik(e.target.value.replace(/\D/g, ""))
                    }
                    required
                    className="h-9"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Contoh: nama@skoolar.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-9"
                  />
                  <p className="text-xs text-muted-foreground">
                    Wajib diisi — digunakan sebagai akun login.
                  </p>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="noHp">No. HP</Label>
                  <Input
                    id="noHp"
                    type="tel"
                    placeholder="Contoh: 08123456789"
                    value={noHp}
                    onChange={(e) => setNoHp(e.target.value)}
                    className="h-9"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section B: Kepegawaian ───────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">B. Kepegawaian</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Jenis tenaga dan status kepegawaian
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="jenisPtk">
                    Jenis PTK <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="jenisPtk"
                    value={jenisPtk}
                    onChange={(e) => setJenisPtk(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Jenis PTK
                    </option>
                    <option value="guru">Guru</option>
                    <option value="tendik">Tenaga Kependidikan</option>
                  </select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="statusKepegawaian">
                    Status Kepegawaian{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="statusKepegawaian"
                    value={statusKepegawaian}
                    onChange={(e) => setStatusKepegawaian(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Status
                    </option>
                    <option value="tetap">Pegawai Tetap</option>
                    <option value="honorer">Honorer</option>
                    <option value="kontrak">Kontrak</option>
                  </select>
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section C: Tugas Tambahan ─────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">C. Tugas Tambahan</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Centang jika pengajar memiliki tugas tambahan
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
                <label
                  htmlFor="waliKelas"
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <input
                    id="waliKelas"
                    type="checkbox"
                    checked={isWaliKelas}
                    onChange={(e) => setIsWaliKelas(e.target.checked)}
                    className="size-4 rounded border-input accent-primary"
                  />
                  <span className="text-sm">Wali Kelas</span>
                </label>

                <label
                  htmlFor="pembinaEkskul"
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <input
                    id="pembinaEkskul"
                    type="checkbox"
                    checked={isPembinaEkskul}
                    onChange={(e) => setIsPembinaEkskul(e.target.checked)}
                    className="size-4 rounded border-input accent-primary"
                  />
                  <span className="text-sm">Pembina Ekskul</span>
                </label>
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
              "Simpan Data"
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
export default function TeacherModule() {
  const [currentView, setCurrentView] = useState<"list" | "create">("list");

  if (currentView === "create") {
    return <TeacherFormView onCancel={() => setCurrentView("list")} />;
  }

  return (
    <TeacherListView onAddNew={() => setCurrentView("create")} />
  );
}

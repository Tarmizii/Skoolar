"use client";

import { useState } from "react";
import {
  ArrowLeft,
  MoreHorizontal,
  Plus,
  Megaphone,
  Pencil,
  Trash2,
  Send,
  Upload,
  FileText,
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
type TargetAudien = "semua" | "guru" | "siswa" | "wali-murid";
type StatusPublikasi = "terbit" | "draft";

interface Pengumuman {
  id: string;
  judul: string;
  tanggal: string;
  target: TargetAudien;
  penulis: string;
  status: StatusPublikasi;
}

// ── Mock data ──────────────────────────────────────────────────────
const ANNOUNCEMENTS: Pengumuman[] = [
  {
    id: "ANN-001",
    judul: "Libur Awal Puasa 1447 H",
    tanggal: "10 Mar 2026",
    target: "semua",
    penulis: "Admin TU",
    status: "terbit",
  },
  {
    id: "ANN-002",
    judul: "Rapat Wali Murid Semester Genap 2025/2026",
    tanggal: "08 Mar 2026",
    target: "wali-murid",
    penulis: "Kepala Sekolah",
    status: "terbit",
  },
  {
    id: "ANN-003",
    judul: "Jadwal UTS Semester Genap — Pemberitahuan Resmi",
    tanggal: "05 Mar 2026",
    target: "semua",
    penulis: "Admin TU",
    status: "terbit",
  },
  {
    id: "ANN-004",
    judul: "Pelatihan Kurikulum Merdeka untuk Tenaga Pendidik",
    tanggal: "01 Mar 2026",
    target: "guru",
    penulis: "Waka Kurikulum",
    status: "terbit",
  },
  {
    id: "ANN-005",
    judul: "Pengumpulan Berkas Siswa Baru Gelombang 2",
    tanggal: "28 Feb 2026",
    target: "siswa",
    penulis: "Admin TU",
    status: "draft",
  },
  {
    id: "ANN-006",
    judul: "Lomba Kebersihan Antar Kelas — Pekan Lingkungan",
    tanggal: "25 Feb 2026",
    target: "siswa",
    penulis: "Pembina OSIS",
    status: "terbit",
  },
  {
    id: "ANN-007",
    judul: "Perubahan Jam Operasional Selama Ramadhan",
    tanggal: "20 Feb 2026",
    target: "semua",
    penulis: "Kepala Sekolah",
    status: "draft",
  },
];

// ── Target label & color config ────────────────────────────────────
const TARGET_CONFIG: Record<
  TargetAudien,
  { label: string; color: string }
> = {
  semua: {
    label: "Semua",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-0",
  },
  guru: {
    label: "Guru",
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-0",
  },
  siswa: {
    label: "Siswa",
    color: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-0",
  },
  "wali-murid": {
    label: "Wali Murid",
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0",
  },
};

const TARGET_FILTER = [
  { value: "semua-filter", label: "Semua Target" },
  { value: "semua", label: "Semua Warga Sekolah" },
  { value: "guru", label: "Khusus Guru" },
  { value: "siswa", label: "Khusus Siswa" },
  { value: "wali-murid", label: "Khusus Wali Murid" },
];

// ── Helpers ────────────────────────────────────────────────────────
function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

// ════════════════════════════════════════════════════════════════════
// ── LIST VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function AnnouncementListView({ onAddNew }: { onAddNew: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [targetFilter, setTargetFilter] = useState("semua-filter");

  const filtered = ANNOUNCEMENTS.filter((a) => {
    const matchSearch = a.judul
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchTarget =
      targetFilter === "semua-filter" || a.target === targetFilter;
    return matchSearch && matchTarget;
  });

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
              Persuratan
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Pengumuman</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Papan Pengumuman Sekolah
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Kelola dan publikasikan pengumuman untuk warga sekolah.
          </p>
        </div>
        <Button
          size="lg"
          className="h-9 gap-1.5 font-semibold"
          onClick={onAddNew}
        >
          <Megaphone className="size-4" />
          Buat Pengumuman Baru
        </Button>
      </div>

      {/* ── Filter bar ────────────────────────────────── */}
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center pt-0">
          <Input
            placeholder="Cari pengumuman..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 max-w-xs"
          />
          <select
            value={targetFilter}
            onChange={(e) => setTargetFilter(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50 max-w-[200px]"
          >
            {TARGET_FILTER.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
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
                <TableHead className="pl-4">Judul</TableHead>
                <TableHead className="w-28">Tanggal</TableHead>
                <TableHead className="w-28">Target</TableHead>
                <TableHead>Penulis</TableHead>
                <TableHead className="w-24">Status</TableHead>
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
                    Tidak ada pengumuman ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => (
                  <TableRow key={item.id}>
                    {/* Judul */}
                    <TableCell className="pl-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-muted shrink-0">
                          <FileText className="size-3.5 text-muted-foreground" />
                        </div>
                        <p className="text-sm font-semibold leading-tight">
                          {item.judul}
                        </p>
                      </div>
                    </TableCell>

                    {/* Tanggal */}
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {item.tanggal}
                      </span>
                    </TableCell>

                    {/* Target */}
                    <TableCell>
                      <Badge className={TARGET_CONFIG[item.target].color}>
                        {TARGET_CONFIG[item.target].label}
                      </Badge>
                    </TableCell>

                    {/* Penulis */}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar size="sm">
                          <AvatarFallback className="text-[0.6rem]">
                            {getInitials(item.penulis)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{item.penulis}</span>
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      {item.status === "terbit" ? (
                        <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
                          Terbit
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="text-muted-foreground"
                        >
                          Draft
                        </Badge>
                      )}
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
                            onClick={() => console.log("Edit:", item.id)}
                          >
                            <Pencil className="size-4" />
                            Edit Pengumuman
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              console.log("Kirim Ulang:", item.id)
                            }
                          >
                            <Send className="size-4" />
                            Kirim Ulang Notifikasi
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => console.log("Hapus:", item.id)}
                          >
                            <Trash2 className="size-4" />
                            Hapus Pengumuman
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
      <p className="text-xs text-muted-foreground">
        Menampilkan {filtered.length} dari {ANNOUNCEMENTS.length} pengumuman •
        Tahun Ajaran 2025/2026
      </p>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── FORM VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function AnnouncementFormView({ onCancel }: { onCancel: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Konten
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");

  // Distribusi
  const [target, setTarget] = useState("");
  const [statusPublikasi, setStatusPublikasi] = useState<
    "terbit" | "draft"
  >("terbit");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      judul,
      isi,
      target,
      statusPublikasi,
      tanggal: new Date().toISOString(),
    };

    console.log(
      "📤 Pengumuman Baru (simulated POST):",
      JSON.stringify(formData, null, 2)
    );

    await new Promise((r) => setTimeout(r, 1000));

    toast.success(
      statusPublikasi === "terbit"
        ? "Pengumuman Berhasil Diterbitkan!"
        : "Pengumuman Disimpan Sebagai Draft.",
      {
        description: judul,
      }
    );

    setIsSubmitting(false);
    setTimeout(() => onCancel(), 1000);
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
              Persuratan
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
              Pengumuman
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Buat Pengumuman</BreadcrumbPage>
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
            Buat Pengumuman Baru
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Tulis dan publikasikan pengumuman ke warga sekolah.
          </p>
        </div>
      </div>

      {/* ── Form ──────────────────────────────────────── */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="grid gap-8 pt-6">
            {/* ── Section A: Konten ─────────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">A. Konten Pengumuman</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Judul dan isi pengumuman yang akan dipublikasikan
                </p>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="judul">
                    Judul Pengumuman{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="judul"
                    placeholder="Contoh: Libur Awal Puasa 1447 H"
                    value={judul}
                    onChange={(e) => setJudul(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="isi">
                    Isi Pengumuman{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <textarea
                    id="isi"
                    placeholder="Tuliskan isi pengumuman secara lengkap di sini..."
                    value={isi}
                    onChange={(e) => setIsi(e.target.value)}
                    required
                    rows={6}
                    className="min-h-[150px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50 resize-y"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section B: Distribusi ──────────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">
                  B. Pengaturan Distribusi
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Target penerima dan status publikasi
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="target">
                    Target Audien{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="target"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Target
                    </option>
                    <option value="semua">Semua Warga Sekolah</option>
                    <option value="guru">Khusus Guru & Tendik</option>
                    <option value="siswa">Khusus Siswa</option>
                    <option value="wali-murid">Khusus Wali Murid</option>
                  </select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="lampiran">Lampiran (Opsional)</Label>
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="lampiran"
                      className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-dashed border-input bg-background px-4 text-sm text-muted-foreground transition-colors hover:bg-muted/50"
                    >
                      <Upload className="size-3.5" />
                      Pilih File
                    </label>
                    <input
                      id="lampiran"
                      type="file"
                      className="hidden"
                      onChange={() =>
                        toast.info("Fitur lampiran akan tersedia segera.")
                      }
                    />
                    <span className="text-xs text-muted-foreground">
                      Belum ada file dipilih
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-3">
                <Label>
                  Status Publikasi{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                  <label className="flex items-center gap-2 cursor-pointer rounded-lg border border-input px-4 py-2.5 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input
                      type="radio"
                      name="statusPublikasi"
                      value="terbit"
                      checked={statusPublikasi === "terbit"}
                      onChange={() => setStatusPublikasi("terbit")}
                      className="accent-primary"
                    />
                    <div>
                      <p className="text-sm font-medium">Terbit Sekarang</p>
                      <p className="text-[0.65rem] text-muted-foreground">
                        Pengumuman langsung dipublikasikan
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer rounded-lg border border-input px-4 py-2.5 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input
                      type="radio"
                      name="statusPublikasi"
                      value="draft"
                      checked={statusPublikasi === "draft"}
                      onChange={() => setStatusPublikasi("draft")}
                      className="accent-primary"
                    />
                    <div>
                      <p className="text-sm font-medium">Simpan Sebagai Draft</p>
                      <p className="text-[0.65rem] text-muted-foreground">
                        Simpan dulu, terbitkan nanti
                      </p>
                    </div>
                  </label>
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
            ) : statusPublikasi === "terbit" ? (
              <>
                <Megaphone className="size-4" />
                Terbitkan Pengumuman
              </>
            ) : (
              "Simpan Draft"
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
export default function AnnouncementModule() {
  const [currentView, setCurrentView] = useState<"list" | "create">("list");

  if (currentView === "create") {
    return <AnnouncementFormView onCancel={() => setCurrentView("list")} />;
  }

  return <AnnouncementListView onAddNew={() => setCurrentView("create")} />;
}

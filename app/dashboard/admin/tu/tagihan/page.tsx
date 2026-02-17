"use client";

import { useState } from "react";
import {
  ArrowLeft,
  MoreHorizontal,
  Plus,
  Eye,
  Send,
  Receipt,
  Wallet,
  AlertCircle,
  CheckCircle2,
  Clock,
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
type StatusPembayaran = "lunas" | "belum-bayar" | "menunggu";

interface Tagihan {
  id: string;
  kodeInvoice: string;
  namaTagihan: string;
  siswa: string;
  kelas: string;
  nominal: number;
  tenggat: string;
  status: StatusPembayaran;
}

// ── Mock data ──────────────────────────────────────────────────────
const BILLING_DATA: Tagihan[] = [
  {
    id: "TAG-001",
    kodeInvoice: "INV/2026/001",
    namaTagihan: "SPP Maret 2026",
    siswa: "Andi Prasetyo",
    kelas: "X-MIPA-1",
    nominal: 500000,
    tenggat: "10 Mar 2026",
    status: "lunas",
  },
  {
    id: "TAG-002",
    kodeInvoice: "INV/2026/002",
    namaTagihan: "SPP Maret 2026",
    siswa: "Bunga Citra Lestari",
    kelas: "X-MIPA-1",
    nominal: 500000,
    tenggat: "10 Mar 2026",
    status: "belum-bayar",
  },
  {
    id: "TAG-003",
    kodeInvoice: "INV/2026/003",
    namaTagihan: "SPP Maret 2026",
    siswa: "Cahya Dewi Pertiwi",
    kelas: "X-MIPA-2",
    nominal: 500000,
    tenggat: "10 Mar 2026",
    status: "menunggu",
  },
  {
    id: "TAG-004",
    kodeInvoice: "INV/2026/004",
    namaTagihan: "Uang Kegiatan LDKS",
    siswa: "Dimas Arya Nugraha",
    kelas: "XI-MIPA-1",
    nominal: 250000,
    tenggat: "15 Mar 2026",
    status: "lunas",
  },
  {
    id: "TAG-005",
    kodeInvoice: "INV/2026/005",
    namaTagihan: "SPP Maret 2026",
    siswa: "Eka Putri Rahayu",
    kelas: "XI-SOS-1",
    nominal: 500000,
    tenggat: "10 Mar 2026",
    status: "belum-bayar",
  },
  {
    id: "TAG-006",
    kodeInvoice: "INV/2026/006",
    namaTagihan: "Seragam Olahraga Baru",
    siswa: "Farhan Rizky Maulana",
    kelas: "X-IPS-1",
    nominal: 350000,
    tenggat: "20 Mar 2026",
    status: "lunas",
  },
  {
    id: "TAG-007",
    kodeInvoice: "INV/2026/007",
    namaTagihan: "SPP Februari 2026",
    siswa: "Gita Nirmala Sari",
    kelas: "XII-MIPA-1",
    nominal: 500000,
    tenggat: "10 Feb 2026",
    status: "belum-bayar",
  },
  {
    id: "TAG-008",
    kodeInvoice: "INV/2026/008",
    namaTagihan: "Uang Gedung Semester 2",
    siswa: "Hadi Wijaya Kusuma",
    kelas: "X-MIPA-1",
    nominal: 1500000,
    tenggat: "01 Mar 2026",
    status: "menunggu",
  },
  {
    id: "TAG-009",
    kodeInvoice: "INV/2026/009",
    namaTagihan: "SPP Maret 2026",
    siswa: "Intan Permata Hati",
    kelas: "XII-SOS-2",
    nominal: 500000,
    tenggat: "10 Mar 2026",
    status: "lunas",
  },
];

// ── Status config ──────────────────────────────────────────────────
const STATUS_CONFIG: Record<
  StatusPembayaran,
  { label: string; color: string; icon: React.ElementType }
> = {
  lunas: {
    label: "Lunas",
    color:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0",
    icon: CheckCircle2,
  },
  "belum-bayar": {
    label: "Belum Bayar",
    color: "bg-red-500/10 text-red-600 dark:text-red-400 border-0",
    icon: AlertCircle,
  },
  menunggu: {
    label: "Menunggu Verifikasi",
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-0",
    icon: Clock,
  },
};

const FILTER_OPTIONS = [
  { value: "semua", label: "Semua Status" },
  { value: "lunas", label: "Lunas" },
  { value: "belum-bayar", label: "Belum Bayar" },
  { value: "menunggu", label: "Menunggu Verifikasi" },
];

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

// ── Helpers ────────────────────────────────────────────────────────
function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(nominal);
}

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
function BillingListView({ onAddNew }: { onAddNew: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("semua");

  const filtered = BILLING_DATA.filter((t) => {
    const matchSearch =
      t.siswa.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.namaTagihan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.kodeInvoice.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus =
      statusFilter === "semua" || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // Summary counts
  const totalNominal = BILLING_DATA.reduce((s, t) => s + t.nominal, 0);
  const totalLunas = BILLING_DATA.filter((t) => t.status === "lunas").reduce(
    (s, t) => s + t.nominal,
    0
  );
  const totalBelum = BILLING_DATA.filter(
    (t) => t.status === "belum-bayar"
  ).reduce((s, t) => s + t.nominal, 0);
  const totalMenunggu = BILLING_DATA.filter(
    (t) => t.status === "menunggu"
  ).reduce((s, t) => s + t.nominal, 0);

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
              Keuangan
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Tagihan</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Manajemen Tagihan & SPP
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Kelola tagihan pembayaran siswa dan rekap keuangan.
          </p>
        </div>
        <Button
          size="lg"
          className="h-9 gap-1.5 font-semibold"
          onClick={onAddNew}
        >
          <Plus className="size-4" />
          Buat Tagihan Baru
        </Button>
      </div>

      {/* ── Summary cards ─────────────────────────────── */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 py-3 px-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-500/10">
              <Wallet className="size-5 text-blue-600" />
            </div>
            <div>
              <p className="text-lg font-bold">{formatRupiah(totalNominal)}</p>
              <p className="text-[0.65rem] text-muted-foreground">
                Total Tagihan
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-3 px-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10">
              <CheckCircle2 className="size-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-emerald-600">
                {formatRupiah(totalLunas)}
              </p>
              <p className="text-[0.65rem] text-muted-foreground">
                Terbayar (Lunas)
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-3 px-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-red-500/10">
              <AlertCircle className="size-5 text-red-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-red-600">
                {formatRupiah(totalBelum)}
              </p>
              <p className="text-[0.65rem] text-muted-foreground">
                Belum Dibayar
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-3 px-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10">
              <Clock className="size-5 text-amber-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-amber-600">
                {formatRupiah(totalMenunggu)}
              </p>
              <p className="text-[0.65rem] text-muted-foreground">
                Menunggu Verifikasi
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Filter bar ────────────────────────────────── */}
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center pt-0">
          <Input
            placeholder="Cari siswa, tagihan, atau invoice..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 max-w-xs"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50 max-w-[220px]"
          >
            {FILTER_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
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
                <TableHead className="pl-4 w-36">Kode Invoice</TableHead>
                <TableHead>Nama Tagihan</TableHead>
                <TableHead>Siswa</TableHead>
                <TableHead className="w-32">Nominal</TableHead>
                <TableHead className="w-28">Tenggat</TableHead>
                <TableHead className="w-36">Status</TableHead>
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
                    Tidak ada tagihan ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => {
                  const statusCfg = STATUS_CONFIG[item.status];
                  return (
                    <TableRow key={item.id}>
                      {/* Kode Invoice */}
                      <TableCell className="pl-4">
                        <div className="flex items-center gap-2">
                          <Receipt className="size-3.5 text-muted-foreground shrink-0" />
                          <span className="text-sm font-mono font-medium">
                            {item.kodeInvoice}
                          </span>
                        </div>
                      </TableCell>

                      {/* Nama Tagihan */}
                      <TableCell>
                        <p className="text-sm font-semibold">
                          {item.namaTagihan}
                        </p>
                      </TableCell>

                      {/* Siswa */}
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar size="sm">
                            <AvatarFallback className="text-[0.6rem]">
                              {getInitials(item.siswa)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium leading-tight">
                              {item.siswa}
                            </p>
                            <p className="text-[0.65rem] text-muted-foreground">
                              {item.kelas}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      {/* Nominal */}
                      <TableCell>
                        <span className="text-sm font-semibold">
                          {formatRupiah(item.nominal)}
                        </span>
                      </TableCell>

                      {/* Tenggat */}
                      <TableCell>
                        <span className="text-sm text-muted-foreground">
                          {item.tenggat}
                        </span>
                      </TableCell>

                      {/* Status */}
                      <TableCell>
                        <Badge className={statusCfg.color}>
                          {statusCfg.label}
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
                                console.log("Lihat Bukti:", item.id)
                              }
                            >
                              <Eye className="size-4" />
                              Lihat Bukti Bayar
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() =>
                                console.log("Kirim WA:", item.id)
                              }
                            >
                              <Send className="size-4" />
                              Kirim Pengingat WA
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

      {/* ── Footer info ────────────────────────────── */}
      <p className="text-xs text-muted-foreground">
        Menampilkan {filtered.length} dari {BILLING_DATA.length} tagihan •
        Tahun Ajaran 2025/2026
      </p>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── FORM VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function BillingFormView({ onCancel }: { onCancel: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Rincian
  const [jenisTagihan, setJenisTagihan] = useState("");
  const [judulTagihan, setJudulTagihan] = useState("");
  const [nominal, setNominal] = useState("");
  const [jatuhTempo, setJatuhTempo] = useState("");

  // Target
  const [target, setTarget] = useState("");
  const [selectedKelas, setSelectedKelas] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      jenisTagihan,
      judulTagihan,
      nominal: Number(nominal),
      jatuhTempo,
      target,
      kelas: target === "per-kelas" ? selectedKelas : null,
    };

    console.log(
      "📤 Tagihan Massal (simulated POST):",
      JSON.stringify(formData, null, 2)
    );

    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Tagihan Berhasil Dibuat!", {
      description: `${judulTagihan} — ${formatRupiah(Number(nominal))}`,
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
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">
              Beranda
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">
              Keuangan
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
              Tagihan
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Buat Tagihan Massal</BreadcrumbPage>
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
            Buat Tagihan Massal
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Buat tagihan untuk banyak siswa sekaligus berdasarkan kelas atau
            seluruh sekolah.
          </p>
        </div>
      </div>

      {/* ── Form ──────────────────────────────────────── */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="grid gap-8 pt-6">
            {/* ── Section A: Rincian Tagihan ─────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">A. Rincian Tagihan</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Jenis, judul, nominal, dan tenggat pembayaran
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="jenisTagihan">
                    Jenis Tagihan{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="jenisTagihan"
                    value={jenisTagihan}
                    onChange={(e) => setJenisTagihan(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Jenis Tagihan
                    </option>
                    <option value="spp-bulanan">SPP Bulanan</option>
                    <option value="uang-gedung">Uang Gedung</option>
                    <option value="seragam">Seragam</option>
                    <option value="kegiatan">Kegiatan</option>
                  </select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="judulTagihan">
                    Judul Tagihan{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="judulTagihan"
                    placeholder="Contoh: SPP April 2026"
                    value={judulTagihan}
                    onChange={(e) => setJudulTagihan(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="nominal">
                    Nominal (Rp){" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="nominal"
                    type="number"
                    placeholder="500000"
                    value={nominal}
                    onChange={(e) => setNominal(e.target.value)}
                    required
                    min={0}
                    className="h-9"
                  />
                  {nominal && Number(nominal) > 0 && (
                    <p className="text-xs text-muted-foreground">
                      = {formatRupiah(Number(nominal))}
                    </p>
                  )}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="jatuhTempo">
                    Tanggal Jatuh Tempo{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="jatuhTempo"
                    type="date"
                    value={jatuhTempo}
                    onChange={(e) => setJatuhTempo(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section B: Target Penerima ─────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">B. Target Penerima</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Tentukan siapa yang menerima tagihan ini
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="target">
                    Target <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="target"
                    value={target}
                    onChange={(e) => {
                      setTarget(e.target.value);
                      setSelectedKelas("");
                    }}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Target
                    </option>
                    <option value="satu-sekolah">Satu Sekolah</option>
                    <option value="per-kelas">Per Kelas</option>
                    <option value="per-siswa">Per Siswa</option>
                  </select>
                </div>

                {target === "per-kelas" && (
                  <div className="grid gap-2">
                    <Label htmlFor="selectedKelas">
                      Pilih Kelas{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <select
                      id="selectedKelas"
                      value={selectedKelas}
                      onChange={(e) => setSelectedKelas(e.target.value)}
                      required
                      className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                    >
                      <option value="" disabled>
                        Pilih Kelas
                      </option>
                      {CLASS_OPTIONS.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {target && (
                <div className="flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-800 dark:bg-blue-950/30">
                  <Receipt className="size-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
                    {target === "satu-sekolah" && (
                      <>
                        Tagihan akan dibuat untuk{" "}
                        <span className="font-bold">seluruh siswa</span> di
                        semua kelas. Masing-masing siswa mendapat invoice
                        terpisah.
                      </>
                    )}
                    {target === "per-kelas" && (
                      <>
                        Tagihan akan otomatis muncul di aplikasi Orang Tua
                        siswa{" "}
                        <span className="font-bold">
                          {selectedKelas
                            ? `kelas ${selectedKelas}`
                            : "kelas terpilih"}
                        </span>
                        .
                      </>
                    )}
                    {target === "per-siswa" && (
                      <>
                        Mode pembuatan tagihan untuk{" "}
                        <span className="font-bold">siswa individu</span>.
                        Fitur pencarian siswa akan tersedia segera.
                      </>
                    )}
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
                Membuat Tagihan…
              </>
            ) : (
              <>
                <Plus className="size-4" />
                Buat Tagihan
              </>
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
export default function FinanceModule() {
  const [currentView, setCurrentView] = useState<"list" | "create">("list");

  if (currentView === "create") {
    return <BillingFormView onCancel={() => setCurrentView("list")} />;
  }

  return <BillingListView onAddNew={() => setCurrentView("create")} />;
}

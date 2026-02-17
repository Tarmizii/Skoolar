"use client";

import { useState } from "react";
import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Calendar,
  CreditCard,
  Download,
  FileText,
  Users,
  School,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// ── Types ──────────────────────────────────────────────────────────

interface FinancialRecord {
  id: string;
  tanggal: string;
  kategori: string;
  deskripsi: string;
  nominal: number;
  tipe: "masuk" | "keluar";
}

// ── Mock Data ──────────────────────────────────────────────────────

const FIN_RECORDS: FinancialRecord[] = [
  {
    id: "TRX-001",
    tanggal: "2024-03-01",
    kategori: "SPP Siswa",
    deskripsi: "Pembayaran SPP Maret - Andi (X-A)",
    nominal: 500000,
    tipe: "masuk",
  },
  {
    id: "TRX-002",
    tanggal: "2024-03-02",
    kategori: "Uang Gedung",
    deskripsi: "Cicilan 2 - Budi (X-B)",
    nominal: 1500000,
    tipe: "masuk",
  },
  {
    id: "TRX-003",
    tanggal: "2024-03-03",
    kategori: "Operasional",
    deskripsi: "Beli ATK Kantor",
    nominal: 250000,
    tipe: "keluar",
  },
  {
    id: "TRX-004",
    tanggal: "2024-03-04",
    kategori: "Gaji Guru Honorer",
    deskripsi: "Gaji Bulan Februari",
    nominal: 3500000,
    tipe: "keluar",
  },
  {
    id: "TRX-005",
    tanggal: "2024-03-05",
    kategori: "SPP Siswa",
    deskripsi: "Pembayaran SPP Maret - Citra (XI-A)",
    nominal: 500000,
    tipe: "masuk",
  },
];

const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

// ════════════════════════════════════════════════════════════════════
// ── COMPONENT: FINANCIAL REPORT ────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function FinancialReportSection() {
  const [bulan, setBulan] = useState("3");
  const [tahun, setTahun] = useState("2024");

  const totalMasuk = FIN_RECORDS.filter((r) => r.tipe === "masuk").reduce(
    (acc, curr) => acc + curr.nominal,
    0
  );
  const totalKeluar = FIN_RECORDS.filter((r) => r.tipe === "keluar").reduce(
    (acc, curr) => acc + curr.nominal,
    0
  );
  const cashflow = totalMasuk - totalKeluar;

  const handleDownload = (format: "pdf" | "excel") => {
    console.log(`Downloading Financial Report in ${format.toUpperCase()}...`);
    alert(`Sedang mengunduh Laporan Keuangan (${format.toUpperCase()})...`);
    // Logic generation would go here
  };

  return (
    <div className="space-y-6">
      {/* ── Filter Bar ────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-muted/30 p-4 rounded-lg border">
        <div className="flex items-center gap-3">
          <div className="grid gap-1">
            <span className="text-xs font-semibold text-muted-foreground">
              Bulan
            </span>
            <select
              className="h-9 w-[140px] rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              value={bulan}
              onChange={(e) => setBulan(e.target.value)}
            >
              <option value="1">Januari</option>
              <option value="2">Februari</option>
              <option value="3">Maret</option>
              <option value="4">April</option>
              {/* Add more months */}
            </select>
          </div>
          <div className="grid gap-1">
            <span className="text-xs font-semibold text-muted-foreground">
              Tahun
            </span>
            <select
              className="h-9 w-[100px] rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              value={tahun}
              onChange={(e) => setTahun(e.target.value)}
            >
              <option value="2023">2023</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDownload("excel")}
          >
            <Download className="mr-2 size-4" /> Excel
          </Button>
          <Button size="sm" onClick={() => handleDownload("pdf")}>
            <Download className="mr-2 size-4" /> PDF
          </Button>
        </div>
      </div>

      {/* ── Summary Cards ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Pemasukan
            </CardTitle>
            <ArrowDownLeft className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {formatRupiah(totalMasuk)}
            </div>
            <p className="text-xs text-muted-foreground">
              +12% dari bulan lalu
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Pengeluaran
            </CardTitle>
            <ArrowUpRight className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-600">
              {formatRupiah(totalKeluar)}
            </div>
            <p className="text-xs text-muted-foreground">
              Operasional & Gaji
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Cashflow Bersih
            </CardTitle>
            <CreditCard className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {formatRupiah(cashflow)}
            </div>
            <p className="text-xs text-muted-foreground">
              Surplus Anggaran
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ── Detail Table ──────────────────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Rincian Transaksi
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Tanggal</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Deskripsi</TableHead>
                <TableHead className="text-right pr-6">Nominal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {FIN_RECORDS.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="pl-6 font-medium">
                    {formatDate(item.tanggal)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={
                        item.tipe === "masuk"
                          ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                          : "bg-rose-100 text-rose-700 hover:bg-rose-100"
                      }
                    >
                      {item.kategori}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {item.deskripsi}
                  </TableCell>
                  <TableCell
                    className={`text-right pr-6 font-semibold ${
                      item.tipe === "masuk"
                        ? "text-emerald-600"
                        : "text-rose-600"
                    }`}
                  >
                    {item.tipe === "masuk" ? "+" : "-"} {formatRupiah(item.nominal)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── COMPONENT: ACADEMIC REPORT ─────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function AcademicReportSection() {
  const [kelas, setKelas] = useState("X-A");
  const [semester, setSemester] = useState("ganjil");

  const handleDownloadLeger = () => {
    console.log("Downloading Leger Nilai PDF...");
    alert("Sedang mengunduh Leger Nilai (PDF)...");
  };

  return (
    <div className="space-y-6">
      {/* ── Filter Bar ────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-muted/30 p-4 rounded-lg border">
        <div className="flex items-center gap-3">
          <div className="grid gap-1">
            <span className="text-xs font-semibold text-muted-foreground">
              Kelas
            </span>
            <select
              className="h-9 w-[140px] rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
            >
              <option value="X-A">X-MIPA-1</option>
              <option value="X-B">X-MIPA-2</option>
              <option value="XI-A">XI-IPS-1</option>
            </select>
          </div>
          <div className="grid gap-1">
            <span className="text-xs font-semibold text-muted-foreground">
              Semester
            </span>
            <select
              className="h-9 w-[140px] rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              <option value="ganjil">Ganjil 2023/2024</option>
              <option value="genap">Genap 2023/2024</option>
            </select>
          </div>
        </div>
        <Button onClick={handleDownloadLeger}>
          <FileText className="mr-2 size-4" /> Unduh Leger Nilai
        </Button>
      </div>

      {/* ── Summary Cards ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Rata-rata Nilai Kelas
            </CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82.5</div>
            <p className="text-xs text-muted-foreground">
              Meningkat 2.1 poin
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Siswa Remedial
            </CardTitle>
            <Users className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">3 Siswa</div>
            <p className="text-xs text-muted-foreground">
              Butuh perhatian khusus
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Kehadiran Rata-rata
            </CardTitle>
            <Calendar className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">96%</div>
            <p className="text-xs text-muted-foreground">
              Sangat Baik
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ── Preview Content ──────────────────────────────────────── */}
      <Card className="bg-muted/10 border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
          <FileText className="size-12 mb-4 opacity-50" />
          <h3 className="text-lg font-semibold text-foreground">
            Pratinjau Leger Nilai
          </h3>
          <p className="max-w-md mx-auto mt-2 mb-6">
            Laporan akademik lengkap tersedia dalam format PDF yang siap cetak.
            Klik tombol &quot;Unduh Leger Nilai&quot; di atas untuk mengunduh dokumen.
          </p>
          <Button variant="outline" disabled>
            Lihat Pratinjau (Coming Soon)
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── MAIN PAGE ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

export default function ReportCenterPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Pusat Laporan</h1>
        <p className="text-muted-foreground">
          Akses laporan keuangan dan akademik sekolah secara real-time.
        </p>
      </div>

      <Tabs defaultValue="keuangan" className="space-y-6">
        <TabsList className="bg-background border">
          <TabsTrigger value="keuangan" className="gap-2">
            <BarChart3 className="size-4" />
            Laporan Keuangan
          </TabsTrigger>
          <TabsTrigger value="akademik" className="gap-2">
            <School className="size-4" />
            Laporan Akademik
          </TabsTrigger>
        </TabsList>

        <TabsContent value="keuangan" className="focus-visible:outline-none">
          <FinancialReportSection />
        </TabsContent>

        <TabsContent value="akademik" className="focus-visible:outline-none">
          <AcademicReportSection />
        </TabsContent>
      </Tabs>
    </div>
  );
}

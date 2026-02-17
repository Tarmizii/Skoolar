"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { Button } from "@/components/ui/button";
import { FileDown, TrendingUp, TrendingDown, Medal, AlertTriangle } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Legend
} from "recharts";

// Mock Data
const SUBJECT_PERFORMANCE = [
  { name: "Matematika", avg: 78, kkm: 75 },
  { name: "B. Indo", avg: 85, kkm: 75 },
  { name: "B. Ing", avg: 82, kkm: 75 },
  { name: "Fisika", avg: 76, kkm: 78 },
  { name: "Kimia", avg: 79, kkm: 78 },
  { name: "Biologi", avg: 81, kkm: 78 },
  { name: "Ekonomi", avg: 84, kkm: 80 },
];

const SEMESTER_TREND = [
  { semester: "Sem 1", kelasX: 78, kelasXI: 80, kelasXII: 82 },
  { semester: "Sem 2", kelasX: 79, kelasXI: 81, kelasXII: 83 },
  { semester: "Sem 3", kelasX: 80, kelasXI: 82, kelasXII: 84 },
  { semester: "Sem 4", kelasX: 81, kelasXI: 82, kelasXII: 85 },
  { semester: "Sem 5", kelasX: 82, kelasXI: 83, kelasXII: 86 },
];

export default function StatistikLaporanPage() {
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kurikulum"
        items={[{ label: "Statistik & Laporan" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Statistik & Laporan</h1>
        <p className="text-muted-foreground">
          Analisis performa akademik dan pusat unduhan laporan.
        </p>
      </div>

      {/* ── Summary Cards ─────────────────────────────────────────────── */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rata-rata Sekolah</CardTitle>
                <TrendingUp className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">81.5</div>
                <p className="text-xs text-muted-foreground">+1.2 dari semester lalu</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Siswa Remedial</CardTitle>
                <AlertTriangle className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">45</div>
                <p className="text-xs text-muted-foreground">12% dari total siswa</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mapel Terendah</CardTitle>
                <TrendingDown className="h-4 w-4 text-rose-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Fisika</div>
                <p className="text-xs text-muted-foreground">Rata-rata: 76.0</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Siswa Berprestasi</CardTitle>
                <Medal className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">28</div>
                <p className="text-xs text-muted-foreground">Rata-rata nilai {'>'} 90</p>
            </CardContent>
        </Card>
      </div>

      {/* ── Charts Section ────────────────────────────────────────────── */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Bar Chart: Subject Performance */}
        <Card>
            <CardHeader>
                <CardTitle>Performa Mata Pelajaran</CardTitle>
                <CardDescription>Perbandingan rata-rata nilai vs KKM</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SUBJECT_PERFORMANCE}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="avg" name="Rata-rata" fill="#0f172a" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="kkm" name="KKM" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        {/* Line Chart: Semester Trend */}
        <Card>
            <CardHeader>
                <CardTitle>Tren Akademik</CardTitle>
                <CardDescription>Perkembangan nilai rata-rata per angkatan</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={SEMESTER_TREND}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="semester" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} domain={[60, 100]} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="kelasX" name="Kelas X" stroke="#2563eb" strokeWidth={2} />
                        <Line type="monotone" dataKey="kelasXI" name="Kelas XI" stroke="#16a34a" strokeWidth={2} />
                        <Line type="monotone" dataKey="kelasXII" name="Kelas XII" stroke="#d97706" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>

      {/* ── Reports Center ────────────────────────────────────────────── */}
      <Card>
        <CardHeader>
            <CardTitle>Pusat Laporan</CardTitle>
            <CardDescription>Unduh dokumen laporan akademik dalam format PDF atau Excel.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
                {[
                    { title: "Leger Nilai Lengkap", desc: "Rekap nilai seluruh siswa per kelas", type: "XLSX" },
                    { title: "Statistik Kelulusan", desc: "Laporan analisis ketuntasan belajar", type: "PDF" },
                    { title: "Rapor Evaluasi Kurikulum", desc: "Evaluasi ketercapaian target kurikulum", type: "PDF" },
                    { title: "Daftar Siswa Remedial", desc: "List siswa di bawah KKM per mapel", type: "XLSX" },
                    { title: "Arsip Nilai Semester Lalu", desc: "Data historis nilai akademik", type: "ZIP" },
                    { title: "Jurnal Mengajar Guru", desc: "Rekap aktivitas pengajaran guru", type: "PDF" },
                ].map((report, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="space-y-1">
                            <h4 className="font-semibold text-sm">{report.title}</h4>
                            <p className="text-xs text-muted-foreground">{report.desc}</p>
                        </div>
                        <Button variant="outline" size="icon" className="h-8 w-8">
                            <FileDown className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}

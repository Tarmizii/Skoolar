"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { Button } from "@/components/ui/button";
import { FileDown, Printer } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

// Mock Data
const ASSET_CONDITION = [
  { name: "Baik", value: 1231, color: "#10b981" },
  { name: "Rusak", value: 12, color: "#f43f5e" },
  { name: "Perbaikan", value: 5, color: "#f59e0b" },
];

const ASSETS_BY_CATEGORY = [
  { name: "Elektronik", count: 450 },
  { name: "Furniture", count: 800 },
  { name: "Alat Lab", count: 320 },
  { name: "Olahraga", count: 150 },
  { name: "Buku/Perpustakaan", count: 2500 },
];

export default function LaporanPage() {
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/sarpras"
        items={[{ label: "Laporan & Statistik" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Laporan Sarpras</h1>
        <p className="text-muted-foreground">
          Analisis kondisi aset dan unduh laporan inventaris.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
         {/* Pie Chart: Asset Condition */}
         <Card>
            <CardHeader>
                <CardTitle>Kondisi Aset Keseluruhan</CardTitle>
                <CardDescription>Persentase kondisi barang inventaris.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                        <Pie
                            data={ASSET_CONDITION}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {ASSET_CONDITION.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </RechartsPieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        {/* Bar Chart: Assets by Category */}
        <Card>
            <CardHeader>
                <CardTitle>Aset per Kategori</CardTitle>
                <CardDescription>Jumlah item berdasarkan jenis barang.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ASSETS_BY_CATEGORY} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                        <XAxis type="number" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis dataKey="name" type="category" width={100} fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip />
                        <Bar dataKey="count" name="Jumlah Item" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>

      {/* ── Reports Center ────────────────────────────────────────────── */}
      <Card>
        <CardHeader>
            <CardTitle>Unduh Laporan</CardTitle>
            <CardDescription>Arsip laporan inventaris dan pemeliharaan.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
                {[
                    { title: "Laporan Inventaris Lengkap", desc: "Daftar seluruh aset sekolah", type: "XLSX" },
                    { title: "Laporan Barang Rusak", desc: "List aset kondisi rusak/perbaikan", type: "PDF" },
                    { title: "Jadwal Pemeliharaan", desc: "Agenda maintenance tahunan", type: "PDF" },
                    { title: "Rekap Tiket Kerusakan", desc: "Statistik aduan kerusakan", type: "XLSX" },
                    { title: "Audit Aset Semester Ganjil", desc: "Hasil audit fisik terakhir", type: "PDF" },
                    { title: "Pengadaan Barang Baru", desc: "Riwayat pembelian aset tahun berjalan", type: "XLSX" },
                ].map((report, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="space-y-1">
                            <h4 className="font-semibold text-sm">{report.title}</h4>
                            <p className="text-xs text-muted-foreground">{report.desc}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                                <Printer className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="icon" className="h-8 w-8">
                                <FileDown className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}

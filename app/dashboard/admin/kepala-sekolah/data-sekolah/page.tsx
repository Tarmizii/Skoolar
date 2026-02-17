"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { TrendingUp, TrendingDown, DollarSign, GraduationCap } from "lucide-react";

export default function DataSekolahPage() {
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kepala-sekolah"
        items={[{ label: "Data Akademik & Keuangan" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Data Sekolah</h1>
        <p className="text-muted-foreground">
          Analisis mendalam performa akademik siswa dan kesehatan finansial sekolah.
        </p>
      </div>

      <Tabs defaultValue="akademik" className="space-y-4">
        <TabsList>
            <TabsTrigger value="akademik">Akademik</TabsTrigger>
            <TabsTrigger value="keuangan">Keuangan</TabsTrigger>
        </TabsList>

        <TabsContent value="akademik" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Rata-rata Nilai Sekolah</CardTitle>
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">82.5</div>
                        <p className="text-xs text-muted-foreground">+2.1% dari semester lalu</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Tingkat Kelulusan</CardTitle>
                        <TrendingUp className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">98.5%</div>
                        <p className="text-xs text-muted-foreground">Target: 100%</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Performa Akademik per Angkatan</CardTitle>
                    <CardDescription>Perbandingan rata-rata nilai semester.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                         {['Kelas X', 'Kelas XI', 'Kelas XII'].map((label, i) => (
                             <div key={i} className="flex items-center gap-4">
                                <div className="w-20 text-sm font-medium">{label}</div>
                                <div className="flex-1 h-3 bg-secondary rounded-full">
                                    <div className="h-3 bg-blue-500 rounded-full" style={{ width: `${80 + i * 2}%` }}></div>
                                </div>
                                <div className="w-10 text-sm font-bold text-right">{80 + i * 2}</div>
                             </div>
                         ))}
                    </div>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="keuangan" className="space-y-4">
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Pemasukan (YTD)</CardTitle>
                        <DollarSign className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Rp 1.2M</div>
                        <p className="text-xs text-muted-foreground">+12% vs tahun lalu</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Pengeluaran (YTD)</CardTitle>
                        <TrendingDown className="h-4 w-4 text-rose-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Rp 850jt</div>
                        <p className="text-xs text-muted-foreground">Operasional & Gaji</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Komposisi Pemasukan</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex justify-between text-sm">
                                <span>SPP Bulanan</span>
                                <span className="font-semibold">65%</span>
                            </div>
                            <div className="w-full bg-secondary h-2 rounded-full">
                                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                            </div>
                             <div className="flex justify-between text-sm">
                                <span>Uang Pangkal/Gedung</span>
                                <span className="font-semibold">25%</span>
                            </div>
                            <div className="w-full bg-secondary h-2 rounded-full">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                            </div>
                             <div className="flex justify-between text-sm">
                                <span>Bantuan Pemerintah (BOS)</span>
                                <span className="font-semibold">10%</span>
                            </div>
                            <div className="w-full bg-secondary h-2 rounded-full">
                                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Efisiensi Anggaran</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-center py-6">
                            <div className="text-center">
                                <div className="text-4xl font-bold text-emerald-600">Surplus</div>
                                <div className="text-xl font-semibold mt-2">Rp 350.000.000</div>
                                <p className="text-sm text-muted-foreground mt-2">Dana cadangan operasional yang tersedia.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

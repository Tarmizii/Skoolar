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
import { TrendingUp, Award, GraduationCap, BarChart } from "lucide-react";

export default function MonitoringAkademikPage() {
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/owner"
        items={[{ label: "Monitoring Akademik Lintas Sekolah" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Monitoring Akademik</h1>
        <p className="text-muted-foreground">
          Perbandingan performa akademik antar unit sekolah.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rata-rata Nilai Yayasan</CardTitle>
                <Award className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">84.2</div>
                <p className="text-xs text-muted-foreground">Naik 1.5 poin dari semester lalu</p>
            </CardContent>
         </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Kelulusan</CardTitle>
                <GraduationCap className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">99.5%</div>
                <p className="text-xs text-muted-foreground">Tahun Ajaran 2023/2024</p>
            </CardContent>
         </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Prestasi Siswa</CardTitle>
                <TrendingUp className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">128</div>
                <p className="text-xs text-muted-foreground">Penghargaan tingkat Kota/Provinsi/Nasional</p>
            </CardContent>
         </Card>
      </div>

      <Tabs defaultValue="rata-rata" className="space-y-4">
        <TabsList>
            <TabsTrigger value="rata-rata">Rata-rata Nilai</TabsTrigger>
            <TabsTrigger value="kelulusan">Tingkat Kelulusan</TabsTrigger>
        </TabsList>

        <TabsContent value="rata-rata">
            <Card>
                <CardHeader>
                    <CardTitle>Perbandingan Rata-rata Nilai Siswa</CardTitle>
                    <CardDescription>Berdasarkan nilai rapor semester terakhir.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between mb-1 text-sm font-medium">
                                <span>SD Skoolar Unggul</span>
                                <span>88.5</span>
                            </div>
                             <div className="w-full bg-secondary rounded-full h-3">
                                <div className="bg-emerald-500 h-3 rounded-full" style={{ width: '88.5%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-1 text-sm font-medium">
                                <span>SMP Skoolar Cendekia</span>
                                <span>82.0</span>
                            </div>
                             <div className="w-full bg-secondary rounded-full h-3">
                                <div className="bg-blue-500 h-3 rounded-full" style={{ width: '82%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-1 text-sm font-medium">
                                <span>SMA Skoolar Future</span>
                                <span>81.5</span>
                            </div>
                             <div className="w-full bg-secondary rounded-full h-3">
                                <div className="bg-purple-500 h-3 rounded-full" style={{ width: '81.5%' }}></div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="kelulusan">
             <Card>
                <CardHeader>
                    <CardTitle>Persentase Kelulusan</CardTitle>
                    <CardDescription>Tingkat kelulusan ujian akhir.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-emerald-50/50">
                            <div className="text-3xl font-bold text-emerald-600">100%</div>
                            <div className="text-sm font-medium mt-1">SD</div>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-blue-50/50">
                             <div className="text-3xl font-bold text-blue-600">99%</div>
                            <div className="text-sm font-medium mt-1">SMP</div>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-purple-50/50">
                             <div className="text-3xl font-bold text-purple-600">99.5%</div>
                            <div className="text-sm font-medium mt-1">SMA</div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

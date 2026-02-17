"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpen, Users, FileText, Monitor } from "lucide-react";

export default function AdminKurikulumDashboard() {
  const stats = [
    {
      title: "Total Mata Pelajaran",
      value: "42",
      description: "Aktif semester ini",
      icon: BookOpen,
      trend: "+2 Mapel Baru",
      trendColor: "text-emerald-500",
    },
    {
      title: "Input Nilai Guru",
      value: "85%",
      description: "Progress input nilai",
      icon: Users,
      trend: "45/52 Guru Selesai",
      trendColor: "text-blue-500",
    },
    {
      title: "Kurikulum Aktif",
      value: "Merdeka",
      description: "Tahun Ajaran 2025/2026",
      icon: FileText,
      trend: "Fase E & F",
      trendColor: "text-amber-500",
    },
    {
      title: "Status Rapor",
      value: "Proses",
      description: "Menunggu validasi",
      icon: Monitor,
      trend: "H-5 Pembagian",
      trendColor: "text-rose-500",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Kurikulum</h1>
        <p className="text-muted-foreground">
          Ringkasan aktivitas akademik dan kurikulum sekolah.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
                <p className={`text-xs font-medium mt-1 ${stat.trendColor}`}>
                  {stat.trend}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Placeholder for charts or recent activity */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Progress Input Nilai per Kelas</CardTitle>
            <CardDescription>
              Aktivitas input nilai oleh guru mata pelajaran.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center border rounded bg-muted/10">
            <p className="text-muted-foreground text-sm">Grafik Progress Input Nilai (Placeholder)</p>
          </CardContent>
        </Card>
        <Card className="col-span-3">
           <CardHeader>
            <CardTitle>Jadwal Akademik Terdekat</CardTitle>
            <CardDescription>
              Agenda penting kurikulum bulan ini.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { date: "20 Feb", event: "Batas Input Nilai", type: "Urgent" },
              { date: "22 Feb", event: "Rapat Validasi Nilai", type: "Rapat" },
              { date: "25 Feb", event: "Cetak Rapor", type: "Admin" },
            ].map((item, idx) => (
               <div key={idx} className="flex items-center justify-between p-3 border rounded bg-card">
                  <div>
                    <div className="font-semibold text-sm">{item.event}</div>
                    <div className="text-xs text-muted-foreground">{item.date}</div>
                  </div>
                  <span className="text-[10px] px-2 py-1 bg-primary/10 text-primary rounded-full">{item.type}</span>
               </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

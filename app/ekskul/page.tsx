"use client";

import {
  Users,
  CalendarDays,
  Trophy,
  Activity,
  Award
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";

export default function EkskulDashboardPage() {
  const stats = [
    {
      title: "Total Peserta",
      value: "42",
      description: "Siswa aktif",
      icon: Users,
      trend: "+2 minggu ini",
    },
    {
      title: "Jadwal Minggu Ini",
      value: "3",
      description: "Pertemuan",
      icon: CalendarDays,
      trend: "Senin, Rabu, Jumat",
    },
    {
      title: "Prestasi",
      value: "5",
      description: "Tahun ajaran ini",
      icon: Trophy,
      trend: "Juara 1 Lomba Tingkat",
    },
    {
      title: "Kehadiran Rata-rata",
      value: "95%",
      description: "Bulan lalu",
      icon: Activity,
      trend: "Meningkat 2%",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb 
        homePath="/ekskul" 
        items={[{ label: "Beranda" }]} 
      />

      {/* ── Welcome Section ────────────────────────────────────────── */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Halo, Pak Budi 👋
        </h1>
        <p className="text-muted-foreground">
          Selamat datang di dashboard Pembina Ekstrakurikuler. Berikut ringkasan aktivitas Pramuka minggu ini.
        </p>
      </div>

      {/* ── Stats Grid ────────────────────────────────────────────── */}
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
                <p className="text-xs font-medium text-emerald-600 mt-1">
                  {stat.trend}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ── Quick Actions ─────────────────────────────────────────── */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Jadwal Terdekat</CardTitle>
            <CardDescription>
              Kegiatan yang akan datang dalam minggu ini for Pramuka.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                {[
                    { day: "Rabu, 14 Feb", time: "15:00 - 17:00", activity: "Latihan Baris Berbaris", loc: "Lapangan Utama" },
                    { day: "Jumat, 16 Feb", time: "15:00 - 17:00", activity: "Materi Sandi & Tali Temali", loc: "Aula Sekolah" },
                ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 border rounded-lg bg-muted/20">
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold text-xs">
                                <span>{item.day.split(',')[0].substring(0,3)}</span>
                                <span>{item.day.split(' ')[1]}</span>
                            </div>
                            <div>
                                <h4 className="font-semibold">{item.activity}</h4>
                                <p className="text-sm text-muted-foreground">{item.day} • {item.time}</p>
                            </div>
                        </div>
                        <div className="text-right">
                             <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                                {item.loc}
                             </span>
                        </div>
                    </div>
                ))}
             </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Aksi Cepat</CardTitle>
            <CardDescription>Pintasan menu yang sering digunakan.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
             <Button variant="outline" className="justify-start h-auto py-3 px-4" asChild>
                <a href="/ekskul/peserta">
                    <Users className="mr-3 h-5 w-5 text-blue-500" />
                    <div className="text-left">
                        <div className="font-semibold">Absensi Hari Ini</div>
                        <div className="text-xs text-muted-foreground">Isi kehadiran siswa</div>
                    </div>
                </a>
             </Button>
             <Button variant="outline" className="justify-start h-auto py-3 px-4" asChild>
                <a href="/ekskul/penilaian">
                    <Award className="mr-3 h-5 w-5 text-amber-500" />
                    <div className="text-left">
                        <div className="font-semibold">Input Nilai</div>
                        <div className="text-xs text-muted-foreground">Update penilaian semester</div>
                    </div>
                </a>
             </Button>
             <Button variant="outline" className="justify-start h-auto py-3 px-4" asChild>
                <a href="/ekskul/kegiatan">
                    <CalendarDays className="mr-3 h-5 w-5 text-emerald-500" />
                    <div className="text-left">
                        <div className="font-semibold">Atur Jadwal</div>
                        <div className="text-xs text-muted-foreground">Buat pertemuan baru</div>
                    </div>
                </a>
             </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

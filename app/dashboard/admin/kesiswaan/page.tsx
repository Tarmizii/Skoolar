"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UserCheck, CalendarDays, ShieldAlert, Award } from "lucide-react";

export default function AdminKesiswaanDashboard() {
  const stats = [
    {
      title: "Kehadiran Hari Ini",
      value: "96%",
      description: "1250/1300 Siswa Hadir",
      icon: UserCheck,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Kasus Kedisiplinan",
      value: "5",
      description: "Laporan baru minggu ini",
      icon: ShieldAlert,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      title: "Ekstrakurikuler",
      value: "24",
      description: "Kegiatan aktif berjalan",
      icon: CalendarDays,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Prestasi Siswa",
      value: "12",
      description: "Penghargaan bulan ini",
      icon: Award,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Kesiswaan</h1>
        <p className="text-muted-foreground">
          Ringkasan aktivitas siswa, kehadiran, dan kedisiplinan.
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
                <div className={`p-2 rounded-full ${stat.bg}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Agenda Kegiatan Siswa</CardTitle>
            <CardDescription>
              Jadwal kegiatan kesiswaan dan ekstrakurikuler terdekat.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                {[
                  { date: "20 Feb", event: "Latihan Gabungan Pramuka", type: "Ekskul", status: "Terjadwal" },
                  { date: "25 Feb", event: "Pemilihan Ketua OSIS", type: "Organisasi", status: "Persiapan" },
                  { date: "01 Mar", event: "Porseni Sekolah", type: "Event", status: "Perencanaan" },
                ].map((item, idx) => (
                   <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-card hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center justify-center w-10 h-10 rounded bg-muted text-xs font-bold text-muted-foreground">
                            <span>{item.date.split(' ')[0]}</span>
                            <span>{item.date.split(' ')[1]}</span>
                        </div>
                        <div>
                            <div className="font-semibold text-sm">{item.event}</div>
                            <div className="text-xs text-muted-foreground">{item.type}</div>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-1 bg-primary/10 text-primary rounded-full">{item.status}</span>
                   </div>
                ))}
             </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
           <CardHeader>
            <CardTitle>Laporan Kedisiplinan Terbaru</CardTitle>
            <CardDescription>
              Pelanggaran yang baru dicatat.
            </CardDescription>
          </CardHeader>
           <CardContent>
             <div className="space-y-4">
                {[
                  { student: "Ahmad Rizki", class: "X-A", issue: "Terlambat > 15 Menit", point: 5 },
                  { student: "Budi Santoso", class: "XI-IPA-2", issue: "Tidak Membawa Topi Upacara", point: 2 },
                  { student: "Siti Aminah", class: "XII-IPS-1", issue: "Membolos Jam Pelajaran", point: 10 },
                ].map((caseItem, idx) => (
                   <div key={idx} className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0">
                      <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold">
                        {caseItem.point}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <h4 className="text-sm font-semibold">{caseItem.student}</h4>
                            <span className="text-[10px] opacity-70 bg-secondary px-1.5 py-0.5 rounded">{caseItem.class}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{caseItem.issue}</p>
                      </div>
                   </div>
                ))}
            </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}

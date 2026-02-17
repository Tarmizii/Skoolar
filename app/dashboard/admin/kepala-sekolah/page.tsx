"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Activity, TrendingUp, AlertCircle, CheckCircle2, Users } from "lucide-react";

export default function KepalaSekolahDashboard() {
  const stats = [
    {
      title: "Kesehatan Sistem",
      value: "98%",
      description: "Operasional Normal",
      icon: Activity,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Rata-rata Nilai",
      value: "82.5",
      description: "+2.1 dari semester lalu",
      icon: TrendingUp,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Persetujuan Menunggu",
      value: "5",
      description: "Kebijakan & Anggaran",
      icon: AlertCircle,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      title: "Kehadiran Guru",
      value: "96%",
      description: "Hari ini (48/50 Hadir)",
      icon: Users,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Kepala Sekolah</h1>
        <p className="text-muted-foreground">
          Ringkasan eksekutif kinerja sekolah dan operasional.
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
            <CardTitle>Highlight Kinerja Staf</CardTitle>
            <CardDescription>
              Guru dan staf dengan performa terbaik bulan ini.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                {[
                  { name: "Bu Siti (Matematika)", achievement: "Meloloskan 3 siswa ke Olimpiade Nasional", date: "Minggu Lalu" },
                  { name: "Pak Budi (Olahraga)", achievement: "Juara 1 Turnamen Futsal Antar Sekolah", date: "2 Hari Lalu" },
                  { name: "Staf TU (Administrasi)", achievement: "Penyelesaian Laporan BOS tepat waktu", date: "Kemarin" },
                ].map((item, idx) => (
                   <div key={idx} className="flex items-start gap-4 p-3 border rounded-lg bg-card hover:bg-muted/50 transition-colors">
                      <div className="mt-1">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div>
                          <div className="font-semibold text-sm">{item.name}</div>
                          <div className="text-sm text-muted-foreground">{item.achievement}</div>
                          <div className="text-[10px] text-muted-foreground mt-1">{item.date}</div>
                      </div>
                   </div>
                ))}
             </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
           <CardHeader>
            <CardTitle>Keuangan Sekolah</CardTitle>
            <CardDescription>
              Ringkasan pemasukan dan pengeluaran.
            </CardDescription>
          </CardHeader>
           <CardContent>
             <div className="space-y-6">
                 <div>
                    <div className="flex justify-between mb-1 text-sm">
                        <span className="text-muted-foreground">Pemasukan (SPP & BOS)</span>
                        <span className="font-semibold text-emerald-600">Rp 450.000.000</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between mb-1 text-sm">
                        <span className="text-muted-foreground">Pengeluaran Operasional</span>
                        <span className="font-semibold text-rose-600">Rp 320.000.000</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-rose-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                 </div>
                 <div className="pt-4 border-t">
                    <div className="flex justify-between items-center">
                        <span className="font-medium">Sisa Anggaran</span>
                        <span className="text-xl font-bold">Rp 130.000.000</span>
                    </div>
                 </div>
            </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}

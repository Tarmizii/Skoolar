"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MessageCircleHeart, Users, UserX, AlertTriangle, CalendarDays } from "lucide-react";

export default function AdminBKDashboard() {
  const stats = [
    {
      title: "Siswa Pantauan",
      value: "15",
      description: "Perlu perhatian khusus",
      icon: Users,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Konseling Bulan Ini",
      value: "28",
      description: "+5 dari bulan lalu",
      icon: MessageCircleHeart,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Ketidakhadiran Tinggi",
      value: "8",
      description: "Alpha > 3 hari",
      icon: UserX,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      title: "Kasus Aktif",
      value: "4",
      description: "Sedang dalam penanganan",
      icon: AlertTriangle,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Bimbingan Konseling</h1>
        <p className="text-muted-foreground">
          Ringkasan aktivitas konseling dan monitoring siswa.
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
            <CardTitle>Jadwal Konseling Terdekat</CardTitle>
            <CardDescription>
              Agenda pertemuan dengan siswa minggu ini.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                {[
                  { date: "Senin, 19 Feb", time: "09:00", student: "Rina Wati (XII-IPA-2)", type: "Karir", status: "Terjadwal" },
                  { date: "Senin, 19 Feb", time: "13:00", student: "Dimas Anggara (X-B)", type: "Sosial", status: "Terjadwal" },
                  { date: "Selasa, 20 Feb", time: "10:30", student: "Siti Aminah (XI-IPS-1)", type: "Akademik", status: "Follow-up" },
                ].map((item, idx) => (
                   <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-card hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary font-bold">
                            <span className="text-xs">{item.time}</span>
                            <CalendarDays className="h-4 w-4 mt-1" />
                        </div>
                        <div>
                            <div className="font-semibold text-sm">{item.student}</div>
                            <div className="text-xs text-muted-foreground">{item.date} • {item.type}</div>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-1 bg-secondary text-secondary-foreground rounded-full">{item.status}</span>
                   </div>
                ))}
             </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
           <CardHeader>
            <CardTitle>Siswa Perlu Perhatian</CardTitle>
            <CardDescription>
              Berdasarkan absensi dan catatan perilaku.
            </CardDescription>
          </CardHeader>
           <CardContent>
             <div className="space-y-4">
                {[
                  { student: "Budi Santoso", class: "XI-IPA-2", issue: "Sering Terlambat", level: "Medium" },
                  { student: "Dedi Mahendra", class: "X-B", issue: "Merokok", level: "High" },
                  { student: "Ani Lestari", class: "XII-IPS-3", issue: "Nilai Menurun Drastis", level: "Low" },
                ].map((caseItem, idx) => (
                   <div key={idx} className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0">
                      <div className={`w-2 h-2 rounded-full mt-2 ${caseItem.level === 'High' ? 'bg-rose-500' : caseItem.level === 'Medium' ? 'bg-amber-500' : 'bg-blue-500'}`} />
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

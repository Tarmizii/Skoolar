"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Wrench, Box, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function AdminSarprasDashboard() {
  const stats = [
    {
      title: "Total Aset",
      value: "1,248",
      description: "Item terdaftar",
      icon: Box,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Aset Rusak",
      value: "12",
      description: "Perlu perbaikan",
      icon: AlertTriangle,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      title: "Dalam Perbaikan",
      value: "5",
      description: "Sedang dikerjakan",
      icon: Wrench,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      title: "Kondisi Baik",
      value: "1,231",
      description: "Siap digunakan",
      icon: CheckCircle2,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Sarpras</h1>
        <p className="text-muted-foreground">
          Ringkasan kondisi aset dan fasilitas sekolah.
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
            <CardTitle>Pemeliharaan Terjadwal</CardTitle>
            <CardDescription>
              Agenda maintenance fasilitas bulan ini.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                {[
                  { date: "20 Feb", item: "AC Ruang Guru", type: "Rutin", status: "Pending" },
                  { date: "22 Feb", item: "Proyektor Lab Komputer", type: "Perbaikan", status: "Scheduled" },
                  { date: "25 Feb", item: "Instalasi Listrik Aula", type: "Pemeriksaan", status: "Pending" },
                ].map((item, idx) => (
                   <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-card hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center justify-center w-10 h-10 rounded bg-muted text-xs font-bold text-muted-foreground">
                            <span>{item.date.split(' ')[0]}</span>
                            <span>{item.date.split(' ')[1]}</span>
                        </div>
                        <div>
                            <div className="font-semibold text-sm">{item.item}</div>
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
            <CardTitle>Laporan Kerusakan Terbaru</CardTitle>
            <CardDescription>
              Tiket aduan kerusakan fasilitas.
            </CardDescription>
          </CardHeader>
           <CardContent>
             <div className="space-y-4">
                {[
                  { sender: "Pak Budi", role: "Guru", issue: "Kursi Patah di X-A", time: "2 jam lalu" },
                  { sender: "Bu Siti", role: "Staff", issue: "Kran Air Bocor", time: "5 jam lalu" },
                  { sender: "Pak Eko", role: "Guru", issue: "Meja Goyang di Lab", time: "1 hari lalu" },
                ].map((ticket, idx) => (
                   <div key={idx} className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                        {ticket.sender.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <h4 className="text-sm font-semibold">{ticket.issue}</h4>
                            <span className="text-[10px] text-muted-foreground">{ticket.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">Dari: {ticket.sender} ({ticket.role})</p>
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

"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DollarSign, Wallet2, FileWarning, Receipt } from "lucide-react";

export default function AdminBendaharaDashboard() {
  const stats = [
    {
      title: "Pemasukan Bulan Ini",
      value: "Rp 125.500.000",
      description: "+15% dari bulan lalu",
      icon: DollarSign,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Menunggu Verifikasi",
      value: "12",
      description: "Pembayaran baru masuk",
      icon: Receipt,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Total Tunggakan",
      value: "Rp 45.200.000",
      description: "Belum lunas > 3 bulan",
      icon: FileWarning,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      title: "Saldo Kas Sekolah",
      value: "Rp 350.000.000",
      description: "Update terakhir hari ini",
      icon: Wallet2,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Keuangan</h1>
        <p className="text-muted-foreground">
          Ringkasan kondisi keuangan dan transaksi sekolah.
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
            <CardTitle>Transaksi Terbaru</CardTitle>
            <CardDescription>
              Riwayat pembayaran yang baru diverifikasi.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                {[
                  { student: "Budi Santoso (X-A)", amount: "Rp 500.000", type: "SPP Februari", date: "Hari Ini, 09:30" },
                  { student: "Siti Aminah (XI-IPA-1)", amount: "Rp 1.200.000", type: "Uang Gedung", date: "Kemarin, 14:15" },
                  { student: "Rina Wati (XII-IPS-2)", amount: "Rp 500.000", type: "SPP Februari", date: "Kemarin, 10:00" },
                ].map((item, idx) => (
                   <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-card hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center justify-center w-10 h-10 rounded-full bg-emerald-100 text-emerald-600">
                           <DollarSign className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="font-semibold text-sm">{item.student}</div>
                            <div className="text-xs text-muted-foreground">{item.type}</div>
                        </div>
                      </div>
                      <div className="text-right">
                          <div className="font-bold text-sm text-emerald-600">{item.amount}</div>
                          <div className="text-[10px] text-muted-foreground">{item.date}</div>
                      </div>
                   </div>
                ))}
             </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
           <CardHeader>
            <CardTitle>Status Pembayaran SPP</CardTitle>
            <CardDescription>
              Persentase pelunasan bulan ini.
            </CardDescription>
          </CardHeader>
           <CardContent>
             <div className="space-y-6">
                {[
                  { label: "Kelas X", percent: 85, color: "bg-blue-500" },
                  { label: "Kelas XI", percent: 70, color: "bg-amber-500" },
                  { label: "Kelas XII", percent: 92, color: "bg-emerald-500" },
                ].map((item, idx) => (
                   <div key={idx}>
                      <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{item.label}</span>
                          <span className="text-sm font-medium">{item.percent}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2.5">
                          <div className={`${item.color} h-2.5 rounded-full`} style={{ width: `${item.percent}%` }}></div>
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

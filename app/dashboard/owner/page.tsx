"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, GraduationCap, Building2, TrendingUp, DollarSign } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function OwnerDashboard() {
  const stats = [
    {
      title: "Total Sekolah",
      value: "3",
      description: "SD, SMP, SMA",
      icon: Building2,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Total Siswa",
      value: "1,250",
      description: "+5.2% dari tahun lalu",
      icon: Users,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Rata-rata Kelulusan",
      value: "99.2%",
      description: "Semua Jenjang",
      icon: GraduationCap,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      title: "Total Aset",
      value: "Rp 15.2M",
      description: "Estimasi Valuasi",
      icon: DollarSign,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Yayasan</h1>
        <p className="text-muted-foreground">
          Ringkasan eksekutif seluruh unit sekolah di bawah yayasan.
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
            <CardTitle>Performa Unit Sekolah</CardTitle>
            <CardDescription>
              Ringkasan kinerja akademik dan finansial per unit.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Unit Sekolah</TableHead>
                        <TableHead>Kepala Sekolah</TableHead>
                        <TableHead>Akreditasi</TableHead>
                        <TableHead>Siswa</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell className="font-medium">SD Skoolar Unggul</TableCell>
                        <TableCell>Bpk. Ahmad Sujai</TableCell>
                        <TableCell>A (Unggul)</TableCell>
                        <TableCell>450</TableCell>
                        <TableCell><Badge className="bg-emerald-600">Stable</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="font-medium">SMP Skoolar Cendekia</TableCell>
                        <TableCell>Ibu Rina Wijaya</TableCell>
                        <TableCell>A (Unggul)</TableCell>
                        <TableCell>380</TableCell>
                        <TableCell><Badge className="bg-emerald-600">Growth</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="font-medium">SMA Skoolar Future</TableCell>
                        <TableCell>Dr. Budi Santoso</TableCell>
                        <TableCell>A (Unggul)</TableCell>
                        <TableCell>420</TableCell>
                        <TableCell><Badge className="bg-blue-600">Expanding</Badge></TableCell>
                    </TableRow>
                </TableBody>
             </Table>
          </CardContent>
        </Card>

        <Card className="col-span-3">
           <CardHeader>
            <CardTitle>Keuangan Konsolidasi</CardTitle>
            <CardDescription>
              Total pemasukan dan pengeluaran yayasan bulan ini.
            </CardDescription>
          </CardHeader>
           <CardContent>
             <div className="space-y-6">
                 <div>
                    <div className="flex justify-between mb-1 text-sm">
                        <span className="text-muted-foreground">Total Pemasukan</span>
                        <span className="font-semibold text-emerald-600">Rp 1.250.000.000</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between mb-1 text-sm">
                        <span className="text-muted-foreground">Total Pengeluaran</span>
                        <span className="font-semibold text-rose-600">Rp 850.000.000</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-rose-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                    </div>
                 </div>
                 <div className="pt-4 border-t flex items-center gap-4">
                    <div className="p-3 bg-blue-50 text-blue-700 rounded-lg">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-sm text-muted-foreground">Net Cash Flow</div>
                        <div className="text-xl font-bold">+ Rp 400.000.000</div>
                    </div>
                 </div>
            </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}

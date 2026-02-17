"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { Printer, RefreshCw, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

export default function MonitoringRaporPage() {
  const [classes] = useState([
    { id: 1, name: "X-A", students: 30, validated: 25, status: "Proses", lastUpdate: "10 min lalu" },
    { id: 2, name: "X-B", students: 28, validated: 28, status: "Siap Cetak", lastUpdate: "1 jam lalu" },
    { id: 3, name: "XI-IPA-1", students: 32, validated: 20, status: "Proses", lastUpdate: "2 jam lalu" },
    { id: 4, name: "XI-IPA-2", students: 30, validated: 5, status: "Menunggu", lastUpdate: "1 hari lalu" },
    { id: 5, name: "XII-IPS-1", students: 29, validated: 29, status: "Siap Cetak", lastUpdate: "3 jam lalu" },
    { id: 6, name: "XII-IPS-2", students: 28, validated: 0, status: "Menunggu", lastUpdate: "2 hari lalu" },
  ]);

  const handleGenerate = (className: string) => {
    toast.info(`Memproses rapor untuk kelas ${className}...`);
    // Simulate process
    setTimeout(() => {
        toast.success(`Rapor kelas ${className} berhasil digenerate.`);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kurikulum"
        items={[{ label: "Monitoring Rapor" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Monitoring Proses Rapor</h1>
        <p className="text-muted-foreground">
          Pantau status validasi dan cetak rapor per kelas.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Kelas</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{classes.length}</div>
                <p className="text-xs text-muted-foreground">Semester Genap 2024/2025</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Siap Cetak</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-emerald-600">
                    {classes.filter(c => c.status === 'Siap Cetak').length}
                </div>
                <p className="text-xs text-muted-foreground">Kelas sudah tervalidasi penuh</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Dalam Proses</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-amber-600">
                    {classes.filter(c => c.status === 'Proses').length}
                </div>
                <p className="text-xs text-muted-foreground">Sedang validasi nilai</p>
            </CardContent>
        </Card>
      </div>

      <div className="border rounded-lg bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kelas</TableHead>
              <TableHead>Progress Validasi</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Terakhir Update</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {classes.map((cls) => {
                const percent = Math.round((cls.validated / cls.students) * 100);
                return (
                <TableRow key={cls.id}>
                    <TableCell className="font-medium">{cls.name}</TableCell>
                    <TableCell className="w-[30%]">
                        <div className="flex flex-col gap-1">
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{cls.validated}/{cls.students} Siswa</span>
                                <span>{percent}%</span>
                            </div>
                            <Progress value={percent} className="h-2" />
                        </div>
                    </TableCell>
                    <TableCell>
                        <Badge variant={cls.status === 'Siap Cetak' ? 'default' : cls.status === 'Proses' ? 'secondary' : 'outline'}>
                            {cls.status}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                        <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {cls.lastUpdate}
                        </div>
                    </TableCell>
                    <TableCell className="text-right">
                        {cls.status === 'Siap Cetak' ? (
                            <Button size="sm" variant="outline">
                                <Printer className="w-4 h-4 mr-2" /> Cetak
                            </Button>
                        ) : (
                            <Button size="sm" variant="ghost" onClick={() => handleGenerate(cls.name)}>
                                <RefreshCw className="w-4 h-4 mr-2" /> Generate
                            </Button>
                        )}
                    </TableCell>
                </TableRow>
                );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

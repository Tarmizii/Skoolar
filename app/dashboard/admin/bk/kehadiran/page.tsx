"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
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
import { AlertCircle } from "lucide-react";

// Mock Data
const AT_RISK_STUDENTS = [
  { id: 1, name: "Dedi Mahendra", class: "X-B", alpha: 5, sick: 1, permission: 0, status: "High Risk" },
  { id: 2, name: "Sita Dewi", class: "XI-IPA-1", alpha: 3, sick: 2, permission: 4, status: "Medium Risk" },
  { id: 3, name: "Fajar Santoso", class: "XI-IPA-2", alpha: 2, sick: 0, permission: 0, status: "Low Risk" },
  { id: 4, name: "Gilang Ramadhan", class: "XII-IPS-2", alpha: 4, sick: 0, permission: 1, status: "High Risk" },
];

export default function BKKehadiranPage() {
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/bk"
        items={[{ label: "Monitoring Kehadiran" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Analisis Kehadiran</h1>
        <p className="text-muted-foreground">
          Identifikasi siswa dengan tingkat ketidakhadiran tinggi.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Siswa High Risk</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-rose-600">8 Siswa</div>
                <p className="text-xs text-muted-foreground">Alpha {'>'} 3 hari bulan ini</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Tren Ketidakhadiran</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-amber-600">+12%</div>
                <p className="text-xs text-muted-foreground">Meningkat dari minggu lalu</p>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Daftar Siswa Perlu Perhatian</CardTitle>
            <CardDescription>Siswa dengan akumulasi ketidakhadiran tinggi.</CardDescription>
        </CardHeader>
        <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nama Siswa</TableHead>
                        <TableHead>Kelas</TableHead>
                        <TableHead className="text-center">Alpha</TableHead>
                        <TableHead className="text-center">Sakit</TableHead>
                        <TableHead className="text-center">Izin</TableHead>
                        <TableHead>Status Risiko</TableHead>
                        <TableHead className="text-right">Tindakan</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {AT_RISK_STUDENTS.map((student) => (
                        <TableRow key={student.id}>
                            <TableCell className="font-medium">{student.name}</TableCell>
                            <TableCell><Badge variant="outline">{student.class}</Badge></TableCell>
                            <TableCell className="text-center font-bold text-rose-600 bg-rose-50">{student.alpha}</TableCell>
                            <TableCell className="text-center">{student.sick}</TableCell>
                            <TableCell className="text-center">{student.permission}</TableCell>
                            <TableCell>
                                <Badge variant={student.status === 'High Risk' ? 'destructive' : 'secondary'} className={student.status === 'High Risk' ? '' : 'bg-amber-100 text-amber-700 hover:bg-amber-100'}>
                                    <AlertCircle className="w-3 h-3 mr-1" />
                                    {student.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Badge variant="outline" className="cursor-pointer hover:bg-accent">
                                    Panggil Siswa
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}

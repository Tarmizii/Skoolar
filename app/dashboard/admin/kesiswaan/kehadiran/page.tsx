"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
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
import { UserCheck, UserX, AlertCircle, Calendar } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock Data
const CLASS_ATTENDANCE = [
  { class: "X-A", total: 30, present: 28, sick: 1, permission: 1, alpha: 0 },
  { class: "X-B", total: 28, present: 28, sick: 0, permission: 0, alpha: 0 },
  { class: "XI-IPA-1", total: 32, present: 30, sick: 0, permission: 1, alpha: 1 },
  { class: "XI-IPA-2", total: 30, present: 25, sick: 2, permission: 2, alpha: 1 },
  { class: "XII-IPS-1", total: 29, present: 29, sick: 0, permission: 0, alpha: 0 },
  { class: "XII-IPS-2", total: 28, present: 26, sick: 1, permission: 0, alpha: 1 },
];

const ABSENT_STUDENTS = [
  { name: "Doni Pratama", class: "XI-IPA-1", status: "Alpha", date: "2024-02-17" },
  { name: "Eka Putri", class: "XI-IPA-2", status: "Sakit", date: "2024-02-17" },
  { name: "Fajar Santoso", class: "XI-IPA-2", status: "Izin", date: "2024-02-17" },
  { name: "Gilang Ramadhan", class: "XII-IPS-2", status: "Alpha", date: "2024-02-17" },
];

export default function KehadiranPage() {
  const [selectedDate, setSelectedDate] = useState("Hari Ini");

  const totalStudents = CLASS_ATTENDANCE.reduce((acc, curr) => acc + curr.total, 0);
  const totalPresent = CLASS_ATTENDANCE.reduce((acc, curr) => acc + curr.present, 0);
  const totalAbsent = totalStudents - totalPresent;
  const attendanceRate = Math.round((totalPresent / totalStudents) * 100);

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kesiswaan"
        items={[{ label: "Monitoring Kehadiran" }]}
      />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Monitoring Kehadiran</h1>
                <p className="text-muted-foreground">
                Rekap absensi siswa per kelas dan daftar ketidakhadiran.
                </p>
            </div>
            <div className="flex items-center gap-2">
                <Calendar className="text-muted-foreground w-4 h-4"/>
                <Select value={selectedDate} onValueChange={setSelectedDate}>
                    <SelectTrigger className="w-[150px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Hari Ini">Hari Ini</SelectItem>
                        <SelectItem value="Kemarin">Kemarin</SelectItem>
                        <SelectItem value="Minggu Ini">Minggu Ini</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Tingkat Kehadiran</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold flex items-center gap-2">
                    {attendanceRate}%
                    <span className="text-xs font-normal text-muted-foreground">({totalPresent}/{totalStudents})</span>
                </div>
                <Progress value={attendanceRate} className="h-2 mt-2" />
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Ketidakhadiran</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold flex items-center gap-2 text-rose-600">
                    {totalAbsent} Siswa
                </div>
                <p className="text-xs text-muted-foreground">Sakit, Izin, atau Alpha</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Kelas Terrajin</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-emerald-600">
                    X-A & X-B
                </div>
                <p className="text-xs text-muted-foreground">Kehadiran 100% hari ini</p>
            </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Rekap Kehadiran Per Kelas</CardTitle>
                <CardDescription>Detail absensi harian per rombel.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Kelas</TableHead>
                            <TableHead className="text-center">Hadir</TableHead>
                            <TableHead className="text-center">Sakit</TableHead>
                            <TableHead className="text-center">Izin</TableHead>
                            <TableHead className="text-center">Alpha</TableHead>
                            <TableHead className="text-right">%</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {CLASS_ATTENDANCE.map((cls) => (
                            <TableRow key={cls.class}>
                                <TableCell className="font-medium">{cls.class}</TableCell>
                                <TableCell className="text-center bg-emerald-50 dark:bg-emerald-950/20">{cls.present}</TableCell>
                                <TableCell className="text-center bg-amber-50 dark:bg-amber-950/20">{cls.sick}</TableCell>
                                <TableCell className="text-center bg-blue-50 dark:bg-blue-950/20">{cls.permission}</TableCell>
                                <TableCell className="text-center bg-rose-50 dark:bg-rose-950/20 font-bold text-rose-600 dark:text-rose-400">{cls.alpha}</TableCell>
                                <TableCell className="text-right font-bold">
                                    {Math.round((cls.present / cls.total) * 100)}%
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Daftar Siswa Tidak Hadir</CardTitle>
                <CardDescription>Siswa yang perlu ditindaklanjuti.</CardDescription>
            </CardHeader>
            <CardContent>
                {ABSENT_STUDENTS.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">Semua siswa hadir.</p>
                ) : (
                    <div className="space-y-4">
                        {ABSENT_STUDENTS.map((student, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-card">
                                <div>
                                    <h4 className="font-semibold text-sm">{student.name}</h4>
                                    <p className="text-xs text-muted-foreground">{student.class}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Badge 
                                        variant="outline"
                                        className={
                                            student.status === 'Alpha' ? 'bg-rose-50 text-rose-600 border-rose-200' : 
                                            student.status === 'Sakit' ? 'bg-amber-50 text-amber-600 border-amber-200' : 
                                            'bg-blue-50 text-blue-600 border-blue-200'
                                        }
                                    >
                                        {student.status}
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

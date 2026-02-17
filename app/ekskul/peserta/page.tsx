"use client";

import { useState } from "react";
import {
  Search,
  Save
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";

// Mock Data
const STUDENTS = Array.from({ length: 20 }).map((_, i) => ({
    id: i + 1,
    name: [
        "Aditya Pratama", "Bunga Citra", "Citra Kirana", "Dimas Anggara", "Eka Saputra",
        "Fajar Nugraha", "Gita Gutawa", "Hendra Setiawan", "Indah Permata", "Joko Susilo",
        "Kartika Putri", "Lukman Hakim", "Maya Sari", "Nanda Putra", "Olivia Wilson",
        "Putri Ayu", "Qori Sandioriva", "Rizky Nazar", "Siti Nurhaliza", "Tommy Kurniawan"
    ][i] || `Siswa ${i + 1}`,
    class: ["X-IPA-1", "X-IPA-2", "XI-IPS-1", "XI-IPA-1"][i % 4],
    attendance: { present: 0, sick: 0, permission: 0, alpha: 0 }
}));

interface Student {
    id: number;
    name: string;
    class: string;
    attendance: {
        present: number;
        sick: number;
        permission: number;
        alpha: number;
    };
}

export default function EkskulPesertaPage() {
    const [search, setSearch] = useState("");
    const [students] = useState<Student[]>(STUDENTS);
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceData, setAttendanceData] = useState<Record<number, 'H' | 'S' | 'I' | 'A'>>({});

    const filteredStudents = students.filter(s => 
        s.name.toLowerCase().includes(search.toLowerCase()) || 
        s.class.toLowerCase().includes(search.toLowerCase())
    );

    const handleAttendanceChange = (studentId: number, status: 'H' | 'S' | 'I' | 'A') => {
        setAttendanceData(prev => ({
            ...prev,
            [studentId]: status
        }));
    };

    const handleSaveAttendance = () => {
        // Here you would optimally save to backend
        const count = Object.keys(attendanceData).length;
        if (count === 0) {
            toast.warning("Belum ada data absensi yang diisi.");
            return;
        }
        toast.success(`Absensi Berhasil Disimpan`, {
            description: `${count} data siswa telah diperbarui untuk tanggal ${attendanceDate}.`
        });
        setAttendanceData({}); // Reset or keep based on UX preference
    };

    return (
        <div className="flex flex-col gap-6">
            <CustomBreadcrumb 
                homePath="/ekskul" 
                items={[{ label: "Peserta & Absensi" }]} 
            />

            <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight">Peserta & Absensi</h1>
                <p className="text-sm text-muted-foreground">
                    Monitor kehadiran siswa dalam kegiatan ekstrakurikuler.
                </p>
            </div>

            <Tabs defaultValue="list" className="w-full">
                <TabsList>
                    <TabsTrigger value="list">Daftar Peserta</TabsTrigger>
                    <TabsTrigger value="attendance">Input Absensi</TabsTrigger>
                </TabsList>

                {/* ── TAB 1: LIST PESERTA ───────────────────────────── */}
                <TabsContent value="list" className="mt-4 space-y-4">
                    <Card>
                        <CardHeader className="pb-3">
                            <div className="flex justify-between items-center">
                                <CardTitle>Data Anggota Pramuka</CardTitle>
                                <div className="relative w-64">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Cari siswa..."
                                        className="pl-9 h-9"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[50px]">No</TableHead>
                                        <TableHead>Nama Siswa</TableHead>
                                        <TableHead>Kelas</TableHead>
                                        <TableHead className="text-center">Kehadiran (%)</TableHead>
                                        <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredStudents.map((s, idx) => (
                                        <TableRow key={s.id}>
                                            <TableCell className="text-center font-medium">{idx + 1}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar className="size-8">
                                                        <AvatarImage src={`https://api.dicebear.com/7.x/notionists/svg?seed=${s.name}`} />
                                                        <AvatarFallback>{s.name.substring(0,2)}</AvatarFallback>
                                                    </Avatar>
                                                    <span className="font-medium">{s.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>{s.class}</TableCell>
                                            <TableCell className="text-center">
                                                <Badge variant="secondary">95%</Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700">Aktif</Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* ── TAB 2: INPUT ABSENSI ──────────────────────────── */}
                <TabsContent value="attendance" className="mt-4 space-y-4">
                    <Card>
                        <CardHeader>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <CardTitle>Input Absensi Harian</CardTitle>
                                    <CardDescription>Pilih tanggal dan isi status kehadiran.</CardDescription>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="date">Tanggal:</Label>
                                    <Input 
                                        type="date" 
                                        id="date"
                                        value={attendanceDate}
                                        onChange={(e) => setAttendanceDate(e.target.value)}
                                        className="w-auto"
                                    />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                             <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-muted/50">
                                            <TableHead className="w-[50px]">No</TableHead>
                                            <TableHead className="w-[300px]">Nama Siswa</TableHead>
                                            <TableHead className="text-center w-[100px]">Hadir</TableHead>
                                            <TableHead className="text-center w-[100px]">Sakit</TableHead>
                                            <TableHead className="text-center w-[100px]">Izin</TableHead>
                                            <TableHead className="text-center w-[100px]">Alpha</TableHead>
                                            <TableHead>Keterangan</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {students.map((s, idx) => (
                                            <TableRow key={s.id}>
                                                <TableCell className="text-center">{idx + 1}</TableCell>
                                                <TableCell className="font-medium">{s.name} <span className="text-muted-foreground text-xs ml-1">({s.class})</span></TableCell>
                                                <TableCell className="text-center bg-emerald-50/30">
                                                    <div className="flex justify-center">
                                                        <input 
                                                            type="radio" 
                                                            name={`attn-${s.id}`} 
                                                            className="accent-emerald-600 w-4 h-4"
                                                            checked={attendanceData[s.id] === 'H'}
                                                            onChange={() => handleAttendanceChange(s.id, 'H')}
                                                        />
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-center bg-blue-50/30">
                                                    <div className="flex justify-center">
                                                        <input 
                                                            type="radio" 
                                                            name={`attn-${s.id}`}
                                                            className="accent-blue-600 w-4 h-4"
                                                            checked={attendanceData[s.id] === 'S'}
                                                            onChange={() => handleAttendanceChange(s.id, 'S')}
                                                        />
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-center bg-amber-50/30">
                                                    <div className="flex justify-center">
                                                        <input 
                                                            type="radio" 
                                                            name={`attn-${s.id}`}
                                                            className="accent-amber-600 w-4 h-4"
                                                            checked={attendanceData[s.id] === 'I'}
                                                            onChange={() => handleAttendanceChange(s.id, 'I')}
                                                        />
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-center bg-rose-50/30">
                                                    <div className="flex justify-center">
                                                        <input 
                                                            type="radio" 
                                                            name={`attn-${s.id}`}
                                                            className="accent-rose-600 w-4 h-4"
                                                            checked={attendanceData[s.id] === 'A'}
                                                            onChange={() => handleAttendanceChange(s.id, 'A')}
                                                        />
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Input placeholder="Catatan (opsional)" className="h-8 text-xs" />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                             </div>
                             <div className="mt-4 flex justify-end">
                                <Button className="gap-2" onClick={handleSaveAttendance}>
                                    <Save className="size-4" /> Simpan Absensi
                                </Button>
                             </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

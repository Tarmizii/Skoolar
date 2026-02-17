"use client";

import { useState } from "react";
import {
  Search,
  Save,
  Trophy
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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";



// Mock Data
const STUDENTS = Array.from({ length: 15 }).map((_, i) => ({
    id: i + 1,
    name: [
        "Aditya Pratama", "Bunga Citra", "Citra Kirana", "Dimas Anggara", "Eka Saputra",
        "Fajar Nugraha", "Gita Gutawa", "Hendra Setiawan", "Indah Permata", "Joko Susilo",
        "Kartika Putri", "Lukman Hakim", "Maya Sari", "Nanda Putra", "Olivia Wilson"
    ][i],
    class: ["X-IPA-1", "X-IPA-2"][i % 2],
    grade: { predikat: "", description: "" },
    achievement: ""
}));

export default function EkskulPenilaianPage() {
    const [students, setStudents] = useState(STUDENTS);
    const [search, setSearch] = useState("");

    const updateGrade = (id: number, field: "predikat" | "description", value: string) => {
        setStudents(prev => prev.map(s => 
            s.id === id ? { ...s, grade: { ...s.grade, [field]: value } } : s
        ));
    };

    const updateAchievement = (id: number, value: string) => {
         setStudents(prev => prev.map(s => 
            s.id === id ? { ...s, achievement: value } : s
        ));
    };

    const handleSave = () => {
        toast.success("Data Penilaian Disimpan", {
            description: "Nilai dan prestasi siswa telah diperbarui."
        });
    };

    const filteredStudents = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="flex flex-col gap-6">
            <CustomBreadcrumb 
                homePath="/ekskul" 
                items={[{ label: "Penilaian & Prestasi" }]} 
            />

            <div className="flex justify-between items-center">
                <div className="space-y-1">
                    <h1 className="text-2xl font-bold tracking-tight">Penilaian & Prestasi</h1>
                    <p className="text-sm text-muted-foreground">
                        Input nilai ekstrakurikuler dan catatan prestasi siswa.
                    </p>
                </div>
                <Button className="gap-2" onClick={handleSave}>
                    <Save className="size-4" /> Simpan Semua
                </Button>
            </div>

            <Tabs defaultValue="grades">
                <TabsList>
                    <TabsTrigger value="grades">Nilai Kompetensi</TabsTrigger>
                    <TabsTrigger value="achievements">Prestasi</TabsTrigger>
                </TabsList>

                {/* ── TAB 1: Grading ────────────────────────────────── */}
                <TabsContent value="grades" className="mt-4">
                    <Card>
                         <CardHeader className="pb-3">
                            <div className="flex justify-between items-center">
                                <div>
                                    <CardTitle>Input Nilai Semester</CardTitle>
                                    <CardDescription>Pramuka - Semester Ganjil 2025/2026</CardDescription>
                                </div>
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
                                        <TableHead className="w-[250px]">Nama Siswa</TableHead>
                                        <TableHead className="w-[150px]">Predikat</TableHead>
                                        <TableHead>Deskripsi Kemampuan</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredStudents.map((s, idx) => (
                                        <TableRow key={s.id}>
                                            <TableCell className="text-center font-medium">{idx + 1}</TableCell>
                                            <TableCell>
                                                <div className="font-medium">{s.name}</div>
                                                <div className="text-xs text-muted-foreground">{s.class}</div>
                                            </TableCell>
                                            <TableCell>
                                                <Select 
                                                    value={s.grade.predikat} 
                                                    onValueChange={(v) => updateGrade(s.id, 'predikat', v)}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Pilih..." />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="A">A (Sangat Baik)</SelectItem>
                                                        <SelectItem value="B">B (Baik)</SelectItem>
                                                        <SelectItem value="C">C (Cukup)</SelectItem>
                                                        <SelectItem value="D">D (Kurang)</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </TableCell>
                                            <TableCell>
                                                <Input 
                                                    placeholder="Contoh: Aktif dalam kegiatan baris-berbaris." 
                                                    value={s.grade.description}
                                                    onChange={(e) => updateGrade(s.id, 'description', e.target.value)}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* ── TAB 2: Achievements ───────────────────────────── */}
                <TabsContent value="achievements" className="mt-4">
                     <Card>
                         <CardHeader className="pb-3">
                             <div className="flex justify-between items-center">
                                <div>
                                    <CardTitle>Catatan Prestasi</CardTitle>
                                    <CardDescription>Input pencapaian siswa dalam lomba atau kegiatan.</CardDescription>
                                </div>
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
                                        <TableHead className="w-[250px]">Nama Siswa</TableHead>
                                        <TableHead>Prestasi / Pencapaian</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredStudents.map((s, idx) => (
                                        <TableRow key={s.id}>
                                            <TableCell className="text-center font-medium">{idx+1}</TableCell>
                                            <TableCell>
                                                <div className="font-medium">{s.name}</div>
                                                <div className="text-xs text-muted-foreground">{s.class}</div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Trophy className="size-4 text-amber-500" />
                                                    <Input 
                                                        placeholder="Contoh: Juara 1 Lomba Tingkat Kecamatan" 
                                                        value={s.achievement}
                                                        onChange={(e) => updateAchievement(s.id, e.target.value)}
                                                    />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

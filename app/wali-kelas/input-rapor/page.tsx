"use client";

import { useState } from "react";
import {
  Save, ArrowLeft, PenTool,
  CheckCircle2, AlertCircle, FileText, Search
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

/* ═══════════════════════════════════════════
   Types & Mock Data
   ═══════════════════════════════════════════ */

interface Student {
  id: string;
  nis: string;
  name: string;
  sikapSpiritual: string;
  sikapSosial: string;
  catatan: string;
  attendance: {
    sakit: number;
    izin: number;
    alpa: number;
  };
}

const STUDENTS_MOCK: Student[] = Array.from({ length: 32 }).map((_, i) => ({
  id: `S-${i + 1}`,
  nis: `2024${(i + 1).toString().padStart(4, "0")}`,
  name: [
    "Aditya Pratama", "Bunga Citra", "Citra Kirana", "Dimas Anggara", "Eka Saputra",
    "Fajar Nugraha", "Gita Gutawa", "Hendra Setiawan", "Indah Permata", "Joko Susilo",
    "Kartika Putri", "Lukman Hakim", "Maya Sari", "Nanda Putra", "Olivia Wilson",
    "Putri Ayu", "Qori Sandioriva", "Rizky Nazar", "Siti Nurhaliza", "Tommy Kurniawan",
    "Umar Bakri", "Vina Panduwinata", "Wahyu Hidayat", "Xena Warrior", "Yuni Shara",
    "Zaskia Sungkar", "Ahmad Dhani", "Budi Doremi", "Charlie Van Houten", "Didi Kempot", "Ebiet G Ade", "Fatin Shidqia"
  ][i] || `Siswa ${i + 1}`,
  sikapSpiritual: ["Sangat Baik", "Baik", "Cukup"][i % 3],
  sikapSosial: ["Sangat Baik", "Baik", "Cukup"][(i + 1) % 3],
  catatan: i % 2 === 0 ? "Tingkatkan terus prestasimu." : "",
  attendance: {
    sakit: i % 5,
    izin: i % 3,
    alpa: i % 10 === 0 ? 1 : 0,
  },
}));

/* ═══════════════════════════════════════════
   Page Component
   ═══════════════════════════════════════════ */

export default function InputRaporPage() {
  // State
  const [view, setView] = useState<'list' | 'edit'>('list');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Filter List
  const filteredStudents = STUDENTS_MOCK.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || s.nis.includes(search)
  );

  // Handlers
  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setView('edit');
  };

  const handleBack = () => {
    setSelectedStudent(null);
    setView('list');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsLoading(false);
    toast.success("Data Berhasil Disimpan", {
      description: `Data rapor untuk ${selectedStudent?.name} telah diperbarui.`,
    });
    handleBack();
  };

  /* ═══════════════════════════════════════════
     VIEW 1: LIST
     ═══════════════════════════════════════════ */
  if (view === 'list') {
    return (
      <div className="flex flex-col gap-6">
        <CustomBreadcrumb homePath="/wali-kelas" items={[
          { label: "Input Rapor" },
        ]} />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight">Input Data Rapor</h1>
            <p className="text-sm text-muted-foreground">
              Kelola data non-akademik siswa X-IPA-1 untuk rapor semester ini.
            </p>
          </div>
        </div>

        <Card>
          <CardHeader className="p-4 pb-2">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari siswa..."
                className="pl-9 h-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="w-[50px] text-center font-bold">No</TableHead>
                  <TableHead className="w-[250px] font-bold">Nama Siswa</TableHead>
                  <TableHead className="w-[150px] font-bold">Sikap Spiritual</TableHead>
                  <TableHead className="w-[150px] font-bold">Sikap Sosial</TableHead>
                  <TableHead className="font-bold">Catatan Wali</TableHead>
                  <TableHead className="w-[100px] text-right font-bold">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((s, idx) => (
                  <TableRow key={s.id} className="hover:bg-muted/50">
                    <TableCell className="text-center font-medium">{idx + 1}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{s.name}</span>
                        <span className="text-xs text-muted-foreground">{s.nis}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={
                        s.sikapSpiritual === "Sangat Baik" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-muted text-muted-foreground"
                      }>
                        {s.sikapSpiritual}
                      </Badge>
                    </TableCell>
                    <TableCell>
                       <Badge variant="outline" className={
                        s.sikapSosial === "Sangat Baik" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-muted text-muted-foreground"
                      }>
                        {s.sikapSosial}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm truncate max-w-[200px]">
                      {s.catatan || "-"}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(s)}>
                        <PenTool className="size-3 mr-2" /> Edit
                      </Button>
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

  /* ═══════════════════════════════════════════
     VIEW 2: EDIT FORM
     ═══════════════════════════════════════════ */
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      <CustomBreadcrumb homePath="/wali-kelas" items={[
        { label: "Input Rapor", href: "/wali-kelas/input-rapor" },
        { label: `Edit ${selectedStudent?.name}` },
      ]} />

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={handleBack} className="-ml-3">
          <ArrowLeft className="size-5" />
        </Button>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Edit Data Rapor</h1>
          <p className="text-sm text-muted-foreground">
            {selectedStudent?.name} • {selectedStudent?.nis}
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSave} className="space-y-8">
            
            {/* Section A: Sikap */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b">
                <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">A</div>
                <h3 className="font-semibold text-lg">Sikap & Kepribadian</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Sikap Spiritual</Label>
                  <Select defaultValue={selectedStudent?.sikapSpiritual}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sangat Baik">Sangat Baik</SelectItem>
                      <SelectItem value="Baik">Baik</SelectItem>
                      <SelectItem value="Cukup">Cukup</SelectItem>
                      <SelectItem value="Kurang">Kurang</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Sikap Sosial</Label>
                  <Select defaultValue={selectedStudent?.sikapSosial}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sangat Baik">Sangat Baik</SelectItem>
                      <SelectItem value="Baik">Baik</SelectItem>
                      <SelectItem value="Cukup">Cukup</SelectItem>
                      <SelectItem value="Kurang">Kurang</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Section B: Catatan */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b">
                <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">B</div>
                <h3 className="font-semibold text-lg">Catatan Wali Kelas</h3>
              </div>
              <div className="space-y-2">
                <Label>Pesan & Motivasi</Label>
                <Textarea 
                  defaultValue={selectedStudent?.catatan}
                  placeholder="Tuliskan motivasi atau catatan khusus untuk rapor..."
                  className="min-h-[100px]"
                />
                <p className="text-xs text-muted-foreground text-right">Maksimal 250 karakter</p>
              </div>
            </div>

            {/* Section C: Absensi */}
            <div className="space-y-4">
               <div className="flex items-center gap-3 pb-2 border-b">
                <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">C</div>
                <h3 className="font-semibold text-lg">Rekap Absensi (Semester)</h3>
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Sakit</Label>
                  <Input type="number" defaultValue={selectedStudent?.attendance.sakit} />
                </div>
                <div className="space-y-2">
                  <Label>Izin</Label>
                  <Input type="number" defaultValue={selectedStudent?.attendance.izin} />
                </div>
                <div className="space-y-2">
                  <Label>Alpa</Label>
                  <Input type="number" defaultValue={selectedStudent?.attendance.alpa} className="border-rose-200 focus-visible:ring-rose-200" />
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="flex items-center justify-end gap-4">
              <Button type="button" variant="ghost" onClick={handleBack}>Batal</Button>
              <Button type="submit" disabled={isLoading} className="min-w-[150px]">
                {isLoading ? "Menyimpan..." : (
                  <>
                    <Save className="size-4 mr-2" />
                    Simpan Data Siswa
                  </>
                )}
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>
    </div>
  );
}

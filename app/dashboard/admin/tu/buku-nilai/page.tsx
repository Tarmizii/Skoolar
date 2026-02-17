"use client";

import { useState } from "react";
import {
  BookOpen,
  Calculator,
  Save,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// ── Types ──────────────────────────────────────────────────────────

interface GradeRecord {
  studentId: string;
  name: string;
  nisn: string;
  className: string;
  grade: number;
  note: string;
}

// ── Mock Data: Students (Normally fetched based on Class ID) ───────
const STUDENTS_MOCK = [
  { id: "S001", name: "Andi Prasetyo", nisn: "0051234567", className: "X-MIPA-1" },
  { id: "S002", name: "Bunga Citra Lestari", nisn: "0051234568", className: "X-MIPA-1" },
  { id: "S003", name: "Cahya Dewi Pertiwi", nisn: "0051234569", className: "X-MIPA-1" },
  { id: "S004", name: "Dimas Arya Nugraha", nisn: "0051234570", className: "X-MIPA-1" },
  { id: "S005", name: "Eka Putri Rahayu", nisn: "0051234571", className: "X-MIPA-1" },
  { id: "S006", name: "Farhan Rizky Maulana", nisn: "0051234572", className: "X-MIPA-1" },
  { id: "S007", name: "Gita Nirmala Sari", nisn: "0051234573", className: "X-MIPA-1" },
  { id: "S008", name: "Hadi Kusuma", nisn: "0051234574", className: "X-MIPA-1" },
  { id: "S009", name: "Indah Permata", nisn: "0051234575", className: "X-MIPA-1" },
  { id: "S010", name: "Joko Susilo", nisn: "0051234576", className: "X-MIPA-1" },
];

// ── Helper ─────────────────────────────────────────────────────────

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function getGradeStatus(grade: number) {
  if (grade >= 90) return { label: "A", color: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" };
  if (grade >= 80) return { label: "B", color: "bg-blue-100 text-blue-700 hover:bg-blue-100" };
  if (grade >= 75) return { label: "C", color: "bg-amber-100 text-amber-700 hover:bg-amber-100" };
  return { label: "D (Remedial)", color: "bg-rose-100 text-rose-700 hover:bg-rose-100" };
}

// ════════════════════════════════════════════════════════════════════
// ── MAIN MODULE: GRADEBOOK ─────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

export default function GradebookModule() {
  // Selection State
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("");
  
  // Grading State
  const [grades, setGrades] = useState<GradeRecord[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Initialize grades when selections are made
  const handleStartGrading = () => {
    if (selectedClass && selectedSubject && selectedAssessment) {
      const initialGrades = STUDENTS_MOCK.map(s => ({
        studentId: s.id,
        name: s.name,
        nisn: s.nisn,
        className: s.className,
        grade: 0,
        note: ""
      }));
      setGrades(initialGrades);
      setIsReady(true);
      toast.info("Lembar Penilaian Siap", {
        description: `Silakan input nilai untuk kelas ${selectedClass} - ${selectedSubject}.`
      });
    }
  };

  // Handle Input Change
  const updateGrade = (index: number, value: string) => {
    const numValue = Math.min(100, Math.max(0, Number(value) || 0));
    const newGrades = [...grades];
    newGrades[index].grade = numValue;
    setGrades(newGrades);
  };

  const updateNote = (index: number, value: string) => {
    const newGrades = [...grades];
    newGrades[index].note = value;
    setGrades(newGrades);
  };

  // Calculate Average
  const classAverage =
    grades.length > 0
      ? (grades.reduce((acc, curr) => acc + curr.grade, 0) / grades.length).toFixed(1)
      : "0";

  // Simulate Save
  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 1500)); // Simulate API call
    console.log("💾 Saving Grades:", JSON.stringify({
      class: selectedClass,
      subject: selectedSubject,
      assessment: selectedAssessment,
      data: grades
    }, null, 2));
    
    setIsSaving(false);
    toast.success("Nilai Berhasil Disimpan!", {
      description: `Nilai ${selectedAssessment} untuk ${grades.length} siswa telah tersimpan.`
    });
  };

  return (
    <div className="space-y-6">
      {/* ── Breadcrumb ──────────────────────────────── */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">Beranda</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Akademik</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Buku Nilai</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page Header ───────────────────────────────── */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <BookOpen className="size-6 text-primary" />
          Buku Nilai Siswa
        </h1>
        <p className="text-muted-foreground">
          Input dan kelola nilai akademik siswa secara real-time.
        </p>
      </div>

      {/* ── Selection Bar ─────────────────────────────── */}
      <Card className="border-l-4 border-l-primary shadow-sm">
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="space-y-2">
             <Label>Pilih Kelas</Label>
             <select 
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                value={selectedClass}
                onChange={e => {
                   setSelectedClass(e.target.value);
                   setIsReady(false); // Reset table if selection changes
                }}
             >
                <option value="">-- Pilih Kelas --</option>
                <option value="X-MIPA-1">X-MIPA-1</option>
                <option value="X-MIPA-2">X-MIPA-2</option>
                <option value="XI-IPS-1">XI-IPS-1</option>
             </select>
          </div>
          
          <div className="space-y-2">
             <Label>Mata Pelajaran</Label>
             <select 
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                value={selectedSubject}
                onChange={e => {
                   setSelectedSubject(e.target.value);
                   setIsReady(false);
                }}
             >
                <option value="">-- Pilih Mapel --</option>
                <option value="matematika-wajib">Matematika Wajib</option>
                <option value="fisika">Fisika</option>
                <option value="bahasa-indonesia">Bahasa Indonesia</option>
             </select>
          </div>

          <div className="space-y-2">
             <Label>Jenis Penilaian</Label>
             <select 
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                value={selectedAssessment}
                onChange={e => {
                   setSelectedAssessment(e.target.value);
                   setIsReady(false);
                }}
             >
                <option value="">-- Pilih Jenis --</option>
                <option value="Tugas-1">Tugas Harian 1</option>
                <option value="Tugas-2">Tugas Harian 2</option>
                <option value="UTS">Ulangan Tengah Semester (UTS)</option>
                <option value="UAS">Ulangan Akhir Semester (UAS)</option>
             </select>
          </div>

          <Button 
            onClick={handleStartGrading}
            disabled={!selectedClass || !selectedSubject || !selectedAssessment}
          >
             <Calculator className="mr-2 size-4" />
             Mulai Input Nilai
          </Button>
        </CardContent>
      </Card>

      {/* ── Grading Table Area ────────────────────────── */}
      {!isReady ? (
        <div className="flex items-start gap-3 rounded-lg border border-dashed bg-muted/50 p-4">
          <AlertCircle className="h-4 w-4 mt-0.5 text-muted-foreground" />
          <div>
            <p className="text-sm font-medium">Menunggu Pilihan</p>
            <p className="text-sm text-muted-foreground mt-1">
              Silakan lengkapi pilihan Kelas, Mata Pelajaran, dan Jenis Penilaian di atas untuk menampilkan lembar input nilai.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           
           {/* Summary Bar */}
           <div className="flex items-center justify-between bg-primary/5 px-4 py-2 rounded-md border border-primary/20 text-sm md:text-base">
              <div className="font-semibold text-primary">
                 Kelas: {selectedClass} • {selectedSubject} • {selectedAssessment}
              </div>
              <div className="flex items-center gap-2">
                 <span className="text-muted-foreground">Rata-rata Kelas:</span>
                 <Badge variant="outline" className="bg-background font-bold text-lg">
                    {classAverage}
                 </Badge>
              </div>
           </div>

           <Card className="overflow-hidden">
             <CardContent className="p-0">
               <Table>
                 <TableHeader>
                   <TableRow className="bg-muted/50 hover:bg-muted/50">
                     <TableHead className="w-[50px] text-center">No</TableHead>
                     <TableHead className="min-w-[250px]">Data Siswa</TableHead>
                     <TableHead className="w-[150px]">Nilai (0-100)</TableHead>
                     <TableHead className="w-[150px]">Status</TableHead>
                     <TableHead>Catatan Guru (Opsional)</TableHead>
                   </TableRow>
                 </TableHeader>
                 <TableBody>
                   {grades.map((student, index) => {
                     const status = getGradeStatus(student.grade);
                     return (
                       <TableRow key={student.studentId} className="hover:bg-muted/5">
                         <TableCell className="text-center text-muted-foreground font-mono">
                           {index + 1}
                         </TableCell>
                         <TableCell>
                           <div className="flex items-center gap-3">
                             <Avatar className="h-9 w-9 border border-border">
                               <AvatarFallback className="text-xs bg-primary/10 text-primary">
                                 {getInitials(student.name)}
                               </AvatarFallback>
                             </Avatar>
                             <div>
                               <p className="font-medium text-sm leading-none">{student.name}</p>
                               <p className="text-xs text-muted-foreground mt-1 font-mono">
                                 NISN: {student.nisn}
                               </p>
                             </div>
                           </div>
                         </TableCell>
                         <TableCell>
                           <Input 
                             type="number" 
                             min="0" 
                             max="100"
                             className="text-center font-bold"
                             value={student.grade}
                             onChange={(e) => updateGrade(index, e.target.value)}
                           />
                         </TableCell>
                         <TableCell>
                           <Badge variant="outline" className={`${status.color} border-0`}>
                             {status.label}
                           </Badge>
                         </TableCell>
                         <TableCell>
                           <Input 
                             type="text" 
                             placeholder="Tulis catatan..."
                             className="text-xs"
                             value={student.note}
                             onChange={(e) => updateNote(index, e.target.value)}
                           />
                         </TableCell>
                       </TableRow>
                     );
                   })}
                 </TableBody>
               </Table>
             </CardContent>
           </Card>

           {/* Footer Actions */}
           <div className="flex justify-end pt-4 pb-12">
              <Button 
                size="lg" 
                onClick={handleSave} 
                className="w-full md:w-auto min-w-[200px]"
                disabled={isSaving}
              >
                 {isSaving ? (
                   <>Menyimpan...</>
                 ) : (
                   <>
                     <Save className="mr-2 size-4" />
                     Simpan Data Nilai
                   </>
                 )}
              </Button>
           </div>
        </div>
      )}
    </div>
  );
}

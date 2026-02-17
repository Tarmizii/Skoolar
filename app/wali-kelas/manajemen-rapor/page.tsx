"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  Download, Eye, CheckCircle2,
  AlertCircle, Search, Send, ArrowLeft
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RaporDocument } from "@/components/reports/RaporDocument";

// Dynamic imports for React-PDF to avoid SSR issues
const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false, loading: () => <div className="h-[800px] w-full flex items-center justify-center bg-muted/20 text-muted-foreground">Loading PDF Viewer...</div> }
);

const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false, loading: () => <Button disabled variant="outline"><Download className="size-4 mr-2" /> Loading...</Button> }
);

/* ═══════════════════════════════════════════
   Mock Data
   ═══════════════════════════════════════════ */

const STUDENTS = Array.from({ length: 32 }).map((_, i) => {
  const isComplete = i % 3 !== 0; // 2/3 complete
  const isApproved = isComplete && i % 4 !== 0; // Some complete but not approved
  
  return {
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
    class: "X-IPA-1",
    semester: "Ganjil",
    academicYear: "2025/2026",
    isComplete,
    status: isApproved ? "Disetujui" : isComplete ? "Draft" : "Draft",
    missingData: isComplete ? [] : ["Nilai Matematika Kosong", "Catatan Wali Kelas Belum Diisi"],
  };
});

// Mock Grades Generator
const generateGrades = () => [
  { subject: "Pendidikan Agama", kkm: 75, score: 85, predikat: "B", description: "Baik dalam pemahaman materi." },
  { subject: "PPKn", kkm: 75, score: 82, predikat: "B", description: "Cukup aktif dalam diskusi." },
  { subject: "Bahasa Indonesia", kkm: 75, score: 78, predikat: "C", description: "Perlu ditingkatkan lagi." },
  { subject: "Matematika", kkm: 75, score: 90, predikat: "A", description: "Sangat baik dalam perhitungan." },
  { subject: "Sejarah Indonesia", kkm: 75, score: 88, predikat: "A", description: "Memahami konsep sejarah dengan baik." },
  { subject: "Bahasa Inggris", kkm: 75, score: 80, predikat: "B", description: "Speaking perlu latihan." },
  { subject: "Seni Budaya", kkm: 75, score: 92, predikat: "A", description: "Kreatif dan inovatif." },
  { subject: "PJOK", kkm: 75, score: 85, predikat: "B", description: "Fisik prima." },
  { subject: "Prakarya", kkm: 75, score: 88, predikat: "A", description: "Hasil karya memuaskan." },
  { subject: "Biologi", kkm: 75, score: 76, predikat: "C", description: "Perlu remedial bab sel." },
];

/* ═══════════════════════════════════════════
   Page Component
   ═══════════════════════════════════════════ */

export default function ManajemenRaporPage() {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState(STUDENTS);
  
  // View State
  const [view, setView] = useState<'list' | 'preview'>('list');
  const [selectedStudent, setSelectedStudent] = useState<(typeof STUDENTS)[0] | null>(null);

  const filtered = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  const stats = {
    siap: students.filter(s => s.isComplete).length,
    belum: students.filter(s => !s.isComplete).length,
  };

  const handlePublishAll = () => {
    toast.success("Rapor Dipublikasikan", {
      description: "Notifikasi telah dikirim ke aplikasi orang tua.",
    });
  };

  const handleApprove = (id: string, name: string) => {
    setStudents(prev => prev.map(s => 
      s.id === id ? { ...s, status: "Disetujui" } : s
    ));
    toast.success(`Rapor ${name} Disetujui`, {
      description: "Rapor berhasil dikunci.",
    });
  };

  const handlePreview = (student: typeof STUDENTS[0]) => {
    setSelectedStudent(student);
    setView('preview');
  };

  const handleBack = () => {
    setView('list');
    setSelectedStudent(null);
  };

  /* ═══════════════════════════════════════════
     VIEW 2: PREVIEW MODE
     ═══════════════════════════════════════════ */
  if (view === 'preview' && selectedStudent) {
    const documentProps = {
        student: {
            name: selectedStudent.name,
            nis: selectedStudent.nis, // Assuming ID as NIS for now or add NIS to mock
            nisn: "0012345678", // Mock
            class: selectedStudent.class,
            semester: selectedStudent.semester,
            academicYear: selectedStudent.academicYear,
        },
        grades: generateGrades(),
        attendance: { sakit: 2, izin: 1, alpa: 0 },
        extracurriculars: [
            { name: "Pramuka", score: "A", description: "Sangat Aktif" },
            { name: "Basket", score: "B", description: "Baik" }
        ],
    };

    return (
        <div className="flex flex-col gap-6 h-[calc(100vh-100px)]">
             <CustomBreadcrumb homePath="/wali-kelas" items={[
                { label: "Manajemen Rapor", href: "/wali-kelas/manajemen-rapor" },
                { label: "Pratinjau Rapor" },
            ]} />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={handleBack} className="-ml-3">
                        <ArrowLeft className="size-5" />
                    </Button>
                    <div className="space-y-1">
                        <h1 className="text-2xl font-bold tracking-tight">Pratinjau Rapor: {selectedStudent.name}</h1>
                        <p className="text-sm text-muted-foreground">
                            Cek tampilan rapor sebelum dicetak atau dipublikasikan.
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <PDFDownloadLink
                        document={<RaporDocument {...documentProps} />}
                        fileName={`Rapor_${selectedStudent.name.replace(/\s+/g, '_')}_${selectedStudent.class}.pdf`}
                    >
                        {({ loading }: { loading: boolean }) => (
                            <Button disabled={loading} className="gap-2">
                                <Download className="size-4" />
                                {loading ? 'Generating PDF...' : 'Download PDF Resmi'}
                            </Button>
                        )}
                    </PDFDownloadLink>
                </div>
            </div>

            <Card className="flex-1 overflow-hidden border-2">
                <PDFViewer className="w-full h-full border-none">
                    <RaporDocument {...documentProps} />
                </PDFViewer>
            </Card>
        </div>
    );
  }

  /* ═══════════════════════════════════════════
     VIEW 1: LIST MODE
     ═══════════════════════════════════════════ */
  return (
    <div className="flex flex-col gap-6">
      {/* ═══ BREADCRUMB ═══ */}
      <CustomBreadcrumb homePath="/wali-kelas" items={[
        { label: "Manajemen Rapor" },
      ]} />

      {/* ═══ HEADER ═══ */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Manajemen Rapor</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
             <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>Siap Cetak: <span className="font-semibold text-foreground">{stats.siap}</span></span>
             </div>
             <div className="flex items-center gap-2">
                <AlertCircle className="size-4 text-rose-600" />
                <span>Belum Lengkap: <span className="font-semibold text-foreground">{stats.belum}</span></span>
             </div>
          </div>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
             <Button className="gap-2" onClick={handlePublishAll}>
                <Send className="size-4" /> Publikasikan Semua
             </Button>
        </div>
      </div>

      {/* ═══ CONTENT ═══ */}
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
                <TableHead className="w-[300px] font-bold">Siswa</TableHead>
                <TableHead className="w-[200px] font-bold">Kelengkapan Data</TableHead>
                <TableHead className="w-[150px] font-bold">Status Rapor</TableHead>
                <TableHead className="text-right font-bold">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s, idx) => (
                <TableRow key={s.id} className="hover:bg-muted/50">
                  <TableCell className="text-center font-medium">{idx + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                        <Avatar className="size-8">
                            <AvatarImage src={`https://api.dicebear.com/7.x/notionists/svg?seed=${s.name}`} />
                            <AvatarFallback>{s.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{s.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {s.isComplete ? (
                         <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100">
                             <CheckCircle2 className="size-3 mr-1" /> Lengkap
                         </Badge>
                    ) : (
                         <TooltipProvider delayDuration={0}>
                            <Tooltip>
                                <TooltipTrigger>
                                    <Badge variant="secondary" className="bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100">
                                        <AlertCircle className="size-3 mr-1" /> Belum Lengkap
                                    </Badge>
                                </TooltipTrigger>
                                <TooltipContent className="bg-rose-50 text-rose-900 border-rose-200 shadow-md">
                                    <ul className="text-xs list-disc pl-3 space-y-1">
                                        {s.missingData.map((err, i) => (
                                            <li key={i}>{err}</li>
                                        ))}
                                    </ul>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                        s.status === "Disetujui" ? "bg-blue-50 text-blue-700 border-blue-200" :
                        s.status === "Terbit" ? "bg-purple-50 text-purple-700 border-purple-200" :
                        "text-muted-foreground"
                    }>
                        {s.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                        <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-8 gap-1.5"
                            onClick={() => handlePreview(s)}
                            title="Pratinjau"
                        >
                            <Eye className="size-4 text-muted-foreground" /> 
                            <span className="sr-only sm:not-sr-only sm:inline-block">Preview</span>
                        </Button>
                        <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-8 text-xs gap-1.5"
                            onClick={() => handleApprove(s.id, s.name)}
                            disabled={!s.isComplete || s.status === "Disetujui"}
                        >
                            <CheckCircle2 className="size-3" /> Setujui
                        </Button>
                    </div>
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

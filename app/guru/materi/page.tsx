"use client";
import { useState } from "react";
import {
  FileText, Video, Link2, FileImage, Plus, Download, ExternalLink,
  CalendarDays, Clock, Users, CheckCircle2, AlertTriangle, ChevronRight,
  BookOpen, ClipboardList, Upload, X, ArrowLeft, Save, FileUp, Star,
  Bold, Italic, List, Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";

/* ═══════════════════════════════════════════
   Types
   ═══════════════════════════════════════════ */

type MaterialType = "pdf" | "video" | "link" | "doc";
interface Material { id: string; title: string; description: string; type: MaterialType; subject: string; uploadDate: string; fileSize?: string; }
interface Assignment { id: string; title: string; subject: string; className: string; dueDate: string; daysLeft: number; submittedCount: number; totalStudents: number; description: string; }

type SubmissionStatus = "graded" | "waiting" | "late";
interface StudentSubmission {
  id: string; name: string; submittedAt: string; status: SubmissionStatus;
  fileLabel: string; answer: string; grade?: number; feedback?: string;
}

type PageView = "list" | "create" | "grade";

/* ═══════════════════════════════════════════
   Config & Mock Data
   ═══════════════════════════════════════════ */

const TYPE_CFG: Record<MaterialType, { icon: React.ElementType; bg: string; color: string; label: string }> = {
  pdf: { icon: FileText, bg: "bg-rose-500/10", color: "text-rose-600", label: "PDF" },
  video: { icon: Video, bg: "bg-blue-500/10", color: "text-blue-600", label: "Video" },
  link: { icon: Link2, bg: "bg-violet-500/10", color: "text-violet-600", label: "Link" },
  doc: { icon: FileImage, bg: "bg-amber-500/10", color: "text-amber-600", label: "Dokumen" },
};

const INIT_MAT: Material[] = [
  { id: "M001", title: "Modul Aljabar Linear", description: "Modul lengkap aljabar linear: matriks, determinan, SPL.", type: "pdf", subject: "Matematika Wajib", uploadDate: "10 Feb 2026", fileSize: "2.4 MB" },
  { id: "M002", title: "Video: Pengenalan Trigonometri", description: "Konsep dasar sin, cos, tan dan penerapannya.", type: "video", subject: "Matematika Wajib", uploadDate: "8 Feb 2026", fileSize: "150 MB" },
  { id: "M003", title: "Referensi: Khan Academy — Calculus", description: "Bahan belajar mandiri kalkulus dari Khan Academy.", type: "link", subject: "Matematika Peminatan", uploadDate: "5 Feb 2026" },
  { id: "M004", title: "Slide: Statistika Dasar", description: "Mean, median, modus, dan simpangan baku.", type: "doc", subject: "Matematika Wajib", uploadDate: "3 Feb 2026", fileSize: "4.1 MB" },
  { id: "M005", title: "Contoh Soal: Limit Fungsi", description: "30 soal limit fungsi aljabar & trigonometri.", type: "pdf", subject: "Matematika Peminatan", uploadDate: "1 Feb 2026", fileSize: "1.8 MB" },
  { id: "M006", title: "Video: Transformasi Geometri", description: "Translasi, refleksi, rotasi, dilatasi + contoh.", type: "video", subject: "Matematika Peminatan", uploadDate: "28 Jan 2026", fileSize: "220 MB" },
];

const INIT_ASG: Assignment[] = [
  { id: "A001", title: "Tugas Harian 1 — Persamaan Kuadrat", subject: "Matematika Wajib", className: "X-MIPA-1", dueDate: "14 Feb 2026", daysLeft: 2, submittedCount: 28, totalStudents: 32, description: "Soal no 1-15 buku paket hal 45." },
  { id: "A002", title: "UTS Matematika Peminatan", subject: "Matematika Peminatan", className: "XI-MIPA-2", dueDate: "12 Feb 2026", daysLeft: 0, submittedCount: 26, totalStudents: 28, description: "BAB 1-3: Aljabar, Matriks, Transformasi." },
  { id: "A003", title: "Project — Statistika Lapangan", subject: "Matematika Wajib", className: "X-MIPA-3", dueDate: "20 Feb 2026", daysLeft: 8, submittedCount: 12, totalStudents: 30, description: "Data lapangan min 50 sampel + tabel frekuensi." },
  { id: "A004", title: "Latihan — Limit Trigonometri", subject: "Matematika Peminatan", className: "XII-MIPA-1", dueDate: "15 Feb 2026", daysLeft: 3, submittedCount: 20, totalStudents: 26, description: "10 soal limit trigonometri." },
  { id: "A005", title: "Tugas Harian 2 — Logaritma", subject: "Matematika Wajib", className: "X-MIPA-1", dueDate: "18 Feb 2026", daysLeft: 6, submittedCount: 5, totalStudents: 32, description: "Modul hal 62-65." },
];

function buildMockSubmissions(assignmentId: string): StudentSubmission[] {
  const pool: Omit<StudentSubmission, "status">[] = [
    { id: `${assignmentId}-S1`, name: "Andi Pratama", submittedAt: "12 Feb 2026, 08:30", fileLabel: "tugas_andi.pdf", answer: "Pada soal nomor 1, saya menggunakan metode eliminasi untuk menyelesaikan persamaan kuadrat. Pertama, saya menentukan diskriminan D=b²-4ac, kemudian menghitung akar-akarnya dengan rumus abc. Hasil yang saya dapatkan adalah x₁=3 dan x₂=-2." },
    { id: `${assignmentId}-S2`, name: "Budi Santoso", submittedAt: "13 Feb 2026, 14:15", fileLabel: "jawaban_budi.docx", answer: "Untuk soal statistika, saya telah mengumpulkan data dari 50 responden di lingkungan sekolah. Data dikumpulkan melalui survei langsung. Tabel frekuensi dan histogram terlampir pada file." },
    { id: `${assignmentId}-S3`, name: "Citra Anindya", submittedAt: "14 Feb 2026, 23:50", fileLabel: "citra_submission.pdf", answer: "Jawaban lengkap soal 1-15 terlampir. Beberapa soal bonus juga sudah saya kerjakan sebagai latihan tambahan. Mohon koreksinya, Pak/Bu." },
    { id: `${assignmentId}-S4`, name: "Dimas Nugroho", submittedAt: "11 Feb 2026, 10:00", fileLabel: "dimas_tugas.pdf", answer: "Saya mengerjakan semua soal sesuai instruksi. Untuk soal nomor 7 dan 12, saya menggunakan pendekatan grafik untuk memverifikasi jawaban analitis." },
    { id: `${assignmentId}-S5`, name: "Eka Putri", submittedAt: "15 Feb 2026, 01:20", fileLabel: "tugas_eka.pdf", answer: "Mohon maaf terlambat mengumpulkan, Pak/Bu. Berikut jawaban saya untuk soal 1-15." },
  ];
  return pool.map((s, i) => ({
    ...s,
    status: (i === 4 ? "late" : "waiting") as SubmissionStatus,
  }));
}

/* ═══════════════════════════════════════════
   Sub-Components
   ═══════════════════════════════════════════ */

/* Material card */
function MatCard({ m }: { m: Material }) {
  const c = TYPE_CFG[m.type]; const Icon = c.icon;
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-md">
      <div className={cn("flex items-center justify-center py-8", c.bg)}>
        <Icon className={cn("size-12 group-hover:scale-110 transition-transform", c.color)} />
      </div>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[0.65rem]">{c.label}</Badge>
          <Badge variant="secondary" className="text-[0.65rem]">{m.subject}</Badge>
        </div>
        <h3 className="font-semibold text-sm leading-snug line-clamp-2">{m.title}</h3>
        <p className="text-xs text-muted-foreground line-clamp-2">{m.description}</p>
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-1 text-[0.65rem] text-muted-foreground">
            <CalendarDays className="size-3" />{m.uploadDate}{m.fileSize && <><span className="mx-1">•</span>{m.fileSize}</>}
          </div>
          <Button size="sm" variant="ghost" className="h-7 text-xs gap-1 px-2">
            {m.type === "link" ? <><ExternalLink className="size-3" />Buka</> : <><Download className="size-3" />Unduh</>}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* Assignment row */
function AsgRow({ a, onGrade }: { a: Assignment; onGrade: (a: Assignment) => void }) {
  const pct = Math.round((a.submittedCount / a.totalStudents) * 100);
  const over = a.daysLeft <= 0, urgent = a.daysLeft > 0 && a.daysLeft <= 2;
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-4 md:p-5">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-3">
              <div className={cn("flex size-10 items-center justify-center rounded-lg shrink-0", over ? "bg-muted" : urgent ? "bg-amber-500/10" : "bg-primary/10")}>
                <ClipboardList className={cn("size-5", over ? "text-muted-foreground" : urgent ? "text-amber-600" : "text-primary")} />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-sm">{a.title}</h3>
                <div className="flex items-center gap-2 mt-1"><Badge variant="secondary" className="text-[0.65rem]">{a.subject}</Badge><span className="text-xs text-muted-foreground">{a.className}</span></div>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{a.description}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div className="text-center">
              <div className={cn("flex items-center gap-1 text-xs font-medium", over ? "text-muted-foreground" : urgent ? "text-amber-600" : "")}>
                {over ? <CheckCircle2 className="size-3.5" /> : urgent ? <AlertTriangle className="size-3.5" /> : <Clock className="size-3.5" />}
                {over ? "Ditutup" : `${a.daysLeft} hari lagi`}
              </div>
              <p className="text-[0.6rem] text-muted-foreground mt-0.5">{a.dueDate}</p>
            </div>
            <div className="text-center min-w-[80px]">
              <div className="flex items-center gap-1 text-xs font-medium"><Users className="size-3.5" />{a.submittedCount}/{a.totalStudents}</div>
              <div className="h-1.5 w-full bg-muted rounded-full mt-1.5 overflow-hidden">
                <div className={cn("h-full rounded-full", pct === 100 ? "bg-emerald-500" : pct >= 70 ? "bg-primary" : "bg-amber-500")} style={{ width: `${pct}%` }} />
              </div>
              <p className="text-[0.6rem] text-muted-foreground mt-0.5">{pct}%</p>
            </div>
          </div>
          <Button size="sm" variant={over ? "outline" : "default"} className="gap-1.5 shrink-0" onClick={() => onGrade(a)}>Periksa Tugas<ChevronRight className="size-4" /></Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* ═══════════════════════════════════════════
   View: CREATE FORM (replaces entire grid)
   ═══════════════════════════════════════════ */

function CreateView({ onBack, onMat, onAsg }: { onBack: () => void; onMat: (m: Material) => void; onAsg: (a: Assignment) => void }) {
  const [mode, setMode] = useState<"materi" | "tugas">("materi");
  const isMateri = mode === "materi";

  /* Shared state */
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [file, setFile] = useState("");
  const [subject, setSubject] = useState("");
  const [cls, setCls] = useState("");
  const [mType, setMType] = useState<MaterialType>("pdf");
  const [deadline, setDeadline] = useState("");
  const [deadlineTime, setDeadlineTime] = useState("23:59");

  const handleSave = () => {
    if (!title.trim()) { toast.error("Judul wajib diisi."); return; }
    if (isMateri) {
      onMat({ id: `M${Date.now()}`, title, description: body || "Materi baru.", type: mType, subject: subject || "Matematika Wajib", uploadDate: "13 Feb 2026", fileSize: file ? "1.2 MB" : undefined });
      toast.success("Materi berhasil dipublikasikan!");
    } else {
      onAsg({ id: `A${Date.now()}`, title, description: body || "Tugas baru.", subject: subject || "Matematika Wajib", className: cls || "X-MIPA-1", dueDate: deadline || "25 Feb 2026", daysLeft: 13, submittedCount: 0, totalStudents: 32 });
      toast.success("Tugas berhasil dipublikasikan!");
    }
    onBack();
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={onBack}>
          <ArrowLeft className="size-4" />Kembali
        </Button>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Editor Bahan Ajar &amp; Tugas</h1>
          <p className="text-sm text-muted-foreground">Buat materi pembelajaran atau tugas untuk siswa.</p>
        </div>
      </div>

      {/* ─── Content Type Selector ─── */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-muted-foreground">Apa yang ingin Anda buat?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Materi Card */}
          <button
            type="button"
            onClick={() => setMode("materi")}
            className={cn(
              "relative flex items-start gap-4 p-5 rounded-xl border-2 text-left transition-all",
              isMateri
                ? "border-primary ring-2 ring-primary/20 bg-primary/5"
                : "border-muted hover:border-muted-foreground/30 hover:bg-muted/30"
            )}
          >
            <div className={cn("flex size-11 items-center justify-center rounded-lg shrink-0", isMateri ? "bg-primary/10" : "bg-muted")}>
              <BookOpen className={cn("size-5", isMateri ? "text-primary" : "text-muted-foreground")} />
            </div>
            <div>
              <p className="font-semibold text-sm">Bahan Ajar (Materi)</p>
              <p className="text-xs text-muted-foreground mt-0.5">Dokumen, video, atau link untuk dipelajari siswa.</p>
            </div>
            {isMateri && <div className="absolute top-3 right-3"><CheckCircle2 className="size-5 text-primary" /></div>}
          </button>

          {/* Tugas Card */}
          <button
            type="button"
            onClick={() => setMode("tugas")}
            className={cn(
              "relative flex items-start gap-4 p-5 rounded-xl border-2 text-left transition-all",
              !isMateri
                ? "border-primary ring-2 ring-primary/20 bg-primary/5"
                : "border-muted hover:border-muted-foreground/30 hover:bg-muted/30"
            )}
          >
            <div className={cn("flex size-11 items-center justify-center rounded-lg shrink-0", !isMateri ? "bg-primary/10" : "bg-muted")}>
              <ClipboardList className={cn("size-5", !isMateri ? "text-primary" : "text-muted-foreground")} />
            </div>
            <div>
              <p className="font-semibold text-sm">Penugasan (Tugas)</p>
              <p className="text-xs text-muted-foreground mt-0.5">Aktivitas yang memerlukan pengumpulan jawaban.</p>
            </div>
            {!isMateri && <div className="absolute top-3 right-3"><CheckCircle2 className="size-5 text-primary" /></div>}
          </button>
        </div>
      </div>

      {/* ─── 2-Column Editor Layout ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── LEFT: Main Content (col-span-2) ── */}
        <Card className="lg:col-span-2">
          <CardContent className="p-5 md:p-6 space-y-5">
            {/* Title input */}
            <Input
              placeholder={isMateri ? "Masukkan judul materi di sini..." : "Masukkan judul tugas di sini..."}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-xl font-bold border-0 border-b rounded-none px-0 shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/40 h-auto py-3"
            />

            {/* Faux Rich Text Editor */}
            <div className="space-y-0">
              <div className="flex items-center gap-1 px-3 py-2 bg-muted/50 border border-b-0 rounded-t-lg">
                <button type="button" className="p-1.5 rounded hover:bg-muted transition-colors"><Bold className="size-4 text-muted-foreground" /></button>
                <button type="button" className="p-1.5 rounded hover:bg-muted transition-colors"><Italic className="size-4 text-muted-foreground" /></button>
                <button type="button" className="p-1.5 rounded hover:bg-muted transition-colors"><List className="size-4 text-muted-foreground" /></button>
                <div className="h-4 w-px bg-border mx-1" />
                <span className="text-[0.65rem] text-muted-foreground/60">Format Toolbar</span>
              </div>
              <Textarea
                placeholder={isMateri ? "Deskripsi atau penjelasan materi..." : "Instruksi detail untuk tugas..."}
                rows={8}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="rounded-t-none border-t-0 resize-none focus-visible:ring-0"
              />
            </div>

            {/* File Upload Zone */}
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">Lampiran File</Label>
              <div
                className={cn(
                  "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all",
                  "hover:border-primary/50 hover:bg-primary/5",
                  file && "border-emerald-300 bg-emerald-50/50"
                )}
                onClick={() => setFile(file ? "" : "document.pdf")}
              >
                {file ? (
                  <div className="flex items-center justify-center gap-3 text-emerald-700">
                    <CheckCircle2 className="size-5" />
                    <span className="text-sm font-medium">{file}</span>
                    <button onClick={(e) => { e.stopPropagation(); setFile(""); }} className="p-1 rounded-full hover:bg-emerald-200 transition-colors">
                      <X className="size-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="size-10 mx-auto text-muted-foreground/40 mb-3" />
                    <p className="text-sm text-muted-foreground font-medium">Klik atau seret file ke sini</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">PDF, DOCX, PPTX, MP4, atau link • Maks 50MB</p>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ── RIGHT: Settings Sidebar (col-span-1) ── */}
        <div className="space-y-5">
          <Card>
            <CardContent className="p-5 space-y-5">
              <h3 className="font-semibold text-sm flex items-center gap-2 text-muted-foreground">
                <Settings className="size-4" />Pengaturan
              </h3>

              {/* Konteks Akademik */}
              <div className="space-y-4">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Konteks Akademik</p>

                {isMateri && (
                  <div className="space-y-2">
                    <Label className="text-xs">Tipe Materi</Label>
                    <Select value={mType} onValueChange={(v) => setMType(v as MaterialType)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="doc">Dokumen</SelectItem>
                        <SelectItem value="video">Video</SelectItem>
                        <SelectItem value="link">Link Eksternal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <Label className="text-xs">Mata Pelajaran</Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger><SelectValue placeholder="Pilih Mapel" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Matematika Wajib">Matematika Wajib</SelectItem>
                      <SelectItem value="Matematika Peminatan">Matematika Peminatan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs">Kelas Tujuan</Label>
                  <Select value={cls} onValueChange={setCls}>
                    <SelectTrigger><SelectValue placeholder="Pilih Kelas" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="X-MIPA-1">X-MIPA-1</SelectItem>
                      <SelectItem value="XI-MIPA-1">XI-MIPA-1</SelectItem>
                      <SelectItem value="XI-MIPA-2">XI-MIPA-2</SelectItem>
                      <SelectItem value="XII-MIPA-1">XII-MIPA-1</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Pengaturan Tugas (Conditional) */}
              {!isMateri && (
                <div className="space-y-4 pt-4 border-t">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Pengaturan Tugas</p>
                  <div className="space-y-2">
                    <Label className="text-xs">Tanggal Deadline</Label>
                    <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Waktu Deadline</Label>
                    <Input type="time" value={deadlineTime} onChange={(e) => setDeadlineTime(e.target.value)} />
                  </div>
                </div>
              )}

              {/* Action */}
              <div className="pt-4 border-t space-y-3">
                <Button className="w-full gap-2" onClick={handleSave}>
                  <CheckCircle2 className="size-4" />Simpan &amp; Publikasikan
                </Button>
                <Button variant="outline" className="w-full" onClick={onBack}>Batal</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   View: GRADING (replaces entire grid)
   ═══════════════════════════════════════════ */

const STATUS_BADGE: Record<SubmissionStatus, { label: string; cls: string }> = {
  graded: { label: "Dinilai", cls: "bg-emerald-500/10 text-emerald-700 border-emerald-200" },
  waiting: { label: "Menunggu", cls: "bg-amber-500/10 text-amber-700 border-amber-200" },
  late: { label: "Terlambat", cls: "bg-rose-500/10 text-rose-700 border-rose-200" },
};

function GradingView({ assignment, onBack }: { assignment: Assignment; onBack: () => void }) {
  const [submissions, setSubmissions] = useState<StudentSubmission[]>(() => buildMockSubmissions(assignment.id));
  const [selectedId, setSelectedId] = useState<string>(submissions[0]?.id ?? "");
  const [gradeInput, setGradeInput] = useState("");
  const [feedbackInput, setFeedbackInput] = useState("");

  const selected = submissions.find((s) => s.id === selectedId);

  const handleSelect = (s: StudentSubmission) => {
    setSelectedId(s.id);
    setGradeInput(s.grade !== undefined ? String(s.grade) : "");
    setFeedbackInput(s.feedback ?? "");
  };

  const handleSave = () => {
    const val = Number(gradeInput);
    if (isNaN(val) || val < 0 || val > 100) { toast.error("Nilai harus antara 0–100."); return; }
    setSubmissions((prev) =>
      prev.map((s) => s.id === selectedId ? { ...s, grade: val, feedback: feedbackInput, status: "graded" as SubmissionStatus } : s)
    );
    toast.success(`Penilaian untuk ${selected?.name} disimpan!`);
  };

  const gradedCount = submissions.filter((s) => s.status === "graded").length;

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="outline" size="sm" className="gap-1.5 w-fit" onClick={onBack}>
          <ArrowLeft className="size-4" />Kembali ke Daftar
        </Button>
        <div className="text-right space-y-0.5">
          <p className="text-xs text-muted-foreground">Progres</p>
          <p className="text-sm font-semibold">{gradedCount}/{submissions.length} dinilai</p>
        </div>
      </div>

      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
          <ClipboardList className="size-5 text-primary" />{assignment.title}
        </h1>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><CalendarDays className="size-3" />Deadline: {assignment.dueDate}</span>
          <span>•</span>
          <Badge variant="secondary" className="text-[0.65rem]">{assignment.subject}</Badge>
          <span className="text-[0.65rem]">{assignment.className}</span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-5">
        {/* Left – Student list */}
        <Card className="overflow-hidden">
          <div className="p-3 border-b bg-muted/40">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Daftar Siswa</p>
          </div>
          <div className="divide-y max-h-[520px] overflow-y-auto">
            {submissions.map((s) => {
              const badge = STATUS_BADGE[s.status];
              const active = s.id === selectedId;
              return (
                <button key={s.id} onClick={() => handleSelect(s)} className={cn("w-full text-left p-3 flex items-center gap-3 transition-colors hover:bg-muted/60", active && "bg-primary/5 border-l-2 border-l-primary")}>
                  <div className="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-bold uppercase shrink-0">
                    {s.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn("text-sm font-medium truncate", active && "text-primary")}>{s.name}</p>
                    <p className="text-[0.65rem] text-muted-foreground">{s.submittedAt}</p>
                  </div>
                  <Badge variant="outline" className={cn("text-[0.6rem] shrink-0", badge.cls)}>{badge.label}</Badge>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Right – Detail & Grading */}
        {selected ? (
          <div className="space-y-5">
            <Card>
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm">Jawaban — {selected.name}</h3>
                  <Badge variant="outline" className={cn("text-[0.65rem]", STATUS_BADGE[selected.status].cls)}>{STATUS_BADGE[selected.status].label}</Badge>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 shrink-0"><FileUp className="size-5 text-primary" /></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{selected.fileLabel}</p>
                    <p className="text-[0.65rem] text-muted-foreground">Dikumpulkan {selected.submittedAt}</p>
                  </div>
                  <Button size="sm" variant="ghost" className="gap-1 h-8 text-xs"><Download className="size-3.5" />Unduh</Button>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Teks Jawaban</Label>
                  <div className="rounded-lg bg-muted/30 border p-4 text-sm leading-relaxed whitespace-pre-wrap min-h-[100px]">{selected.answer}</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 space-y-4">
                <h3 className="font-semibold text-sm flex items-center gap-2"><Star className="size-4 text-amber-500" />Penilaian</h3>
                <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-4">
                  <div className="space-y-2">
                    <Label>Nilai (0–100)</Label>
                    <Input type="number" min={0} max={100} placeholder="85" value={gradeInput} onChange={(e) => setGradeInput(e.target.value)} className="text-lg font-bold text-center" />
                  </div>
                  <div className="space-y-2">
                    <Label>Umpan Balik</Label>
                    <Textarea placeholder="Berikan komentar atau catatan untuk siswa..." rows={3} value={feedbackInput} onChange={(e) => setFeedbackInput(e.target.value)} />
                  </div>
                </div>
                <div className="flex justify-end pt-2">
                  <Button className="gap-2" onClick={handleSave}><Save className="size-4" />Simpan Penilaian</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent className="flex items-center justify-center h-64 text-muted-foreground text-sm">
              Pilih siswa dari daftar untuk memulai penilaian.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════ */

export default function TeacherMaterialsPage() {
  const [view, setView] = useState<PageView>("list");
  const [activeTab, setActiveTab] = useState("materials");
  const [materials, setMaterials] = useState<Material[]>(INIT_MAT);
  const [assignments, setAssignments] = useState<Assignment[]>(INIT_ASG);
  const [gradingAssignment, setGradingAssignment] = useState<Assignment | null>(null);

  /* Dynamic breadcrumb */
  const breadcrumbItems = (() => {
    const base = { label: "Materi & Tugas", href: undefined as string | undefined };
    if (view === "list") return [{ label: "Akademik" }, { ...base }];
    if (view === "create") { base.href = "#"; return [{ label: "Akademik" }, base, { label: "Editor Baru" }]; }
    if (view === "grade") { base.href = "#"; return [{ label: "Akademik" }, base, { label: "Penilaian" }]; }
    return [{ label: "Akademik" }, base];
  })();

  /* Handlers */
  const openGrading = (a: Assignment) => {
    setGradingAssignment(a);
    setView("grade");
  };

  const goToList = () => {
    setView("list");
    setGradingAssignment(null);
  };

  /* ── VIEW: CREATE ─── */
  if (view === "create") {
    return (
      <div className="flex flex-col gap-4">
        <CustomBreadcrumb homePath="/guru" items={breadcrumbItems} />
        <CreateView
          onBack={goToList}
          onMat={(m) => setMaterials((p) => [m, ...p])}
          onAsg={(a) => setAssignments((p) => [a, ...p])}
        />
      </div>
    );
  }

  /* ── VIEW: GRADE ─── */
  if (view === "grade" && gradingAssignment) {
    return (
      <div className="flex flex-col gap-4">
        <CustomBreadcrumb homePath="/guru" items={breadcrumbItems} />
        <GradingView assignment={gradingAssignment} onBack={goToList} />
      </div>
    );
  }

  /* ── VIEW: LIST (Default) ─── */
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb homePath="/guru" items={breadcrumbItems} />

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2"><BookOpen className="size-6 text-primary" />Materi &amp; Penugasan</h1>
          <p className="text-sm text-muted-foreground">Kelola bahan ajar dan tugas untuk siswa.</p>
        </div>
        <Button className="gap-2" onClick={() => setView("create")}><Plus className="size-4" />Buat Baru</Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="materials" className="gap-1.5 px-4"><BookOpen className="size-3.5" />Bahan Ajar<Badge variant="secondary" className="ml-1 h-5 px-1.5 text-[0.6rem]">{materials.length}</Badge></TabsTrigger>
          <TabsTrigger value="assignments" className="gap-1.5 px-4"><ClipboardList className="size-3.5" />Penugasan<Badge variant="secondary" className="ml-1 h-5 px-1.5 text-[0.6rem]">{assignments.length}</Badge></TabsTrigger>
        </TabsList>

        <TabsContent value="materials" className="mt-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="border-2 border-dashed hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group" onClick={() => setView("create")}>
              <CardContent className="flex flex-col items-center justify-center h-full min-h-[280px] gap-3">
                <div className="flex size-14 items-center justify-center rounded-full bg-muted group-hover:bg-primary/10 transition-colors"><Plus className="size-7 text-muted-foreground group-hover:text-primary transition-colors" /></div>
                <div className="text-center"><p className="font-medium text-sm">Upload Materi Baru</p><p className="text-xs text-muted-foreground mt-0.5">PDF, Video, Dokumen, atau Link</p></div>
              </CardContent>
            </Card>
            {materials.map((m) => <MatCard key={m.id} m={m} />)}
          </div>
        </TabsContent>

        <TabsContent value="assignments" className="mt-5">
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">{assignments.filter((a) => a.daysLeft > 0).length} aktif • {assignments.filter((a) => a.daysLeft <= 0).length} ditutup</p>
            {assignments.map((a) => <AsgRow key={a.id} a={a} onGrade={openGrading} />)}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

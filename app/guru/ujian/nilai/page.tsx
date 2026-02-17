"use client";
import { useState } from "react";
import {
  ArrowLeft, ChevronDown, ChevronRight, CheckCircle2, XCircle,
  ClipboardCheck, CalendarDays, Users, FileText, Save, ChevronLeft,
  MessageSquare, Award,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/* ═══════════════════════════════════════════
   Types
   ═══════════════════════════════════════════ */

interface PGAnswer {
  no: number;
  question: string;
  studentAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  points: number;
  maxPoints: number;
}

interface EssayAnswer {
  no: number;
  question: string;
  studentAnswer: string;
  answerKey: string;
  maxPoints: number;
  score: number | null; // null = belum dinilai
}

interface StudentResult {
  id: string;
  name: string;
  initials: string;
  pgAnswers: PGAnswer[];
  essayAnswers: EssayAnswer[];
  feedback: string;
  isGraded: boolean;
}

/* ═══════════════════════════════════════════
   Mock Data
   ═══════════════════════════════════════════ */

const EXAM_INFO = {
  title: "UAS Matematika Wajib",
  className: "X-IPA-1",
  date: "14 Feb 2026",
  totalStudents: 32,
};

function buildMockStudents(): StudentResult[] {
  const pgBase: Omit<PGAnswer, "studentAnswer" | "isCorrect">[] = [
    { no: 1, question: "Jika f(x) = 2x² + 3x - 5, tentukan nilai f(2).", correctAnswer: "B", points: 10, maxPoints: 10 },
    { no: 2, question: "Himpunan penyelesaian dari x² - 5x + 6 ≤ 0.", correctAnswer: "A", points: 10, maxPoints: 10 },
    { no: 3, question: "Hasil kali matriks A·B jika A=[[1,2],[3,4]] dan B=[[5,6],[7,8]]?", correctAnswer: "A", points: 10, maxPoints: 10 },
    { no: 4, question: "Peluang jumlah mata dadu = 7 jika dilempar dua kali?", correctAnswer: "A", points: 10, maxPoints: 10 },
    { no: 5, question: "Turunan pertama f(x) = (3x² + 1)⁵ adalah?", correctAnswer: "B", points: 10, maxPoints: 10 },
    { no: 6, question: "Nilai dari log₂ 32 adalah?", correctAnswer: "B", points: 5, maxPoints: 5 },
    { no: 7, question: "Determinan matriks [[2,3],[1,4]] adalah?", correctAnswer: "A", points: 5, maxPoints: 5 },
    { no: 8, question: "Bentuk sederhana (x³ · x⁴) / x² adalah?", correctAnswer: "A", points: 5, maxPoints: 5 },
    { no: 9, question: "Gradien garis melalui titik (1,3) dan (4,9)?", correctAnswer: "A", points: 5, maxPoints: 5 },
    { no: 10, question: "Himpunan penyelesaian |2x - 4| = 6 adalah?", correctAnswer: "A", points: 5, maxPoints: 5 },
  ];

  const essayBase: Omit<EssayAnswer, "studentAnswer" | "score">[] = [
    { no: 11, question: "Jelaskan perbedaan limit kiri dan limit kanan. Berikan masing-masing satu contoh fungsi yang memiliki limit kiri ≠ limit kanan.", answerKey: "Limit kiri: nilai fungsi saat x mendekati c dari kiri (x < c). Limit kanan: nilai fungsi saat x mendekati c dari kanan (x > c). Contoh: f(x)=|x|/x di x=0, limit kiri = -1, limit kanan = 1.", maxPoints: 15 },
    { no: 12, question: "Selesaikan SPL berikut menggunakan metode eliminasi dan substitusi:\n2x + 3y = 12\nx - y = 1\nJelaskan setiap langkah penyelesaiannya.", answerKey: "Dari pers. 2: x = y + 1. Substitusi ke pers. 1: 2(y+1) + 3y = 12 → 2y + 2 + 3y = 12 → 5y = 10 → y = 2. Maka x = 3. HP = {(3, 2)}.", maxPoints: 15 },
    { no: 13, question: "Tentukan persamaan garis singgung pada kurva y = x³ di titik x = 2. Sertakan proses lengkap mulai dari mencari gradien hingga persamaan garis.", answerKey: "y' = 3x². Di x=2: m = 3(4) = 12. Titik singgung: (2, 8). Persamaan: y - 8 = 12(x - 2) → y = 12x - 16.", maxPoints: 20 },
  ];

  // Student answer patterns
  const studentData: { name: string; initials: string; pgPattern: string[]; essayTexts: string[]; graded: boolean; essayScores: (number | null)[] }[] = [
    {
      name: "Andi Prasetyo", initials: "AP",
      pgPattern: ["B", "A", "A", "A", "B", "B", "A", "A", "A", "A"], // 10/10 correct
      essayTexts: [
        "Limit kiri adalah nilai fungsi ketika x mendekati suatu titik dari arah kiri (x < c). Limit kanan adalah nilai fungsi ketika x mendekati titik dari arah kanan (x > c). Contohnya fungsi f(x) = |x|/x. Di x = 0, limit kirinya adalah -1 sedangkan limit kanannya adalah 1, sehingga limit di x = 0 tidak ada.",
        "Dari persamaan kedua: x = y + 1.\nSubstitusi ke persamaan pertama:\n2(y + 1) + 3y = 12\n2y + 2 + 3y = 12\n5y = 10\ny = 2\n\nMaka x = 2 + 1 = 3.\nJadi himpunan penyelesaiannya HP = {(3, 2)}.",
        "Diketahui y = x³\nLangkah 1: Cari turunan y' = 3x²\nLangkah 2: Di titik x = 2, gradien m = 3(2²) = 3(4) = 12\nLangkah 3: Titik singgung (2, 2³) = (2, 8)\nLangkah 4: Persamaan garis singgung:\ny - 8 = 12(x - 2)\ny = 12x - 24 + 8\ny = 12x - 16",
      ],
      graded: false, essayScores: [null, null, null],
    },
    {
      name: "Bunga Citra", initials: "BC",
      pgPattern: ["B", "A", "B", "A", "B", "A", "A", "A", "C", "A"], // 7/10 correct
      essayTexts: [
        "Limit kiri itu didekati dari kiri dan limit kanan dari kanan. Contoh: fungsi tangga.",
        "x = y + 1, substitusi: 2y+2+3y=12, 5y=10, y=2, x=3.",
        "y' = 3x², m = 12 di x=2. Titik (2,8). y-8 = 12(x-2). y = 12x-16.",
      ],
      graded: true, essayScores: [8, 13, 18],
    },
    {
      name: "Cahya Dewi", initials: "CD",
      pgPattern: ["B", "A", "A", "C", "B", "B", "C", "A", "A", "B"], // 6/10 correct
      essayTexts: [
        "Limit kiri dan limit kanan adalah cara mendekati suatu nilai. Limit kiri dari kiri, limit kanan dari kanan. Jika keduanya sama maka limitnya ada.",
        "2x + 3y = 12 dan x - y = 1\nDari persamaan 2: x = y+1\nMasukkan ke pers 1: 2(y+1)+3y = 12\n2y+2+3y = 12\n5y = 10, y = 2, x = 3\nHP = {3, 2}",
        "Turunan y = x³ adalah y' = 3x².\nPada x = 2: y' = 12.\ny(2) = 8.\nPersamaan: y = 12x - 16.",
      ],
      graded: false, essayScores: [null, null, null],
    },
    {
      name: "Dimas Arya", initials: "DA",
      pgPattern: ["B", "A", "A", "A", "C", "B", "A", "B", "A", "A"], // 8/10 correct
      essayTexts: [
        "Limit kiri: mendekati dari kiri (x→c⁻). Limit kanan: mendekati dari kanan (x→c⁺). Contoh: fungsi f(x) = {1 jika x>0, -1 jika x<0} di x=0. Limit kiri = -1, limit kanan = 1.",
        "Eliminasi: kalikan pers 2 dengan 2 → 2x-2y=2. Kurangi dengan pers 1: (2x+3y)-(2x-2y)=12-2 → 5y=10 → y=2. Lalu x=3.",
        "y=x³, y'=3x². m=3(4)=12. y₀=8. y-8=12(x-2) → y=12x-16.",
      ],
      graded: true, essayScores: [14, 15, 17],
    },
    {
      name: "Eka Putri", initials: "EP",
      pgPattern: ["B", "C", "A", "A", "B", "B", "A", "A", "B", "C"], // 6/10 correct
      essayTexts: [
        "Limit kiri didekati dari sebelah kiri titik, limit kanan dari sebelah kanan. Kalau tidak sama, limit tidak ada.",
        "x-y=1 jadi x=y+1. Masukkan: 2(y+1)+3y=12 → 5y=10 → y=2, x=3.",
        "Belum sempat mengerjakan soal ini.",
      ],
      graded: false, essayScores: [null, null, null],
    },
  ];

  return studentData.map((s) => {
    const pgAnswers: PGAnswer[] = pgBase.map((pg, i) => {
      const studentAns = s.pgPattern[i];
      const isCorrect = studentAns === pg.correctAnswer;
      return { ...pg, studentAnswer: studentAns, isCorrect, points: isCorrect ? pg.maxPoints : 0 };
    });

    const essayAnswers: EssayAnswer[] = essayBase.map((e, i) => ({
      ...e,
      studentAnswer: s.essayTexts[i],
      score: s.essayScores[i],
    }));

    return {
      id: `STD-${s.initials}`,
      name: s.name,
      initials: s.initials,
      pgAnswers,
      essayAnswers,
      feedback: s.graded ? "Jawaban cukup baik, perhatikan ketelitian pada soal PG." : "",
      isGraded: s.graded,
    };
  });
}

/* ═══════════════════════════════════════════
   PG Accordion Detail
   ═══════════════════════════════════════════ */

function PGDetailAccordion({ answers }: { answers: PGAnswer[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-2.5 bg-muted/40 hover:bg-muted/60 transition-colors"
      >
        <span className="text-xs font-medium">Lihat Detail Jawaban PG</span>
        {open ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
      </button>
      {open && (
        <div className="divide-y max-h-[360px] overflow-y-auto">
          {answers.map((a) => (
            <div key={a.no} className={cn("flex items-start gap-3 px-4 py-2.5 text-sm", a.isCorrect ? "bg-emerald-50/50" : "bg-rose-50/50")}>
              <div className="flex items-center gap-2 shrink-0 w-16">
                {a.isCorrect
                  ? <CheckCircle2 className="size-4 text-emerald-600" />
                  : <XCircle className="size-4 text-rose-500" />
                }
                <span className="text-xs font-mono text-muted-foreground">#{a.no}</span>
              </div>
              <p className="flex-1 text-xs text-muted-foreground truncate">{a.question}</p>
              <div className="flex items-center gap-2 shrink-0 text-xs">
                <span className={cn("font-medium", a.isCorrect ? "text-emerald-700" : "text-rose-600")}>
                  {a.studentAnswer}
                </span>
                {!a.isCorrect && (
                  <span className="text-muted-foreground">
                    (Kunci: <strong className="text-emerald-700">{a.correctAnswer}</strong>)
                  </span>
                )}
                <Badge variant="outline" className={cn("text-[0.55rem] ml-1", a.isCorrect ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-rose-50 text-rose-600 border-rose-200")}>
                  {a.points}/{a.maxPoints}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Page
   ═══════════════════════════════════════════ */

export default function ExamGradingPage() {
  const [allStudents, setAllStudents] = useState<StudentResult[]>(() => buildMockStudents());
  const [selectedStudentId, setSelectedStudentId] = useState(allStudents[0].id);

  const student = allStudents.find((s) => s.id === selectedStudentId)!;
  const studentIdx = allStudents.findIndex((s) => s.id === selectedStudentId);

  // Local essay scores & feedback (editable copies)
  const [essayScores, setEssayScores] = useState<(number | null)[]>(student.essayAnswers.map((e) => e.score));
  const [feedback, setFeedback] = useState(student.feedback);

  // When student changes, sync local state
  const syncToStudent = (id: string) => {
    const s = allStudents.find((st) => st.id === id)!;
    setSelectedStudentId(id);
    setEssayScores(s.essayAnswers.map((e) => e.score));
    setFeedback(s.feedback);
  };

  // Computed scores
  const pgScore = student.pgAnswers.reduce((s, a) => s + a.points, 0);
  const pgMax = student.pgAnswers.reduce((s, a) => s + a.maxPoints, 0);
  const essayTotal = essayScores.reduce<number>((acc, v) => acc + (v ?? 0), 0);
  const essayMax = student.essayAnswers.reduce((acc, a) => acc + a.maxPoints, 0);
  const totalScore = pgScore + essayTotal;
  const totalMax = pgMax + essayMax;

  const gradedCount = allStudents.filter((s) => s.isGraded).length;

  // Save & navigate to next
  const handleSaveAndNext = () => {
    // Validate all essay scores filled
    const incomplete = essayScores.some((s) => s === null);
    if (incomplete) {
      toast.error("Lengkapi semua nilai essay terlebih dahulu.");
      return;
    }

    // Update student in array
    setAllStudents((prev) =>
      prev.map((st) => {
        if (st.id !== selectedStudentId) return st;
        return {
          ...st,
          isGraded: true,
          feedback,
          essayAnswers: st.essayAnswers.map((e, idx) => ({ ...e, score: essayScores[idx] ?? 0 })),
        };
      })
    );

    toast.success(`Nilai ${student.name} berhasil disimpan!`);

    // Move to next ungraded student
    const nextUngraded = allStudents.find((s, i) => i > studentIdx && !s.isGraded && s.id !== selectedStudentId);
    const fallback = allStudents.find((s) => !s.isGraded && s.id !== selectedStudentId);
    const nextStudent = nextUngraded || fallback;
    if (nextStudent) {
      setTimeout(() => syncToStudent(nextStudent.id), 300);
    }
  };

  const handleSaveOnly = () => {
    const incomplete = essayScores.some((s) => s === null);
    if (incomplete) {
      toast.error("Lengkapi semua nilai essay terlebih dahulu.");
      return;
    }

    setAllStudents((prev) =>
      prev.map((st) => {
        if (st.id !== selectedStudentId) return st;
        return {
          ...st,
          isGraded: true,
          feedback,
          essayAnswers: st.essayAnswers.map((e, idx) => ({ ...e, score: essayScores[idx] ?? 0 })),
        };
      })
    );
    toast.success(`Nilai ${student.name} berhasil disimpan!`);
  };

  // Essay key toggle per question
  const [openKeys, setOpenKeys] = useState<Set<number>>(new Set());
  const toggleKey = (no: number) => setOpenKeys((p) => { const n = new Set(p); if (n.has(no)) { n.delete(no); } else { n.add(no); } return n; });

  return (
    <div className="flex flex-col gap-5">
      {/* ═══ HEADER ═══ */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => window.history.back()}>
            <ArrowLeft className="size-4" />Kembali
          </Button>
          <div>
            <h1 className="text-lg font-bold flex items-center gap-2">
              <ClipboardCheck className="size-5 text-primary" />
              Koreksi: {EXAM_INFO.title}
              <Badge variant="secondary" className="text-[0.6rem]">{EXAM_INFO.className}</Badge>
            </h1>
            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
              <span className="flex items-center gap-1"><CalendarDays className="size-3" />{EXAM_INFO.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Users className="size-3" />
                Sudah Dinilai: <strong className="text-foreground">{gradedCount}/{allStudents.length}</strong> Siswa
              </span>
            </div>
          </div>
        </div>

        {/* Student selector */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline" size="icon" className="size-8"
            disabled={studentIdx === 0}
            onClick={() => syncToStudent(allStudents[studentIdx - 1].id)}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Select value={selectedStudentId} onValueChange={syncToStudent}>
            <SelectTrigger className="w-[220px] h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {allStudents.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  <div className="flex items-center gap-2">
                    <span>{s.name}</span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[0.55rem] ml-auto",
                        s.isGraded
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      )}
                    >
                      {s.isGraded ? "Selesai" : "Belum Dinilai"}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline" size="icon" className="size-8"
            disabled={studentIdx === allStudents.length - 1}
            onClick={() => syncToStudent(allStudents[studentIdx + 1].id)}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      {/* ═══ MAIN — 2 COLUMNS ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5 items-start">
        {/* ─── LEFT: Lembar Jawaban Siswa ─── */}
        <div className="space-y-5">
          {/* Section A: PG */}
          <Card>
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <FileText className="size-4 text-primary" />
                  Bagian A — Pilihan Ganda
                  <Badge variant="secondary" className="text-[0.6rem]">Otomatis</Badge>
                </h3>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Skor PG</p>
                  <p className="text-lg font-bold tabular-nums">
                    <span className={cn(pgScore / pgMax >= 0.7 ? "text-emerald-600" : pgScore / pgMax >= 0.4 ? "text-amber-600" : "text-rose-600")}>
                      {pgScore}
                    </span>
                    <span className="text-muted-foreground text-sm font-normal">/{pgMax}</span>
                  </p>
                </div>
              </div>

              {/* Correct / Incorrect summary chips */}
              <div className="flex gap-3 text-xs">
                <span className="flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="size-3.5" />
                  {student.pgAnswers.filter((a) => a.isCorrect).length} Benar
                </span>
                <span className="flex items-center gap-1 text-rose-600">
                  <XCircle className="size-3.5" />
                  {student.pgAnswers.filter((a) => !a.isCorrect).length} Salah
                </span>
              </div>

              <PGDetailAccordion answers={student.pgAnswers} />
            </CardContent>
          </Card>

          {/* Section B: Essay */}
          <Card>
            <CardContent className="p-5 space-y-5">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <MessageSquare className="size-4 text-primary" />
                Bagian B — Essay
                <Badge variant="secondary" className="text-[0.6rem]">Koreksi Manual</Badge>
              </h3>

              {student.essayAnswers.map((essay) => (
                <div key={essay.no} className="space-y-3 pb-5 border-b last:border-b-0 last:pb-0">
                  {/* Question */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[0.6rem]">Soal #{essay.no}</Badge>
                      <span className="text-[0.6rem] text-muted-foreground">Maks. {essay.maxPoints} poin</span>
                    </div>
                    <p className="text-sm font-medium whitespace-pre-wrap">{essay.question}</p>
                  </div>

                  {/* Student answer */}
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">Jawaban Siswa</Label>
                    <div className="rounded-lg bg-sky-50/60 border border-sky-200/60 p-4 text-sm leading-relaxed whitespace-pre-wrap min-h-[60px]">
                      {essay.studentAnswer || <span className="italic text-muted-foreground">Tidak dijawab</span>}
                    </div>
                  </div>

                  {/* Collapsible answer key */}
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleKey(essay.no)}
                      className="flex items-center gap-1.5 text-xs text-primary hover:underline"
                    >
                      {openKeys.has(essay.no) ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
                      {openKeys.has(essay.no) ? "Sembunyikan" : "Lihat"} Kunci Jawaban
                    </button>
                    {openKeys.has(essay.no) && (
                      <div className="mt-2 rounded-lg bg-emerald-50/60 border border-emerald-200/60 p-3 text-sm whitespace-pre-wrap text-emerald-800">
                        {essay.answerKey}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* ─── RIGHT: Panel Penilaian (Sticky) ─── */}
        <div className="lg:sticky lg:top-4 space-y-4">
          {/* Total score card */}
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-background">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Award className="size-4 text-primary" />Total Skor Akhir
                </h3>
                {student.isGraded && (
                  <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 text-[0.6rem]">Sudah Dinilai</Badge>
                )}
              </div>
              <div className="text-center py-3">
                <p className={cn(
                  "text-5xl font-bold tabular-nums tracking-tight",
                  totalScore / totalMax >= 0.7 ? "text-emerald-600" : totalScore / totalMax >= 0.4 ? "text-amber-600" : "text-rose-600"
                )}>
                  {totalScore}
                </p>
                <p className="text-sm text-muted-foreground mt-1">dari {totalMax} poin</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-background rounded-lg border p-2">
                  <p className="text-lg font-bold tabular-nums">{pgScore}</p>
                  <p className="text-[0.6rem] text-muted-foreground uppercase">PG (Otomatis)</p>
                </div>
                <div className="bg-background rounded-lg border p-2">
                  <p className="text-lg font-bold tabular-nums">{essayTotal}</p>
                  <p className="text-[0.6rem] text-muted-foreground uppercase">Essay (Manual)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Essay score inputs */}
          <Card>
            <CardContent className="p-5 space-y-4">
              <h3 className="font-semibold text-sm">Nilai Essay</h3>
              {student.essayAnswers.map((essay, i) => (
                <div key={essay.no} className="space-y-1.5">
                  <Label className="text-xs">
                    Nilai Soal No. {essay.no} <span className="text-muted-foreground">(Maks. {essay.maxPoints})</span>
                  </Label>
                  <Input
                    type="number"
                    min={0}
                    max={essay.maxPoints}
                    placeholder="—"
                    value={essayScores[i] !== null ? essayScores[i]! : ""}
                    onChange={(e) => {
                      const val = e.target.value === "" ? null : Math.min(Number(e.target.value), essay.maxPoints);
                      setEssayScores((prev) => prev.map((s, j) => (j === i ? val : s)));
                    }}
                    className={cn(
                      "h-9 text-center font-semibold",
                      essayScores[i] !== null && "border-emerald-300 bg-emerald-50/50"
                    )}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Feedback */}
          <Card>
            <CardContent className="p-5 space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <MessageSquare className="size-4 text-muted-foreground" />
                Umpan Balik Umum
              </h3>
              <Textarea
                placeholder="Komentar atau catatan untuk siswa..."
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <Button className="w-full gap-2" onClick={handleSaveAndNext}>
              <Save className="size-4" />Simpan & Lanjut ke Siswa Berikutnya
            </Button>
            <Button variant="outline" className="w-full gap-2" onClick={handleSaveOnly}>
              <CheckCircle2 className="size-4" />Simpan Saja
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import {
  Plus, Trash2, ArrowLeft, CheckCircle2, ClipboardList, CalendarDays,
  Clock, FileQuestion, GripVertical, Save, PlusCircle, Bold, Italic,
  ImageIcon, Edit3,
} from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

/* ═══════════════════════════════════════════
   Types
   ═══════════════════════════════════════════ */

type QuestionType = "pg" | "essay";

interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options: string[];       // A–E for PG, ignored for essay
  correctIndex: number;    // PG only
  essayKey: string;        // Essay only
  weight: number;
}

interface ExamPacket {
  id: string;
  title: string;
  targetClasses: string[];
  scheduledAt: string;     // ISO-ish display string
  duration: number;        // minutes
  questions: Question[];
}

/* ═══════════════════════════════════════════
   Initial Mock Data
   ═══════════════════════════════════════════ */

const ALL_CLASSES = ["X-IPA-1", "X-IPA-2", "X-IPA-3", "XI-IPA-1", "XI-IPA-2", "XII-IPA-1"];

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const INIT_PACKETS: ExamPacket[] = [
  {
    id: "PKT-001",
    title: "UH 1 — Aljabar Linear",
    targetClasses: ["X-IPA-1", "X-IPA-2"],
    scheduledAt: "14 Feb 2026, 08:00",
    duration: 90,
    questions: [
      { id: "Q1", type: "pg", text: "Jika f(x) = 2x² + 3x - 5, tentukan nilai f(2).", options: ["7", "9", "11", "13", "15"], correctIndex: 1, essayKey: "", weight: 10 },
      { id: "Q2", type: "pg", text: "Tentukan himpunan penyelesaian dari x² - 5x + 6 ≤ 0.", options: ["2 ≤ x ≤ 3", "x ≤ 2 atau x ≥ 3", "-3 ≤ x ≤ -2", "x < 2", "x > 3"], correctIndex: 0, essayKey: "", weight: 10 },
      { id: "Q3", type: "pg", text: "Hasil kali matriks A·B jika A=[[1,2],[3,4]] dan B=[[5,6],[7,8]]?", options: ["[[19,22],[43,50]]", "[[22,19],[50,43]]", "[[5,12],[21,32]]", "[[19,43],[22,50]]", "[[12,5],[32,21]]"], correctIndex: 0, essayKey: "", weight: 10 },
      { id: "Q4", type: "pg", text: "Peluang jumlah mata dadu = 7 jika dilempar dua kali?", options: ["1/6", "1/12", "5/36", "7/36", "1/4"], correctIndex: 0, essayKey: "", weight: 10 },
      { id: "Q5", type: "pg", text: "Turunan pertama f(x) = (3x² + 1)⁵ adalah?", options: ["5(3x²+1)⁴", "30x(3x²+1)⁴", "15x²(3x²+1)⁴", "6x(3x²+1)⁴", "10x(3x²+1)³"], correctIndex: 1, essayKey: "", weight: 10 },
      { id: "Q6", type: "pg", text: "Nilai dari log₂ 32 adalah?", options: ["4", "5", "6", "3", "8"], correctIndex: 1, essayKey: "", weight: 5 },
      { id: "Q7", type: "pg", text: "Determinan matriks [[2,3],[1,4]] adalah?", options: ["5", "7", "11", "8", "3"], correctIndex: 0, essayKey: "", weight: 5 },
      { id: "Q8", type: "pg", text: "Bentuk sederhana dari (x³ · x⁴) / x² adalah?", options: ["x⁵", "x⁹", "x⁷", "x³", "x⁶"], correctIndex: 0, essayKey: "", weight: 5 },
      { id: "Q9", type: "pg", text: "Gradien garis yang melalui titik (1,3) dan (4,9) adalah?", options: ["2", "3", "1", "6", "1/2"], correctIndex: 0, essayKey: "", weight: 5 },
      { id: "Q10", type: "pg", text: "Himpunan penyelesaian dari |2x - 4| = 6 adalah?", options: ["{-1, 5}", "{1, -5}", "{-1, -5}", "{1, 5}", "{2, 6}"], correctIndex: 0, essayKey: "", weight: 5 },
      { id: "Q11", type: "essay", text: "Jelaskan perbedaan limit kiri dan limit kanan. Berikan contoh.", options: ["", "", "", "", ""], correctIndex: 0, essayKey: "Limit kiri didekati dari kiri, limit kanan dari kanan. Contoh: f(x)=|x|/x.", weight: 15 },
      { id: "Q12", type: "essay", text: "Buktikan bahwa lim(x→0) sin(x)/x = 1 menggunakan teorema apit.", options: ["", "", "", "", ""], correctIndex: 0, essayKey: "Gunakan cos(x) ≤ sin(x)/x ≤ 1 dan teorema apit.", weight: 15 },
      { id: "Q13", type: "essay", text: "Jelaskan integral tentu dan hubungannya dengan luas di bawah kurva.", options: ["", "", "", "", ""], correctIndex: 0, essayKey: "∫[a,b] f(x)dx = luas daerah di bawah kurva f(x) dari a ke b.", weight: 15 },
      { id: "Q14", type: "essay", text: "Selesaikan SPL: 2x+3y=12 dan x-y=1. Jelaskan langkah-langkahnya.", options: ["", "", "", "", ""], correctIndex: 0, essayKey: "Substitusi x=y+1 ke 2(y+1)+3y=12 → y=2, x=3.", weight: 15 },
      { id: "Q15", type: "essay", text: "Tentukan persamaan garis singgung pada kurva y=x³ di titik x=2.", options: ["", "", "", "", ""], correctIndex: 0, essayKey: "y'=3x², m=12. Titik (2,8). Persamaan: y-8=12(x-2) → y=12x-16.", weight: 15 },
    ],
  },
  {
    id: "PKT-002",
    title: "UTS — Trigonometri & Limit",
    targetClasses: ["XI-IPA-1"],
    scheduledAt: "20 Feb 2026, 10:00",
    duration: 120,
    questions: [
      { id: "Q20", type: "pg", text: "Nilai sin(60°) adalah?", options: ["1/2", "√3/2", "√2/2", "1", "0"], correctIndex: 1, essayKey: "", weight: 10 },
      { id: "Q21", type: "pg", text: "lim(x→0) (1-cos x)/x² = ?", options: ["0", "1", "1/2", "2", "∞"], correctIndex: 2, essayKey: "", weight: 10 },
      { id: "Q22", type: "pg", text: "Periode fungsi y = 3sin(2x) adalah?", options: ["π", "2π", "π/2", "3π", "4π"], correctIndex: 0, essayKey: "", weight: 10 },
      { id: "Q23", type: "essay", text: "Jelaskan hubungan antara identitas trigonometri dasar.", options: ["", "", "", "", ""], correctIndex: 0, essayKey: "sin²θ+cos²θ=1, tan θ=sin θ/cos θ, dll.", weight: 20 },
    ],
  },
  {
    id: "PKT-003",
    title: "Remedial — Matriks & Determinan",
    targetClasses: ["X-IPA-3"],
    scheduledAt: "22 Feb 2026, 13:00",
    duration: 60,
    questions: [
      { id: "Q30", type: "pg", text: "Jika A=[[a,b],[c,d]], maka det(A)=?", options: ["ad-bc", "ac-bd", "ab-cd", "ad+bc", "a+d"], correctIndex: 0, essayKey: "", weight: 20 },
      { id: "Q31", type: "essay", text: "Tentukan invers matriks [[2,1],[5,3]] dan verifikasi hasilnya.", options: ["", "", "", "", ""], correctIndex: 0, essayKey: "det=1. Invers=[[3,-1],[-5,2]]. Verifikasi A·A⁻¹=I.", weight: 30 },
    ],
  },
];

/* ═══════════════════════════════════════════
   Helpers
   ═══════════════════════════════════════════ */

function summariseQuestions(qs: Question[]) {
  const pg = qs.filter((q) => q.type === "pg").length;
  const essay = qs.filter((q) => q.type === "essay").length;
  const parts: string[] = [];
  if (pg) parts.push(`${pg} PG`);
  if (essay) parts.push(`${essay} Essay`);
  return parts.join(", ") || "0 soal";
}

function emptyQuestion(type: QuestionType): Question {
  return { id: makeId(), type, text: "", options: ["", "", "", "", ""], correctIndex: 0, essayKey: "", weight: 10 };
}

/* ═══════════════════════════════════════════
   Class Multi-Select (simple toggle chips)
   ═══════════════════════════════════════════ */

function ClassMultiSelect({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const toggle = (cls: string) => {
    onChange(value.includes(cls) ? value.filter((c) => c !== cls) : [...value, cls]);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {ALL_CLASSES.map((cls) => {
        const active = value.includes(cls);
        return (
          <button
            key={cls}
            type="button"
            onClick={() => toggle(cls)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
              active
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-muted/50 text-muted-foreground border-muted-foreground/20 hover:border-primary/50 hover:text-foreground"
            )}
          >
            {cls}
          </button>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════
   Question Card (Builder Repeater Item)
   ═══════════════════════════════════════════ */

function QuestionCard({
  question,
  index,
  onChange,
  onDelete,
}: {
  question: Question;
  index: number;
  onChange: (q: Question) => void;
  onDelete: () => void;
}) {
  const isPG = question.type === "pg";
  const typeLabel = isPG ? "Pilihan Ganda" : "Essay";

  return (
    <Card className="overflow-hidden border-l-4 border-l-primary/30">
      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GripVertical className="size-4 text-muted-foreground/50" />
            <h4 className="font-semibold text-sm">
              Soal #{index + 1}{" "}
              <span className="font-normal text-muted-foreground">({typeLabel})</span>
            </h4>
            <Badge variant="outline" className="text-[0.6rem] ml-1">
              {isPG ? "PG" : "Essay"}
            </Badge>
          </div>
          <Button variant="ghost" size="icon" className="size-8 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={onDelete}>
            <Trash2 className="size-4" />
          </Button>
        </div>

        {/* Question body — faux rich-text */}
        <div className="space-y-1.5">
          <Label className="text-xs">Pertanyaan</Label>
          <div className="border rounded-lg overflow-hidden">
            <div className="flex items-center gap-1 px-3 py-1.5 bg-muted/50 border-b">
              <button type="button" className="p-1 rounded hover:bg-muted"><Bold className="size-3.5" /></button>
              <button type="button" className="p-1 rounded hover:bg-muted"><Italic className="size-3.5" /></button>
              <button type="button" className="p-1 rounded hover:bg-muted"><ImageIcon className="size-3.5" /></button>
              <span className="text-[0.6rem] text-muted-foreground ml-2">Toolbar</span>
            </div>
            <Textarea
              placeholder="Ketik pertanyaan di sini..."
              rows={3}
              value={question.text}
              onChange={(e) => onChange({ ...question, text: e.target.value })}
              className="border-0 rounded-none focus-visible:ring-0 shadow-none"
            />
          </div>
        </div>

        {/* PG: Options A–E with radio for correct answer */}
        {isPG && (
          <div className="space-y-2.5">
            <Label className="text-xs">Pilihan Jawaban — klik huruf untuk menandai kunci</Label>
            {question.options.map((opt, i) => {
              const letter = String.fromCharCode(65 + i);
              const isCorrect = question.correctIndex === i;
              return (
                <div key={i} className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onChange({ ...question, correctIndex: i })}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full border-2 text-xs font-bold transition-all shrink-0",
                      isCorrect
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm"
                        : "border-muted-foreground/30 text-muted-foreground hover:border-primary"
                    )}
                  >
                    {letter}
                  </button>
                  <Input
                    placeholder={`Opsi ${letter}`}
                    value={opt}
                    onChange={(e) => {
                      const next = [...question.options];
                      next[i] = e.target.value;
                      onChange({ ...question, options: next });
                    }}
                    className={cn(isCorrect && "border-emerald-300 bg-emerald-50/50")}
                  />
                  {isCorrect && (
                    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 shrink-0 text-[0.6rem]">
                      Kunci
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Essay: answer key */}
        {!isPG && (
          <div className="space-y-1.5">
            <Label className="text-xs">Kunci Jawaban / Poin Penting</Label>
            <Textarea
              placeholder="Tulis kunci jawaban atau poin penilaian..."
              rows={3}
              value={question.essayKey}
              onChange={(e) => onChange({ ...question, essayKey: e.target.value })}
            />
          </div>
        )}

        {/* Weight */}
        <div className="flex items-center gap-3 pt-2 border-t">
          <Label className="text-xs shrink-0">Bobot Nilai</Label>
          <Input
            type="number"
            min={0}
            className="w-24 h-8 text-center text-sm font-semibold"
            value={question.weight}
            onChange={(e) => onChange({ ...question, weight: Number(e.target.value) || 0 })}
          />
          <span className="text-xs text-muted-foreground">poin</span>
        </div>
      </CardContent>
    </Card>
  );
}

/* ═══════════════════════════════════════════
   Packet Editor (Create / Edit)
   ═══════════════════════════════════════════ */

function PacketEditor({
  initial,
  onSave,
  onBack,
}: {
  initial?: ExamPacket;
  onSave: (p: ExamPacket) => void;
  onBack: () => void;
}) {
  const isEdit = !!initial;
  const [title, setTitle] = useState(initial?.title ?? "");
  const [scheduledDate, setScheduledDate] = useState(initial ? "" : "");
  const [scheduledTime, setScheduledTime] = useState(initial ? "" : "08:00");
  const [targetClasses, setTargetClasses] = useState<string[]>(initial?.targetClasses ?? []);
  const [duration, setDuration] = useState(initial?.duration ?? 90);
  const [questions, setQuestions] = useState<Question[]>(initial?.questions ?? []);

  const updateQuestion = (idx: number, q: Question) => {
    setQuestions((prev) => prev.map((p, i) => (i === idx ? q : p)));
  };
  const deleteQuestion = (idx: number) => {
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  };
  const addQuestion = (type: QuestionType) => {
    setQuestions((prev) => [...prev, emptyQuestion(type)]);
  };

  const handleSave = () => {
    if (!title.trim()) { toast.error("Judul paket wajib diisi."); return; }
    if (targetClasses.length === 0) { toast.error("Pilih minimal satu kelas target."); return; }
    if (questions.length === 0) { toast.error("Tambahkan minimal satu soal."); return; }

    const schedDisplay = scheduledDate
      ? `${new Date(scheduledDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}, ${scheduledTime}`
      : initial?.scheduledAt ?? "Belum dijadwalkan";

    onSave({
      id: initial?.id ?? `PKT-${makeId()}`,
      title,
      targetClasses,
      scheduledAt: schedDisplay,
      duration,
      questions,
    });
    toast.success(isEdit ? "Paket soal diperbarui!" : "Paket soal berhasil dibuat!");
  };

  const totalWeight = questions.reduce((s, q) => s + q.weight, 0);
  const pgCount = questions.filter((q) => q.type === "pg").length;
  const essayCount = questions.filter((q) => q.type === "essay").length;

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb */}
      <CustomBreadcrumb homePath="/guru" items={[
        { label: "CBT / Ujian", href: "/guru/bank-soal" },
        { label: "Bank Soal", href: "/guru/bank-soal" },
        { label: "Editor Paket" },
      ]} />

      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-1.5" onClick={onBack}>
            <ArrowLeft className="size-4" />Kembali
          </Button>
          <div>
            <h2 className="text-xl font-bold">{isEdit ? "Edit Paket Soal" : "Buat Paket Baru"}</h2>
            <p className="text-sm text-muted-foreground">Lengkapi metadata dan tambahkan soal.</p>
          </div>
        </div>
        <Button className="gap-2" onClick={handleSave}>
          <Save className="size-4" />{isEdit ? "Simpan Perubahan" : "Simpan Paket"}
        </Button>
      </div>

      {/* ─── Metadata Card ─── */}
      <Card>
        <CardContent className="p-5 space-y-4">
          <h3 className="font-semibold text-sm flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
            <ClipboardList className="size-4" />Informasi Paket
          </h3>

          <div className="space-y-2">
            <Label>Judul Paket *</Label>
            <Input placeholder="e.g. UH 1 — Aljabar Linear" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Tanggal Pelaksanaan</Label>
              <Input type="date" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Waktu</Label>
              <Input type="time" value={scheduledTime} onChange={(e) => setScheduledTime(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Durasi (menit)</Label>
              <Input type="number" min={1} value={duration} onChange={(e) => setDuration(Number(e.target.value) || 0)} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Target Kelas *</Label>
            <ClassMultiSelect value={targetClasses} onChange={setTargetClasses} />
          </div>
        </CardContent>
      </Card>

      {/* ─── Question Builder ─── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <FileQuestion className="size-4 text-primary" />
            Daftar Soal
            <Badge variant="secondary" className="text-[0.65rem] ml-1">{questions.length} soal</Badge>
            <span className="text-xs text-muted-foreground ml-2">{pgCount} PG, {essayCount} Essay • Total bobot: {totalWeight}</span>
          </h3>
        </div>

        {questions.map((q, i) => (
          <QuestionCard
            key={q.id}
            question={q}
            index={i}
            onChange={(updated) => updateQuestion(i, updated)}
            onDelete={() => deleteQuestion(i)}
          />
        ))}

        {questions.length === 0 && (
          <Card className="border-2 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-2">
              <FileQuestion className="size-10 opacity-40" />
              <p className="text-sm font-medium">Belum ada soal</p>
              <p className="text-xs">Gunakan tombol di bawah untuk menambahkan soal.</p>
            </CardContent>
          </Card>
        )}

        {/* Add question buttons */}
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 flex-1" onClick={() => addQuestion("pg")}>
            <PlusCircle className="size-4" />+ Tambah Pilihan Ganda
          </Button>
          <Button variant="outline" className="gap-2 flex-1" onClick={() => addQuestion("essay")}>
            <PlusCircle className="size-4" />+ Tambah Essay
          </Button>
        </div>
      </div>

      {/* Bottom save bar */}
      <div className="flex items-center justify-between pt-4 border-t">
        <p className="text-xs text-muted-foreground">
          {questions.length} soal ({pgCount} PG, {essayCount} Essay) • Total bobot: <strong>{totalWeight}</strong>
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onBack}>Batal</Button>
          <Button className="gap-2" onClick={handleSave}>
            <CheckCircle2 className="size-4" />{isEdit ? "Simpan Perubahan" : "Simpan & Publikasikan"}
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Page — Packet List
   ═══════════════════════════════════════════ */

export default function QuestionBankPage() {
  const [packets, setPackets] = useState<ExamPacket[]>(INIT_PACKETS);
  const [view, setView] = useState<"list" | "create" | "edit">("list");
  const [editingPacket, setEditingPacket] = useState<ExamPacket | null>(null);

  const handleCreate = (p: ExamPacket) => {
    setPackets((prev) => [p, ...prev]);
    setView("list");
  };

  const handleUpdate = (p: ExamPacket) => {
    setPackets((prev) => prev.map((old) => (old.id === p.id ? p : old)));
    setView("list");
    setEditingPacket(null);
  };

  const handleDelete = (id: string) => {
    setPackets((prev) => prev.filter((p) => p.id !== id));
    toast.success("Paket soal dihapus.");
  };

  const openEdit = (p: ExamPacket) => {
    setEditingPacket(p);
    setView("edit");
  };

  /* ─── Editor Views ─── */
  if (view === "create") {
    return <PacketEditor onSave={handleCreate} onBack={() => setView("list")} />;
  }
  if (view === "edit" && editingPacket) {
    return <PacketEditor initial={editingPacket} onSave={handleUpdate} onBack={() => { setView("list"); setEditingPacket(null); }} />;
  }

  /* ─── List View ─── */
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb homePath="/guru" items={[
        { label: "CBT / Ujian" },
        { label: "Bank Soal" },
      ]} />
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <FileQuestion className="size-6 text-primary" />Bank Soal — Paket Ujian
          </h1>
          <p className="text-sm text-muted-foreground">Kelola paket soal untuk ujian dan latihan.</p>
        </div>
        <Button className="gap-2" onClick={() => setView("create")}>
          <Plus className="size-4" />Buat Paket Baru
        </Button>
      </div>

      {/* Stats */}
      <div className="flex gap-4 text-xs text-muted-foreground">
        <span><strong className="text-foreground">{packets.length}</strong> paket</span>
        <span>•</span>
        <span>{packets.reduce((s, p) => s + p.questions.length, 0)} total soal</span>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="min-w-[250px]">Nama Paket</TableHead>
              <TableHead className="w-[200px]">Kelas Target</TableHead>
              <TableHead className="w-[180px]">Jadwal Ujian</TableHead>
              <TableHead className="w-[130px]">Jumlah Soal</TableHead>
              <TableHead className="w-[100px]">Durasi</TableHead>
              <TableHead className="w-[120px] text-center">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {packets.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-16 text-muted-foreground">
                  <FileQuestion className="size-10 mx-auto opacity-30 mb-2" />
                  <p className="text-sm">Belum ada paket soal.</p>
                </TableCell>
              </TableRow>
            )}
            {packets.map((p) => (
              <TableRow key={p.id} className="group">
                <TableCell className="py-3">
                  <p className="font-semibold text-sm">{p.title}</p>
                  <p className="text-[0.65rem] text-muted-foreground mt-0.5">{p.id}</p>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex flex-wrap gap-1">
                    {p.targetClasses.map((cls) => (
                      <Badge key={cls} variant="secondary" className="text-[0.6rem]">{cls}</Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex items-center gap-1.5 text-xs">
                    <CalendarDays className="size-3.5 text-muted-foreground" />
                    {p.scheduledAt}
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <span className="text-sm">{summariseQuestions(p.questions)}</span>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex items-center gap-1.5 text-xs">
                    <Clock className="size-3.5 text-muted-foreground" />{p.duration} menit
                  </div>
                </TableCell>
                <TableCell className="py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs" onClick={() => openEdit(p)}>
                      <Edit3 className="size-3.5" />Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs text-destructive hover:text-destructive" onClick={() => handleDelete(p.id)}>
                      <Trash2 className="size-3.5" />Hapus
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

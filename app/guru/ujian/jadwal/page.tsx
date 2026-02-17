"use client";
import { useState } from "react";
import {
  Plus, ArrowLeft, CalendarDays, Clock, Users, CheckCircle2,
  ClipboardCheck, Shuffle, Eye, EyeOff, Save, Trash2, Edit3,
  FileQuestion, ChevronRight, AlertCircle, Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

/* ═══════════════════════════════════════════
   Types
   ═══════════════════════════════════════════ */

type ExamSessionStatus = "terjadwal" | "berlangsung" | "selesai";

interface ExamSession {
  id: string;
  name: string;
  packetId: string;
  packetTitle: string;
  targetClasses: string[];
  date: string;
  timeStart: string;
  timeEnd: string;
  duration: number;
  lateAllowance: number;
  shuffleQuestions: boolean;
  showScoreImmediately: boolean;
  status: ExamSessionStatus;
  questionSummary: string;
}

interface MockPacket {
  id: string;
  title: string;
  pgCount: number;
  essayCount: number;
  totalQuestions: number;
}

/* ═══════════════════════════════════════════
   Mock Data
   ═══════════════════════════════════════════ */

const ALL_CLASSES = ["X-IPA-1", "X-IPA-2", "X-IPA-3", "XI-IPA-1", "XI-IPA-2", "XII-IPA-1"];

const MOCK_PACKETS: MockPacket[] = [
  { id: "PKT-001", title: "UH 1 — Aljabar Linear", pgCount: 10, essayCount: 5, totalQuestions: 15 },
  { id: "PKT-002", title: "UTS — Trigonometri & Limit", pgCount: 3, essayCount: 1, totalQuestions: 4 },
  { id: "PKT-003", title: "Remedial — Matriks & Determinan", pgCount: 1, essayCount: 1, totalQuestions: 2 },
  { id: "PKT-004", title: "UAS Matematika Wajib Sem 1", pgCount: 35, essayCount: 5, totalQuestions: 40 },
  { id: "PKT-005", title: "Quiz — Peluang & Statistika", pgCount: 15, essayCount: 0, totalQuestions: 15 },
];

function addMinutes(time: string, mins: number) {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + mins;
  const rh = Math.floor(total / 60) % 24;
  const rm = total % 60;
  return `${String(rh).padStart(2, "0")}:${String(rm).padStart(2, "0")}`;
}

function formatDateDisplay(dateStr: string) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

const INIT_SESSIONS: ExamSession[] = [
  {
    id: "SES-001",
    name: "UAS Matematika Wajib — Sem 1",
    packetId: "PKT-004",
    packetTitle: "UAS Matematika Wajib Sem 1",
    targetClasses: ["X-IPA-1", "X-IPA-2"],
    date: "14 Feb 2026",
    timeStart: "08:00",
    timeEnd: "10:00",
    duration: 120,
    lateAllowance: 15,
    shuffleQuestions: true,
    showScoreImmediately: false,
    status: "terjadwal",
    questionSummary: "35 PG, 5 Essay",
  },
  {
    id: "SES-002",
    name: "Ulangan Harian 1 — Aljabar (Kelas A & B)",
    packetId: "PKT-001",
    packetTitle: "UH 1 — Aljabar Linear",
    targetClasses: ["X-IPA-1", "X-IPA-2"],
    date: "10 Feb 2026",
    timeStart: "08:00",
    timeEnd: "09:30",
    duration: 90,
    lateAllowance: 10,
    shuffleQuestions: true,
    showScoreImmediately: true,
    status: "berlangsung",
    questionSummary: "10 PG, 5 Essay",
  },
  {
    id: "SES-003",
    name: "Quiz Peluang — Kelas XI",
    packetId: "PKT-005",
    packetTitle: "Quiz — Peluang & Statistika",
    targetClasses: ["XI-IPA-1", "XI-IPA-2"],
    date: "18 Feb 2026",
    timeStart: "10:00",
    timeEnd: "10:45",
    duration: 45,
    lateAllowance: 5,
    shuffleQuestions: false,
    showScoreImmediately: true,
    status: "terjadwal",
    questionSummary: "15 PG",
  },
  {
    id: "SES-004",
    name: "Remedial Matriks — X-IPA-3",
    packetId: "PKT-003",
    packetTitle: "Remedial — Matriks & Determinan",
    targetClasses: ["X-IPA-3"],
    date: "5 Feb 2026",
    timeStart: "13:00",
    timeEnd: "14:00",
    duration: 60,
    lateAllowance: 10,
    shuffleQuestions: false,
    showScoreImmediately: false,
    status: "selesai",
    questionSummary: "1 PG, 1 Essay",
  },
  {
    id: "SES-005",
    name: "UTS Trigonometri — XI-IPA-1",
    packetId: "PKT-002",
    packetTitle: "UTS — Trigonometri & Limit",
    targetClasses: ["XI-IPA-1"],
    date: "1 Feb 2026",
    timeStart: "08:00",
    timeEnd: "10:00",
    duration: 120,
    lateAllowance: 15,
    shuffleQuestions: true,
    showScoreImmediately: false,
    status: "selesai",
    questionSummary: "3 PG, 1 Essay",
  },
];

/* ═══════════════════════════════════════════
   Status config
   ═══════════════════════════════════════════ */

const STATUS_CFG: Record<ExamSessionStatus, { label: string; cls: string; dot: string }> = {
  terjadwal: { label: "Terjadwal", cls: "bg-sky-100 text-sky-700 border-sky-200", dot: "bg-sky-500" },
  berlangsung: { label: "Sedang Berlangsung", cls: "bg-emerald-100 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  selesai: { label: "Selesai", cls: "bg-gray-100 text-gray-600 border-gray-200", dot: "bg-gray-400" },
};

/* ═══════════════════════════════════════════
   Class Multi-Select chips
   ═══════════════════════════════════════════ */

function ClassChipSelect({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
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
   Create View — "Setup Ujian Baru"
   ═══════════════════════════════════════════ */

function CreateSessionView({ onSave, onBack }: { onSave: (s: ExamSession) => void; onBack: () => void }) {
  /* Step 1 — Packet */
  const [selectedPacketId, setSelectedPacketId] = useState("");
  const selectedPacket = MOCK_PACKETS.find((p) => p.id === selectedPacketId);

  /* Step 2 — Settings */
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("08:00");
  const [duration, setDuration] = useState(90);
  const [lateAllowance, setLateAllowance] = useState(15);

  /* Step 3 — Target */
  const [targetClasses, setTargetClasses] = useState<string[]>([]);
  const [shuffle, setShuffle] = useState(true);
  const [showScore, setShowScore] = useState(false);

  const handlePublish = () => {
    if (!selectedPacketId) { toast.error("Pilih paket soal terlebih dahulu."); return; }
    if (!name.trim()) { toast.error("Nama sesi ujian wajib diisi."); return; }
    if (targetClasses.length === 0) { toast.error("Pilih minimal satu kelas target."); return; }

    const pkt = MOCK_PACKETS.find((p) => p.id === selectedPacketId)!;
    const parts: string[] = [];
    if (pkt.pgCount) parts.push(`${pkt.pgCount} PG`);
    if (pkt.essayCount) parts.push(`${pkt.essayCount} Essay`);

    const session: ExamSession = {
      id: `SES-${Date.now()}`,
      name,
      packetId: selectedPacketId,
      packetTitle: pkt.title,
      targetClasses,
      date: date ? formatDateDisplay(date) : "Belum dijadwalkan",
      timeStart: time,
      timeEnd: addMinutes(time, duration),
      duration,
      lateAllowance,
      shuffleQuestions: shuffle,
      showScoreImmediately: showScore,
      status: "terjadwal",
      questionSummary: parts.join(", "),
    };
    onSave(session);
    toast.success("Ujian berhasil diterbitkan!");
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={onBack}>
          <ArrowLeft className="size-4" />Kembali
        </Button>
        <div>
          <h2 className="text-xl font-bold">Setup Ujian Baru</h2>
          <p className="text-sm text-muted-foreground">Pilih paket soal, atur jadwal, lalu terbitkan.</p>
        </div>
      </div>

      {/* ─── Step 1: Paket Soal ─── */}
      <Card>
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">1</div>
            <h3 className="font-semibold text-sm">Pilih Paket Soal</h3>
          </div>

          <div className="space-y-2">
            <Label>Paket dari Bank Soal</Label>
            <Select value={selectedPacketId} onValueChange={setSelectedPacketId}>
              <SelectTrigger>
                <SelectValue placeholder="— Pilih paket soal —" />
              </SelectTrigger>
              <SelectContent>
                {MOCK_PACKETS.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Preview after selection */}
          {selectedPacket && (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
              <FileQuestion className="size-5 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{selectedPacket.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Total Soal: <strong>{selectedPacket.totalQuestions}</strong>{" "}
                  ({selectedPacket.pgCount} PG, {selectedPacket.essayCount} Essay)
                </p>
              </div>
              <Badge variant="secondary" className="text-[0.6rem] shrink-0">{selectedPacket.id}</Badge>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ─── Step 2: Pengaturan Pelaksanaan ─── */}
      <Card>
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">2</div>
            <h3 className="font-semibold text-sm">Pengaturan Pelaksanaan</h3>
          </div>

          <div className="space-y-2">
            <Label>Nama Sesi Ujian *</Label>
            <Input placeholder="e.g. Ulangan Harian 1 — Kelas A" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5"><CalendarDays className="size-3.5" />Tanggal</Label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5"><Clock className="size-3.5" />Jam Mulai</Label>
              <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5"><Timer className="size-3.5" />Durasi (menit)</Label>
              <Input type="number" min={1} value={duration} onChange={(e) => setDuration(Number(e.target.value) || 0)} />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5"><AlertCircle className="size-3.5" />Toleransi Terlambat (menit)</Label>
              <Input type="number" min={0} value={lateAllowance} onChange={(e) => setLateAllowance(Number(e.target.value) || 0)} />
            </div>
          </div>

          {date && time && (
            <div className="text-xs text-muted-foreground bg-muted/50 rounded-md px-3 py-2">
              Waktu ujian: <strong>{formatDateDisplay(date)}</strong>, pukul <strong>{time}</strong> — <strong>{addMinutes(time, duration)}</strong>{" "}
              (toleransi masuk hingga <strong>{addMinutes(time, lateAllowance)}</strong>)
            </div>
          )}
        </CardContent>
      </Card>

      {/* ─── Step 3: Target Peserta ─── */}
      <Card>
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">3</div>
            <h3 className="font-semibold text-sm">Target Peserta</h3>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-1.5"><Users className="size-3.5" />Pilih Kelas *</Label>
            <ClassChipSelect value={targetClasses} onChange={setTargetClasses} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/40 border">
              <div className="flex items-center gap-2">
                <Shuffle className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Acak Soal</p>
                  <p className="text-[0.65rem] text-muted-foreground">Urutan soal berbeda per siswa</p>
                </div>
              </div>
              <Switch checked={shuffle} onCheckedChange={setShuffle} />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/40 border">
              <div className="flex items-center gap-2">
                {showScore ? <Eye className="size-4 text-muted-foreground" /> : <EyeOff className="size-4 text-muted-foreground" />}
                <div>
                  <p className="text-sm font-medium">Tampilkan Nilai</p>
                  <p className="text-[0.65rem] text-muted-foreground">{showScore ? "Langsung setelah selesai" : "Menunggu rilis dari guru"}</p>
                </div>
              </div>
              <Switch checked={showScore} onCheckedChange={setShowScore} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ─── Footer ─── */}
      <div className="flex items-center justify-between pt-2 border-t">
        <p className="text-xs text-muted-foreground">
          {selectedPacket ? (
            <>Paket: <strong>{selectedPacket.title}</strong> • {selectedPacket.totalQuestions} soal • {targetClasses.length} kelas</>
          ) : (
            "Belum ada paket soal dipilih"
          )}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onBack}>Batal</Button>
          <Button className="gap-2" onClick={handlePublish}>
            <Save className="size-4" />Terbitkan Ujian
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Grading Placeholder (Koreksi Nilai)
   ═══════════════════════════════════════════ */

function GradingView({ session, onBack }: { session: ExamSession; onBack: () => void }) {
  const mockResults = [
    { id: "R1", name: "Andi Prasetyo", score: 85, pgCorrect: 28, pgTotal: 35, essayScore: 17, essayTotal: 25, status: "Sudah Dikoreksi" },
    { id: "R2", name: "Bunga Citra", score: 72, pgCorrect: 24, pgTotal: 35, essayScore: 12, essayTotal: 25, status: "Sudah Dikoreksi" },
    { id: "R3", name: "Cahya Dewi", score: 0, pgCorrect: 30, pgTotal: 35, essayScore: 0, essayTotal: 25, status: "Perlu Koreksi Essay" },
    { id: "R4", name: "Dimas Arya", score: 90, pgCorrect: 32, pgTotal: 35, essayScore: 22, essayTotal: 25, status: "Sudah Dikoreksi" },
    { id: "R5", name: "Eka Putri", score: 0, pgCorrect: 26, pgTotal: 35, essayScore: 0, essayTotal: 25, status: "Perlu Koreksi Essay" },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={onBack}>
          <ArrowLeft className="size-4" />Kembali ke Jadwal
        </Button>
        <div>
          <h2 className="text-xl font-bold">Koreksi Nilai</h2>
          <p className="text-sm text-muted-foreground">{session.name}</p>
        </div>
      </div>

      <div className="flex gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><CalendarDays className="size-3" />{session.date}</span>
        <span>•</span>
        <span>{session.questionSummary}</span>
        <span>•</span>
        <span>{session.targetClasses.join(", ")}</span>
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead>Nama Siswa</TableHead>
              <TableHead className="w-[120px] text-center">PG (Auto)</TableHead>
              <TableHead className="w-[120px] text-center">Essay</TableHead>
              <TableHead className="w-[100px] text-center">Total</TableHead>
              <TableHead className="w-[180px]">Status</TableHead>
              <TableHead className="w-[100px] text-center">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockResults.map((r) => {
              const needsGrading = r.status.includes("Perlu");
              return (
                <TableRow key={r.id}>
                  <TableCell className="font-medium text-sm">{r.name}</TableCell>
                  <TableCell className="text-center text-sm">{r.pgCorrect}/{r.pgTotal}</TableCell>
                  <TableCell className="text-center text-sm">{needsGrading ? "—" : `${r.essayScore}/${r.essayTotal}`}</TableCell>
                  <TableCell className="text-center font-bold text-sm">{needsGrading ? "—" : r.score}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("text-[0.6rem]", needsGrading ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-emerald-50 text-emerald-700 border-emerald-200")}>
                      {r.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    {needsGrading && (
                      <Button size="sm" variant="default" className="h-7 text-xs gap-1" onClick={() => toast.info("Fitur koreksi detail akan datang.")}>
                        Koreksi
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Page — Jadwal Ujian
   ═══════════════════════════════════════════ */

export default function ExamSchedulePage() {
  const [sessions, setSessions] = useState<ExamSession[]>(INIT_SESSIONS);
  const [view, setView] = useState<"list" | "create" | "grading">("list");
  const [gradingSession, setGradingSession] = useState<ExamSession | null>(null);

  const upcoming = sessions.filter((s) => s.status !== "selesai");
  const completed = sessions.filter((s) => s.status === "selesai");

  const handleCreate = (s: ExamSession) => {
    setSessions((prev) => [s, ...prev]);
    setView("list");
  };

  const handleCancel = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    toast.success("Jadwal ujian dibatalkan.");
  };

  const openGrading = (s: ExamSession) => {
    setGradingSession(s);
    setView("grading");
  };

  /* ─── Sub-views ─── */
  if (view === "create") {
    return <CreateSessionView onSave={handleCreate} onBack={() => setView("list")} />;
  }
  if (view === "grading" && gradingSession) {
    return <GradingView session={gradingSession} onBack={() => { setView("list"); setGradingSession(null); }} />;
  }

  /* ─── Session table row renderer ─── */
  const renderRow = (s: ExamSession) => {
    const cfg = STATUS_CFG[s.status];
    return (
      <TableRow key={s.id} className="group">
        {/* Nama Ujian */}
        <TableCell className="py-3.5">
          <p className="font-semibold text-sm">{s.name}</p>
        </TableCell>

        {/* Paket Soal */}
        <TableCell className="py-3.5">
          <Badge variant="outline" className="text-[0.6rem] gap-1">
            <FileQuestion className="size-3" />{s.packetTitle}
          </Badge>
        </TableCell>

        {/* Kelas */}
        <TableCell className="py-3.5">
          <div className="flex flex-wrap gap-1">
            {s.targetClasses.map((cls) => (
              <Badge key={cls} variant="secondary" className="text-[0.6rem]">{cls}</Badge>
            ))}
          </div>
        </TableCell>

        {/* Waktu */}
        <TableCell className="py-3.5">
          <div className="text-xs space-y-0.5">
            <div className="flex items-center gap-1"><CalendarDays className="size-3 text-muted-foreground" />{s.date}</div>
            <div className="flex items-center gap-1 text-muted-foreground"><Clock className="size-3" />{s.timeStart} — {s.timeEnd}</div>
          </div>
        </TableCell>

        {/* Status */}
        <TableCell className="py-3.5">
          <Badge variant="outline" className={cn("text-[0.6rem] gap-1.5", cfg.cls)}>
            <span className={cn("size-1.5 rounded-full", cfg.dot)} />
            {cfg.label}
          </Badge>
        </TableCell>

        {/* Aksi */}
        <TableCell className="py-3.5 text-center">
          <div className="flex items-center justify-center gap-1">
            {s.status === "selesai" && (
              <Button size="sm" className="h-8 gap-1 text-xs" onClick={() => openGrading(s)}>
                Koreksi Nilai<ChevronRight className="size-3.5" />
              </Button>
            )}
            {s.status === "terjadwal" && (
              <>
                <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs" onClick={() => toast.info("Fitur edit akan datang.")}>
                  <Edit3 className="size-3.5" />Edit
                </Button>
                <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs text-destructive hover:text-destructive" onClick={() => handleCancel(s.id)}>
                  <Trash2 className="size-3.5" />Batalkan
                </Button>
              </>
            )}
            {s.status === "berlangsung" && (
              <Badge className="bg-emerald-600 text-[0.6rem] gap-1 animate-pulse">
                <span className="relative flex size-1.5"><span className="animate-ping absolute h-full w-full rounded-full bg-white opacity-75" /><span className="relative rounded-full size-1.5 bg-white" /></span>
                Live
              </Badge>
            )}
          </div>
        </TableCell>
      </TableRow>
    );
  };

  /* ─── List View ─── */
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <ClipboardCheck className="size-6 text-primary" />Jadwal Ujian
          </h1>
          <p className="text-sm text-muted-foreground">Kelola penjadwalan dan penerbitan ujian ke siswa.</p>
        </div>
        <Button className="gap-2" onClick={() => setView("create")}>
          <Plus className="size-4" />Jadwalkan Ujian Baru
        </Button>
      </div>

      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming" className="gap-1.5 px-4">
            <CalendarDays className="size-3.5" />Akan Datang
            <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-[0.6rem]">{upcoming.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="gap-1.5 px-4">
            <CheckCircle2 className="size-3.5" />Selesai / Riwayat
            <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-[0.6rem]">{completed.length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-5">
          <Card className="overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="min-w-[220px]">Nama Ujian</TableHead>
                  <TableHead className="w-[200px]">Paket Soal</TableHead>
                  <TableHead className="w-[180px]">Kelas Target</TableHead>
                  <TableHead className="w-[160px]">Waktu</TableHead>
                  <TableHead className="w-[140px]">Status</TableHead>
                  <TableHead className="w-[160px] text-center">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcoming.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-16 text-muted-foreground">
                      <CalendarDays className="size-10 mx-auto opacity-30 mb-2" />
                      <p className="text-sm">Belum ada ujian yang dijadwalkan.</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  upcoming.map(renderRow)
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="mt-5">
          <Card className="overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="min-w-[220px]">Nama Ujian</TableHead>
                  <TableHead className="w-[200px]">Paket Soal</TableHead>
                  <TableHead className="w-[180px]">Kelas Target</TableHead>
                  <TableHead className="w-[160px]">Waktu</TableHead>
                  <TableHead className="w-[140px]">Status</TableHead>
                  <TableHead className="w-[160px] text-center">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {completed.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-16 text-muted-foreground">
                      <CheckCircle2 className="size-10 mx-auto opacity-30 mb-2" />
                      <p className="text-sm">Belum ada riwayat ujian.</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  completed.map(renderRow)
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

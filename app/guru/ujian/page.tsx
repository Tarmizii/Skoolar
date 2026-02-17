"use client";
import { useState, useEffect } from "react";
import { ClipboardCheck, Plus, CalendarDays, Clock, Users, Settings, Shuffle, Eye, Play, Wifi, WifiOff, Smartphone, CheckCircle2, Timer, StopCircle, ChevronRight, BarChart3, Monitor, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// ── Types ──
type ExamStatus = "scheduled" | "active" | "completed";
type StudentStatus = "online" | "idle" | "offline" | "submitted";

interface Exam { id: string; name: string; type: string; date: string; time: string; duration: number; classes: string[]; status: ExamStatus; questionCount: number; shuffled: boolean; showScore: boolean; }
interface MonStudent { id: string; name: string; initials: string; answered: number; total: number; status: StudentStatus; lastActive: string; }

const STATUS_CFG: Record<StudentStatus, { dot: string; label: string; icon: React.ElementType; badge: string }> = {
  online: { dot: "bg-emerald-500", label: "Mengerjakan", icon: Wifi, badge: "bg-emerald-100 text-emerald-700" },
  idle: { dot: "bg-amber-500", label: "Idle / Background", icon: Smartphone, badge: "bg-amber-100 text-amber-700" },
  offline: { dot: "bg-red-500", label: "Offline", icon: WifiOff, badge: "bg-red-100 text-red-700" },
  submitted: { dot: "bg-blue-500", label: "Selesai", icon: CheckCircle2, badge: "bg-blue-100 text-blue-700" },
};

const INIT_EXAMS: Exam[] = [
  { id: "E001", name: "UH 1 — Fungsi Kuadrat", type: "pg", date: "2026-02-14", time: "08:00", duration: 90, classes: ["X-MIPA-1", "X-MIPA-2"], status: "active", questionCount: 30, shuffled: true, showScore: false },
  { id: "E002", name: "UTS Matematika Wajib", type: "pg", date: "2026-02-20", time: "08:00", duration: 120, classes: ["X-MIPA-1"], status: "scheduled", questionCount: 40, shuffled: true, showScore: true },
  { id: "E003", name: "UH 2 — Limit Fungsi", type: "essay", date: "2026-02-10", time: "10:00", duration: 60, classes: ["XI-MIPA-1"], status: "completed", questionCount: 10, shuffled: false, showScore: true },
  { id: "E004", name: "Quiz Matriks", type: "pg", date: "2026-02-25", time: "09:00", duration: 45, classes: ["XI-MIPA-2"], status: "scheduled", questionCount: 20, shuffled: true, showScore: false },
];

const MOCK_STUDENTS: MonStudent[] = [
  { id: "S01", name: "Andi Prasetyo", initials: "AP", answered: 30, total: 30, status: "submitted", lastActive: "08:52" },
  { id: "S02", name: "Bunga Citra", initials: "BC", answered: 22, total: 30, status: "online", lastActive: "Now" },
  { id: "S03", name: "Cahya Dewi", initials: "CD", answered: 18, total: 30, status: "online", lastActive: "Now" },
  { id: "S04", name: "Dimas Arya", initials: "DA", answered: 10, total: 30, status: "idle", lastActive: "08:45" },
  { id: "S05", name: "Eka Putri", initials: "EP", answered: 25, total: 30, status: "online", lastActive: "Now" },
  { id: "S06", name: "Farhan Rizky", initials: "FR", answered: 5, total: 30, status: "offline", lastActive: "08:30" },
  { id: "S07", name: "Gita Nirmala", initials: "GN", answered: 30, total: 30, status: "submitted", lastActive: "08:48" },
  { id: "S08", name: "Hadi Kusuma", initials: "HK", answered: 15, total: 30, status: "online", lastActive: "Now" },
  { id: "S09", name: "Indah Permata", initials: "IP", answered: 28, total: 30, status: "online", lastActive: "Now" },
  { id: "S10", name: "Joko Susilo", initials: "JS", answered: 12, total: 30, status: "idle", lastActive: "08:42" },
  { id: "S11", name: "Kartika Sari", initials: "KS", answered: 20, total: 30, status: "online", lastActive: "Now" },
  { id: "S12", name: "Lukman Hakim", initials: "LH", answered: 8, total: 30, status: "offline", lastActive: "08:35" },
];

function formatCountdown(sec: number) { const m = Math.floor(sec / 60); const s = sec % 60; return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`; }

// ═══ STUDENT MONITOR CARD ═══
function StudentMonCard({ s, onForce }: { s: MonStudent; onForce: () => void }) {
  const pct = Math.round((s.answered / s.total) * 100);
  const cfg = STATUS_CFG[s.status];
  const Icon = cfg.icon;
  return (
    <Card className={cn("transition-all overflow-hidden", s.status === "submitted" && "bg-blue-50/50 border-blue-200/50", s.status === "offline" && "opacity-60", s.status === "idle" && "border-amber-200/50")}>
      <CardContent className="p-3.5 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative shrink-0">
              <div className={cn("flex size-9 items-center justify-center rounded-full text-xs font-bold", s.status === "submitted" ? "bg-blue-100 text-blue-700" : s.status === "idle" ? "bg-amber-100 text-amber-700" : s.status === "offline" ? "bg-gray-100 text-gray-500" : "bg-primary/10 text-primary")}>
                {s.status === "submitted" ? <CheckCircle2 className="size-4" /> : s.initials}
              </div>
              <span className={cn("absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-background", cfg.dot)} />
            </div>
            <div className="min-w-0">
              <p className="font-medium text-sm truncate">{s.name}</p>
              <div className="flex items-center gap-1 mt-0.5"><Icon className="size-3 text-muted-foreground" /><span className="text-[0.6rem] text-muted-foreground">{cfg.label}</span></div>
            </div>
          </div>
          <span className={cn("text-base font-bold tabular-nums shrink-0", s.status === "submitted" ? "text-blue-600" : pct >= 75 ? "text-emerald-600" : pct >= 40 ? "text-amber-600" : "text-rose-600")}>{pct}%</span>
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
            <div className={cn("h-full rounded-full transition-all", s.status === "submitted" ? "bg-blue-500" : pct >= 75 ? "bg-emerald-500" : pct >= 40 ? "bg-amber-500" : "bg-rose-500")} style={{ width: `${pct}%` }} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[0.6rem] text-muted-foreground">{s.answered}/{s.total} soal</span>
            {s.status !== "submitted" && s.status !== "offline" && (
              <button onClick={onForce} className="text-[0.6rem] text-rose-600 hover:underline font-medium">Paksa Selesai</button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ═══ SCHEDULER DIALOG ═══
function ScheduleDialog({ open, onClose, onSave }: { open: boolean; onClose: (v: boolean) => void; onSave: (e: Exam) => void }) {
  const [name, setName] = useState(""); const [type, setType] = useState("pg"); const [date, setDate] = useState(""); const [time, setTime] = useState("08:00"); const [dur, setDur] = useState("90");
  const [cls, setCls] = useState<string[]>([]); const [shuffle, setShuffle] = useState(true); const [showScore, setShowScore] = useState(false); const [saving, setSaving] = useState(false);

  const toggleClass = (c: string) => setCls((p) => p.includes(c) ? p.filter((x) => x !== c) : [...p, c]);

  const save = async () => {
    if (!name.trim()) { toast.error("Nama ujian wajib diisi."); return; }
    setSaving(true); await new Promise((r) => setTimeout(r, 800));
    onSave({ id: `E${Date.now()}`, name, type, date: date || "2026-03-01", time, duration: Number(dur) || 90, classes: cls.length ? cls : ["X-MIPA-1"], status: "scheduled", questionCount: 0, shuffled: shuffle, showScore });
    setSaving(false); setName(""); setDate(""); setCls([]); onClose(false); toast.success("Ujian berhasil dijadwalkan!");
  };

  const allClasses = ["X-MIPA-1", "X-MIPA-2", "X-MIPA-3", "XI-MIPA-1", "XI-MIPA-2", "XII-MIPA-1"];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader><DialogTitle>Jadwalkan Ujian Baru</DialogTitle><DialogDescription>Atur detail ujian dan pilih kelas target.</DialogDescription></DialogHeader>
        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2 col-span-2"><Label>Nama Ujian *</Label><Input placeholder="e.g. UH 1 Matematika" value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div className="space-y-2"><Label>Tipe</Label><Select value={type} onValueChange={setType}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="pg">Pilihan Ganda</SelectItem><SelectItem value="essay">Essay</SelectItem><SelectItem value="campuran">Campuran</SelectItem></SelectContent></Select></div>
            <div className="space-y-2"><Label>Durasi (Menit)</Label><Input type="number" value={dur} onChange={(e) => setDur(e.target.value)} /></div>
            <div className="space-y-2"><Label>Tanggal</Label><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
            <div className="space-y-2"><Label>Jam Mulai</Label><Input type="time" value={time} onChange={(e) => setTime(e.target.value)} /></div>
          </div>

          <div className="space-y-2">
            <Label>Pilih Kelas</Label>
            <div className="flex flex-wrap gap-2">{allClasses.map((c) => (
              <button key={c} onClick={() => toggleClass(c)} className={cn("px-3 py-1.5 rounded-md text-xs font-medium border transition-all", cls.includes(c) ? "bg-primary text-primary-foreground border-primary" : "bg-background hover:bg-muted border-border")}>{c}</button>
            ))}</div>
          </div>

          <div className="space-y-2">
            <Label>Sumber Soal</Label>
            <Button variant="outline" className="w-full gap-2 h-10 justify-start"><ClipboardCheck className="size-4" />Ambil dari Bank Soal</Button>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <div className={cn("flex size-5 items-center justify-center rounded border-2 transition-all", shuffle ? "bg-primary border-primary" : "border-muted-foreground/30")}>{shuffle && <CheckCircle2 className="size-3.5 text-primary-foreground" />}</div>
              <button type="button" onClick={() => setShuffle(!shuffle)} className="text-sm">Acak Soal</button>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <div className={cn("flex size-5 items-center justify-center rounded border-2 transition-all", showScore ? "bg-primary border-primary" : "border-muted-foreground/30")}>{showScore && <CheckCircle2 className="size-3.5 text-primary-foreground" />}</div>
              <button type="button" onClick={() => setShowScore(!showScore)} className="text-sm">Tampilkan Nilai Segera</button>
            </label>
          </div>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => onClose(false)}>Batal</Button><Button onClick={save} disabled={saving} className="gap-1.5">{saving ? <><Loader2 className="size-4 animate-spin" />Menyimpan...</> : <><CheckCircle2 className="size-4" />Jadwalkan Ujian</>}</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ═══ MAIN PAGE ═══
export default function ExamManagementPage() {
  const [tab, setTab] = useState("schedule");
  const [exams, setExams] = useState<Exam[]>(INIT_EXAMS);
  const [students, setStudents] = useState<MonStudent[]>(MOCK_STUDENTS);
  const [dlgOpen, setDlgOpen] = useState(false);
  const [remaining, setRemaining] = useState(45 * 60); // 45 min

  useEffect(() => { const i = setInterval(() => setRemaining((p) => (p > 0 ? p - 1 : 0)), 1000); return () => clearInterval(i); }, []);

  const activeExam = exams.find((e) => e.status === "active");
  const onlineCount = students.filter((s) => s.status === "online").length;
  const idleCount = students.filter((s) => s.status === "idle").length;
  const offlineCount = students.filter((s) => s.status === "offline").length;
  const submittedCount = students.filter((s) => s.status === "submitted").length;
  const isLow = remaining < 10 * 60;

  const forceSubmit = (id: string) => { setStudents((p) => p.map((s) => s.id === id ? { ...s, status: "submitted" as StudentStatus, answered: s.total } : s)); toast.success("Jawaban siswa dikumpulkan paksa."); };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1"><h1 className="text-2xl font-bold tracking-tight flex items-center gap-2"><ClipboardCheck className="size-6 text-primary" />Manajemen Ujian</h1><p className="text-sm text-muted-foreground">Jadwalkan ujian dan pantau siswa secara real-time.</p></div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="schedule" className="gap-1.5 px-4"><CalendarDays className="size-3.5" />Jadwal Ujian<Badge variant="secondary" className="ml-1 h-5 px-1.5 text-[0.6rem]">{exams.length}</Badge></TabsTrigger>
          <TabsTrigger value="monitoring" className="gap-1.5 px-4"><Monitor className="size-3.5" />Monitoring{activeExam && <span className="relative ml-1 flex size-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full size-2 bg-emerald-500" /></span>}</TabsTrigger>
        </TabsList>

        {/* ── SCHEDULE TAB ── */}
        <TabsContent value="schedule" className="mt-5 space-y-3">
          <div className="flex justify-end"><Button className="gap-2" onClick={() => setDlgOpen(true)}><Plus className="size-4" />Jadwalkan Ujian</Button></div>
          <ScheduleDialog open={dlgOpen} onClose={setDlgOpen} onSave={(e) => setExams((p) => [e, ...p])} />

          {exams.map((exam) => {
            const isActive = exam.status === "active";
            const isDone = exam.status === "completed";
            return (
              <Card key={exam.id} className={cn("overflow-hidden transition-all", isActive && "border-emerald-300 bg-emerald-50/30")}>
                <CardContent className="p-4 md:p-5">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className={cn("flex size-10 items-center justify-center rounded-lg shrink-0", isActive ? "bg-emerald-100" : isDone ? "bg-muted" : "bg-primary/10")}>
                        {isActive ? <Play className="size-5 text-emerald-600" /> : isDone ? <CheckCircle2 className="size-5 text-muted-foreground" /> : <CalendarDays className="size-5 text-primary" />}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-sm">{exam.name}</h3>
                          <Badge variant={isActive ? "default" : "outline"} className={cn("text-[0.6rem]", isActive && "bg-emerald-600")}>{isActive ? "Berlangsung" : isDone ? "Selesai" : "Terjadwal"}</Badge>
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground flex-wrap">
                          <span className="flex items-center gap-1"><CalendarDays className="size-3" />{exam.date}</span>
                          <span className="flex items-center gap-1"><Clock className="size-3" />{exam.time} • {exam.duration} menit</span>
                          <span className="flex items-center gap-1"><Users className="size-3" />{exam.classes.join(", ")}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <Badge variant="secondary" className="text-[0.6rem]">{exam.type === "pg" ? "Pilihan Ganda" : exam.type === "essay" ? "Essay" : "Campuran"}</Badge>
                          <Badge variant="secondary" className="text-[0.6rem]">{exam.questionCount} Soal</Badge>
                          {exam.shuffled && <Badge variant="outline" className="text-[0.6rem] gap-1"><Shuffle className="size-2.5" />Acak</Badge>}
                          {exam.showScore && <Badge variant="outline" className="text-[0.6rem] gap-1"><Eye className="size-2.5" />Nilai Langsung</Badge>}
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0">
                      {isActive ? (
                        <Button size="sm" variant="outline" className="gap-1.5" onClick={() => setTab("monitoring")}><Monitor className="size-4" />Monitoring<ChevronRight className="size-4" /></Button>
                      ) : !isDone ? (
                        <Button size="sm" variant="outline" className="gap-1.5"><Settings className="size-4" />Edit</Button>
                      ) : (
                        <Button size="sm" variant="outline" className="gap-1.5"><BarChart3 className="size-4" />Hasil</Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        {/* ── MONITORING TAB ── */}
        <TabsContent value="monitoring" className="mt-5 space-y-4">
          {/* Active exam banner */}
          <Card className="border-primary/30 bg-gradient-to-r from-primary/5 via-background to-primary/5">
            <CardContent className="p-5">
              <div className="flex flex-col md:flex-row md:items-center gap-5">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-emerald-600 gap-1 animate-pulse"><span className="relative flex size-2"><span className="animate-ping absolute h-full w-full rounded-full bg-white opacity-75" /><span className="relative inline-flex rounded-full size-2 bg-white" /></span>Sedang Berlangsung</Badge>
                    <Badge variant="outline">X-MIPA-1</Badge>
                  </div>
                  <h2 className="text-lg font-bold">{activeExam?.name || "UH 1 — Fungsi Kuadrat"}</h2>
                  <div className="flex gap-4 text-sm text-muted-foreground"><span>{activeExam?.questionCount || 30} Soal</span><span>{students.length} Peserta</span></div>
                </div>
                <div className="text-center shrink-0">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Sisa Waktu</p>
                  <p className={cn("text-4xl font-bold font-mono tabular-nums", isLow ? "text-rose-600" : "")}>{formatCountdown(remaining)}</p>
                  {isLow && <p className="text-xs text-rose-500 mt-1">⚠ Hampir habis!</p>}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats + Actions */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 grid grid-cols-4 gap-2">
              {[{ n: onlineCount, l: "Online", c: "text-emerald-600", bg: "bg-emerald-500/10" }, { n: idleCount, l: "Idle", c: "text-amber-600", bg: "bg-amber-500/10" }, { n: offlineCount, l: "Offline", c: "text-red-600", bg: "bg-red-500/10" }, { n: submittedCount, l: "Selesai", c: "text-blue-600", bg: "bg-blue-500/10" }].map((s) => (
                <Card key={s.l}><CardContent className="p-3 text-center"><p className={cn("text-2xl font-bold tabular-nums", s.c)}>{s.n}</p><p className="text-[0.6rem] text-muted-foreground uppercase">{s.l}</p></CardContent></Card>
              ))}
            </div>
            <div className="flex gap-2 shrink-0 items-start">
              <Button variant="outline" size="sm" className="gap-1.5" onClick={() => { setRemaining((p) => p + 10 * 60); toast.success("+10 menit ditambahkan."); }}><Timer className="size-4" />+10 Menit</Button>
              <Button variant="destructive" size="sm" className="gap-1.5"><StopCircle className="size-4" />Akhiri Ujian</Button>
            </div>
          </div>

          {/* Student Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {students.map((s) => <StudentMonCard key={s.id} s={s} onForce={() => forceSubmit(s.id)} />)}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

"use client";
import { useState } from "react";
import {
  CheckCircle2, AlertCircle, ClipboardCheck, Users, BarChart3,
  ExternalLink, Save, Search, Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

/* ═══════════════════════════════════════════
   Types
   ═══════════════════════════════════════════ */

type SubmissionStatus = "tepat-waktu" | "terlambat" | "belum";

interface StudentGrade {
  id: string;
  name: string;
  nis: string;
  initials: string;
  avatarColor: string;
  submissionStatus: SubmissionStatus;
  fileName: string | null;
  score: number | null;
  feedback: string;
  isSaved: boolean;
}

/* ═══════════════════════════════════════════
   Mock Data
   ═══════════════════════════════════════════ */

const CLASSES = [
  { id: "x-ipa-1", label: "X-IPA-1" },
  { id: "x-ipa-2", label: "X-IPA-2" },
  { id: "xi-ipa-1", label: "XI-IPA-1" },
  { id: "xi-ipa-2", label: "XI-IPA-2" },
  { id: "xii-ipa-1", label: "XII-IPA-1" },
];

const SUBJECTS = [
  { id: "mat-wajib", label: "Matematika Wajib" },
  { id: "mat-peminatan", label: "Matematika Peminatan" },
  { id: "fisika", label: "Fisika" },
];

const ACTIVITIES = [
  { id: "tugas-1", label: "Tugas 1 — Aljabar Linear", type: "tugas" },
  { id: "uh-1", label: "Ulangan Harian 1 — Persamaan Kuadrat", type: "ujian" },
  { id: "tugas-2", label: "Tugas 2 — Matriks & Determinan", type: "tugas" },
  { id: "uts", label: "UTS — Trigonometri & Limit", type: "ujian" },
  { id: "tugas-3", label: "Tugas 3 — Integral Dasar", type: "tugas" },
];

const AVATAR_COLORS = [
  "bg-sky-600", "bg-violet-600", "bg-rose-600", "bg-emerald-600", "bg-amber-600",
];

function buildMockStudents(): StudentGrade[] {
  const data: { name: string; nis: string; initials: string; status: SubmissionStatus; file: string | null; score: number | null; feedback: string }[] = [
    { name: "Andi Prasetyo", nis: "10241001", initials: "AP", status: "tepat-waktu", file: "tugas_andi_prasetyo.pdf", score: 85, feedback: "Jawaban rapi, perhitungan tepat." },
    { name: "Bunga Citra Lestari", nis: "10241002", initials: "BC", status: "tepat-waktu", file: "tugas_bunga_citra.pdf", score: 72, feedback: "" },
    { name: "Cahya Dewi Anggraini", nis: "10241003", initials: "CD", status: "terlambat", file: "tugas_cahya_dewi.pdf", score: null, feedback: "" },
    { name: "Dimas Arya Pratama", nis: "10241004", initials: "DA", status: "belum", file: null, score: null, feedback: "" },
    { name: "Eka Putri Rahayu", nis: "10241005", initials: "EP", status: "terlambat", file: "tugas_eka_putri.docx", score: null, feedback: "" },
  ];

  return data.map((d, i) => ({
    id: `STD-${d.nis}`,
    name: d.name,
    nis: d.nis,
    initials: d.initials,
    avatarColor: AVATAR_COLORS[i % AVATAR_COLORS.length],
    submissionStatus: d.status,
    fileName: d.file,
    score: d.score,
    feedback: d.feedback,
    isSaved: d.score !== null,
  }));
}

const STATUS_CFG: Record<SubmissionStatus, { label: string; cls: string }> = {
  "tepat-waktu": { label: "Tepat Waktu", cls: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  terlambat: { label: "Terlambat", cls: "bg-amber-100 text-amber-700 border-amber-200" },
  belum: { label: "Belum Mengumpulkan", cls: "bg-rose-100 text-rose-600 border-rose-200" },
};

/* ═══════════════════════════════════════════
   Main Page
   ═══════════════════════════════════════════ */

export default function BatchGradingPage() {
  /* Filters */
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedActivity, setSelectedActivity] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  /* Grading data */
  const [students, setStudents] = useState<StudentGrade[]>([]);

  /* Filter search */
  const [searchQuery, setSearchQuery] = useState("");

  const handleStartGrading = () => {
    if (!selectedClass || !selectedSubject || !selectedActivity) {
      toast.error("Lengkapi semua filter terlebih dahulu.");
      return;
    }
    setStudents(buildMockStudents());
    setIsLoaded(true);
    toast.success("Data siswa berhasil dimuat.");
  };

  /* Update score */
  const updateScore = (id: string, value: number | null) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: value, isSaved: false } : s))
    );
  };

  /* Update feedback */
  const updateFeedback = (id: string, value: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, feedback: value, isSaved: false } : s))
    );
  };

  /* Save all */
  const handleSaveAll = () => {
    setStudents((prev) => prev.map((s) => ({ ...s, isSaved: s.score !== null ? true : s.isSaved })));
    toast.success("Semua perubahan berhasil disimpan!");
  };

  /* Computed stats */
  const scoredStudents = students.filter((s) => s.score !== null);
  const avgScore = scoredStudents.length > 0
    ? (scoredStudents.reduce<number>((acc, s) => acc + (s.score ?? 0), 0) / scoredStudents.length).toFixed(1)
    : "—";

  /* Filtered list */
  const filteredStudents = searchQuery
    ? students.filter((s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.nis.includes(searchQuery)
      )
    : students;

  return (
    <div className="flex flex-col gap-6">
      {/* ═══ HEADER ═══ */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <ClipboardCheck className="size-6 text-primary" />
          Koreksi & Input Nilai
        </h1>
        <p className="text-sm text-muted-foreground">
          Pilih kelas, mata pelajaran, dan aktivitas untuk memulai penilaian batch.
        </p>
      </div>

      {/* ═══ FILTERS ═══ */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="size-4 text-primary" />
            <h3 className="font-semibold text-sm">Filter Penilaian</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Pilih Kelas</Label>
              <Select value={selectedClass} onValueChange={(v) => { setSelectedClass(v); setIsLoaded(false); }}>
                <SelectTrigger>
                  <SelectValue placeholder="— Pilih kelas —" />
                </SelectTrigger>
                <SelectContent>
                  {CLASSES.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Pilih Mata Pelajaran</Label>
              <Select value={selectedSubject} onValueChange={(v) => { setSelectedSubject(v); setIsLoaded(false); }}>
                <SelectTrigger>
                  <SelectValue placeholder="— Mapel —" />
                </SelectTrigger>
                <SelectContent>
                  {SUBJECTS.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Pilih Aktivitas</Label>
              <Select value={selectedActivity} onValueChange={(v) => { setSelectedActivity(v); setIsLoaded(false); }}>
                <SelectTrigger>
                  <SelectValue placeholder="— Tugas / Ujian —" />
                </SelectTrigger>
                <SelectContent>
                  {ACTIVITIES.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={cn("text-[0.55rem]", a.type === "ujian" ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-violet-50 text-violet-700 border-violet-200")}>
                          {a.type === "ujian" ? "Ujian" : "Tugas"}
                        </Badge>
                        {a.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button className="w-full gap-2" onClick={handleStartGrading}>
                <Search className="size-4" />Mulai Koreksi
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ═══ GRADING TABLE ═══ */}
      {isLoaded && (
        <div className="space-y-4">
          {/* Stats bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Users className="size-4 text-muted-foreground" />
                <span className="text-muted-foreground">Total Siswa:</span>
                <strong>{students.length}</strong>
              </div>
              <div className="h-4 w-px bg-border hidden sm:block" />
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span className="text-muted-foreground">Sudah Dinilai:</span>
                <strong className="text-emerald-700">{scoredStudents.length}</strong>
              </div>
              <div className="h-4 w-px bg-border hidden sm:block" />
              <div className="flex items-center gap-2 text-sm">
                <BarChart3 className="size-4 text-primary" />
                <span className="text-muted-foreground">Rata-rata:</span>
                <strong className="text-primary">{avgScore}</strong>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Cari siswa..."
                  className="pl-8 h-9 w-[180px] text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button className="gap-2" onClick={handleSaveAll}>
                <Save className="size-4" />Simpan Semua Perubahan
              </Button>
            </div>
          </div>

          {/* Table */}
          <Card className="overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="min-w-[220px]">Siswa</TableHead>
                  <TableHead className="w-[180px]">Status Pengumpulan</TableHead>
                  <TableHead className="w-[120px] text-center">Nilai</TableHead>
                  <TableHead className="min-w-[220px]">Umpan Balik</TableHead>
                  <TableHead className="w-[80px] text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-16 text-muted-foreground">
                      <Users className="size-10 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">
                        {searchQuery ? "Tidak ditemukan siswa yang sesuai." : "Belum ada data siswa."}
                      </p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredStudents.map((student) => {
                    const statusCfg = STATUS_CFG[student.submissionStatus];
                    return (
                      <TableRow key={student.id} className="group">
                        {/* Siswa */}
                        <TableCell className="py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="size-9">
                              <AvatarFallback className={cn("text-white text-xs font-bold", student.avatarColor)}>
                                {student.initials}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-sm leading-tight">{student.name}</p>
                              <p className="text-xs text-muted-foreground">NIS: {student.nis}</p>
                            </div>
                          </div>
                        </TableCell>

                        {/* Status Pengumpulan */}
                        <TableCell className="py-3">
                          <div className="space-y-1.5">
                            <Badge variant="outline" className={cn("text-[0.6rem]", statusCfg.cls)}>
                              {statusCfg.label}
                            </Badge>
                            {student.fileName && (
                              <button
                                type="button"
                                className="flex items-center gap-1 text-xs text-primary hover:underline"
                                onClick={() => toast.info(`Membuka file: ${student.fileName}`)}
                              >
                                <ExternalLink className="size-3" />
                                {student.fileName}
                              </button>
                            )}
                          </div>
                        </TableCell>

                        {/* Nilai */}
                        <TableCell className="py-3 text-center">
                          <Input
                            type="number"
                            min={0}
                            max={100}
                            placeholder="0"
                            value={student.score !== null ? student.score : ""}
                            onChange={(e) => {
                              const val = e.target.value === ""
                                ? null
                                : Math.max(0, Math.min(100, Number(e.target.value)));
                              updateScore(student.id, val);
                            }}
                            className={cn(
                              "h-9 w-20 mx-auto text-center font-semibold tabular-nums",
                              student.score !== null && student.score >= 75 && "border-emerald-300 bg-emerald-50/50 text-emerald-700",
                              student.score !== null && student.score < 75 && student.score >= 50 && "border-amber-300 bg-amber-50/50 text-amber-700",
                              student.score !== null && student.score < 50 && "border-rose-300 bg-rose-50/50 text-rose-600",
                            )}
                            disabled={student.submissionStatus === "belum"}
                          />
                        </TableCell>

                        {/* Umpan Balik */}
                        <TableCell className="py-3">
                          <Input
                            type="text"
                            placeholder="Komentar singkat..."
                            value={student.feedback}
                            onChange={(e) => updateFeedback(student.id, e.target.value)}
                            className="h-9 text-sm"
                            disabled={student.submissionStatus === "belum"}
                          />
                        </TableCell>

                        {/* Status Nilai */}
                        <TableCell className="py-3 text-center">
                          {student.isSaved ? (
                            <div className="flex flex-col items-center gap-0.5">
                              <CheckCircle2 className="size-5 text-emerald-600" />
                              <span className="text-[0.55rem] text-emerald-700">Tersimpan</span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-0.5">
                              <AlertCircle className="size-5 text-muted-foreground/40" />
                              <span className="text-[0.55rem] text-muted-foreground">Belum</span>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </Card>

          {/* Bottom summary */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
            <p>
              Menampilkan <strong className="text-foreground">{filteredStudents.length}</strong> dari{" "}
              <strong className="text-foreground">{students.length}</strong> siswa
              {" — "}
              <span className="text-emerald-600 font-medium">{students.filter((s) => s.submissionStatus === "tepat-waktu").length} tepat waktu</span>
              {", "}
              <span className="text-amber-600 font-medium">{students.filter((s) => s.submissionStatus === "terlambat").length} terlambat</span>
              {", "}
              <span className="text-rose-500 font-medium">{students.filter((s) => s.submissionStatus === "belum").length} belum mengumpulkan</span>
            </p>
            <p>
              {students.filter((s) => !s.isSaved && s.score !== null).length > 0 && (
                <span className="text-amber-600 font-medium">
                  ⚠ {students.filter((s) => !s.isSaved && s.score !== null).length} perubahan belum disimpan
                </span>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Empty state before filters */}
      {!isLoaded && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <ClipboardCheck className="size-12 text-muted-foreground/30 mb-3" />
            <h3 className="font-semibold text-sm">Belum Ada Data</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
              Pilih kelas, mata pelajaran, dan aktivitas di atas, lalu klik <strong>"Mulai Koreksi"</strong> untuk memuat daftar siswa.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

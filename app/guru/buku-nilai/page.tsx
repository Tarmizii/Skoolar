"use client";

import { useState, useRef, useEffect } from "react";
import {
  BookOpen, Save, Loader2, AlertCircle,
  Calculator, Users, TrendingUp, Clock, Download, Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/* ═══════════════════════════════════════════
   Types
   ═══════════════════════════════════════════ */

interface Student {
  id: string;
  name: string;
  nis: string;
  scores: Record<string, { nilai: number | ""; catatan: string }>;
}

/* ═══════════════════════════════════════════
   Constants & Mock Data
   ═══════════════════════════════════════════ */

const ACADEMIC_YEARS = [
  { id: "genap-2526", label: "Genap 2025/2026" },
  { id: "ganjil-2526", label: "Ganjil 2025/2026" },
  { id: "genap-2425", label: "Genap 2024/2025" },
];

const CLASSES = [
  { id: "x-ipa-1", label: "X-IPA-1" },
  { id: "x-ipa-2", label: "X-IPA-2" },
  { id: "xi-ipa-1", label: "XI-IPA-1" },
  { id: "xi-ips-1", label: "XI-IPS-1" },
  { id: "xii-ipa-1", label: "XII-IPA-1" },
];

const SUBJECTS = [
  { id: "mat-wajib", label: "Matematika Wajib" },
  { id: "mat-peminatan", label: "Matematika Peminatan" },
  { id: "fisika", label: "Fisika" },
];

const ASSESSMENT_TABS = [
  { key: "tugas1", label: "Tugas 1" },
  { key: "tugas2", label: "Tugas 2" },
  { key: "uh1", label: "UH 1" },
  { key: "uts", label: "UTS" },
  { key: "uas", label: "UAS" },
];

/* Two distinct student datasets keyed by class id */

const STUDENT_SETS: Record<string, { name: string; nis: string }[]> = {
  "x-ipa-1": [
    { name: "Andi Prasetyo", nis: "10241001" },
    { name: "Bunga Citra Lestari", nis: "10241002" },
    { name: "Cahya Dewi Pertiwi", nis: "10241003" },
    { name: "Dimas Arya Nugraha", nis: "10241004" },
    { name: "Eka Putri Rahayu", nis: "10241005" },
    { name: "Farhan Rizky Maulana", nis: "10241006" },
    { name: "Gita Nirmala Sari", nis: "10241007" },
    { name: "Hadi Kusuma Wijaya", nis: "10241008" },
    { name: "Indah Permata Sari", nis: "10241009" },
    { name: "Joko Susilo Prabowo", nis: "10241010" },
  ],
  "x-ipa-2": [
    { name: "Kevin Aditya Putra", nis: "10242001" },
    { name: "Lina Marlina", nis: "10242002" },
    { name: "Muhammad Faisal", nis: "10242003" },
    { name: "Nadia Safitri", nis: "10242004" },
    { name: "Oscar Ramadhan", nis: "10242005" },
    { name: "Putri Anggraini", nis: "10242006" },
    { name: "Qori Amelia", nis: "10242007" },
    { name: "Rizal Firmansyah", nis: "10242008" },
  ],
};

const SCORE_PRESETS: Record<string, Record<string, number[]>> = {
  "x-ipa-1": {
    tugas1: [85, 70, 92, 60, 78, 55, 88, 74, 90, 68],
    tugas2: [80, 75, 88, 65, 82, 50, 90, 70, 85, 72],
    uh1:    [78, 68, 95, 58, 80, 48, 85, 76, 88, 65],
    uts:    [82, 72, 90, 62, 85, 52, 92, 78, 87, 70],
    uas:    [80, 74, 93, 64, 83, 54, 89, 75, 91, 69],
  },
  "x-ipa-2": {
    tugas1: [76, 82, 68, 90, 74, 88, 65, 80],
    tugas2: [78, 85, 72, 88, 70, 84, 60, 76],
    uh1:    [70, 80, 64, 92, 68, 86, 58, 74],
    uts:    [74, 84, 70, 90, 72, 88, 62, 78],
    uas:    [72, 82, 66, 91, 70, 87, 60, 76],
  },
};

function buildStudents(classId: string): Student[] {
  const names = STUDENT_SETS[classId] || STUDENT_SETS["x-ipa-1"];
  const presets = SCORE_PRESETS[classId] || SCORE_PRESETS["x-ipa-1"];

  return names.map((n, i) => {
    const scores: Student["scores"] = {};
    for (const tab of ASSESSMENT_TABS) {
      scores[tab.key] = {
        nilai: presets[tab.key]?.[i] ?? "",
        catatan: "",
      };
    }
    return { id: `S-${classId}-${String(i + 1).padStart(3, "0")}`, ...n, scores };
  });
}

/* ═══════════════════════════════════════════
   Grade helper
   ═══════════════════════════════════════════ */

function getLetterGrade(score: number): { letter: string; color: string } {
  if (score >= 90) return { letter: "A", color: "bg-emerald-100 text-emerald-700" };
  if (score >= 80) return { letter: "B", color: "bg-blue-100 text-blue-700" };
  if (score >= 70) return { letter: "C", color: "bg-amber-100 text-amber-700" };
  if (score >= 60) return { letter: "D", color: "bg-orange-100 text-orange-700" };
  return { letter: "E", color: "bg-rose-100 text-rose-700" };
}

/* ═══════════════════════════════════════════
   Main Page
   ═══════════════════════════════════════════ */

export default function GradebookPage() {
  /* Filters */
  const [selectedYear, setSelectedYear] = useState("genap-2526");
  const [selectedClass, setSelectedClass] = useState("x-ipa-1");
  const [selectedSubject, setSelectedSubject] = useState("mat-wajib");

  /* Students — rebuild when class changes */
  const [students, setStudents] = useState<Student[]>(() => buildStudents("x-ipa-1"));

  const handleClassChange = (classId: string) => {
    if (hasUnsaved) {
      const ok = confirm("Ada perubahan belum disimpan. Ganti kelas akan menghapus perubahan. Lanjutkan?");
      if (!ok) return;
    }
    setSelectedClass(classId);
    setStudents(buildStudents(classId));
    setHasUnsaved(false);
    setActiveTab("tugas1");
  };

  /* Table state */
  const [activeTab, setActiveTab] = useState("tugas1");
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsaved, setHasUnsaved] = useState(false);
  const [focusedCell, setFocusedCell] = useState<string | null>(null);
  const inputRefs = useRef<Map<string, HTMLInputElement>>(new Map());

  /* Derived stats */
  const activeScores = students
    .map((s) => s.scores[activeTab]?.nilai)
    .filter((v): v is number => typeof v === "number" && v > 0);

  const classAvg =
    activeScores.length > 0
      ? (activeScores.reduce((a, b) => a + b, 0) / activeScores.length).toFixed(1)
      : "—";

  const passCount = activeScores.filter((v) => v >= 75).length;
  const passRate =
    activeScores.length > 0
      ? Math.round((passCount / activeScores.length) * 100)
      : 0;

  const remedialCount = activeScores.filter((v) => v < 75).length;

  const selectedClassLabel = CLASSES.find((c) => c.id === selectedClass)?.label ?? selectedClass;

  /* Handlers */

  const updateScore = (studentId: string, field: "nilai" | "catatan", value: number | string) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          scores: {
            ...s.scores,
            [activeTab]: {
              ...s.scores[activeTab],
              [field]: value,
            },
          },
        };
      })
    );
    setHasUnsaved(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setHasUnsaved(false);
    toast.success("Nilai berhasil disimpan!", {
      description: `Data ${ASSESSMENT_TABS.find((t) => t.key === activeTab)?.label} (${selectedClassLabel}) telah tersimpan.`,
    });
  };

  /* Keyboard navigation */
  const navigateToNext = (currentStudentIdx: number, currentField: "nilai" | "catatan") => {
    let nextIdx = currentStudentIdx;
    let nextField: "nilai" | "catatan" = currentField;

    if (currentField === "nilai") {
      nextField = "catatan";
    } else {
      nextField = "nilai";
      nextIdx = currentStudentIdx + 1;
    }

    if (nextIdx >= students.length) return;

    const key = `${students[nextIdx].id}-${nextField}`;
    const el = inputRefs.current.get(key);
    if (el) {
      el.focus();
      el.select();
    }
  };

  const registerRef = (key: string, el: HTMLInputElement | null) => {
    if (el) inputRefs.current.set(key, el);
    else inputRefs.current.delete(key);
  };

  /* Warn on unsaved leave */
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (hasUnsaved) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [hasUnsaved]);

  return (
    <div className="flex flex-col gap-5">
      {/* ═══ PAGE HEADER ═══ */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <BookOpen className="size-6 text-primary" />
            Buku Nilai
          </h1>
          <p className="text-sm text-muted-foreground">
            Input dan kelola nilai siswa per kelas dan mata pelajaran.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {hasUnsaved && (
            <div className="flex items-center gap-1.5 text-amber-600 text-sm animate-in fade-in">
              <AlertCircle className="size-4" />
              <span className="font-medium">Perubahan belum disimpan</span>
            </div>
          )}
          <Button variant="outline" className="gap-2" onClick={() => toast.info("Fitur export akan datang.")}>
            <Download className="size-4" />Unduh Leger
          </Button>
          <Button onClick={handleSave} disabled={isSaving || !hasUnsaved} className="gap-2">
            {isSaving ? (
              <><Loader2 className="size-4 animate-spin" />Menyimpan...</>
            ) : (
              <><Save className="size-4" />Simpan Perubahan</>
            )}
          </Button>
        </div>
      </div>

      {/* ═══ FILTER SECTION ═══ */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="size-4 text-primary" />
            <h3 className="font-semibold text-sm">Menampilkan nilai untuk:</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Pilih Tahun Ajaran</Label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ACADEMIC_YEARS.map((y) => (
                    <SelectItem key={y.id} value={y.id}>{y.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Pilih Kelas</Label>
              <Select value={selectedClass} onValueChange={handleClassChange}>
                <SelectTrigger>
                  <SelectValue />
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
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SUBJECTS.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ═══ SUMMARY CARDS ═══ */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Calculator className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">{classAvg}</p>
              <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider">
                Rata-rata {selectedClassLabel}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10">
              <TrendingUp className="size-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">{passRate}%</p>
              <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider">
                Tingkat Kelulusan
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-rose-500/10">
              <Clock className="size-5 text-rose-600" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">{remedialCount}</p>
              <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider">
                Perlu Remedial
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-500/10">
              <Users className="size-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">{students.length}</p>
              <p className="text-[0.65rem] text-muted-foreground uppercase tracking-wider">
                Total Siswa {selectedClassLabel}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ═══ ASSESSMENT TABS + TABLE ═══ */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          {ASSESSMENT_TABS.map((tab) => (
            <TabsTrigger key={tab.key} value={tab.key} className="px-4">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {ASSESSMENT_TABS.map((tab) => (
          <TabsContent key={tab.key} value={tab.key} className="mt-4">
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/50 border-b">
                      <th className="sticky left-0 z-10 bg-muted/90 px-3 py-2.5 text-left font-medium text-xs w-[40px]">
                        No
                      </th>
                      <th className="sticky left-[40px] z-10 bg-muted/90 px-3 py-2.5 text-left font-medium text-xs min-w-[180px]">
                        Nama Siswa
                      </th>
                      <th className="px-3 py-2.5 text-left font-medium text-xs w-[80px]">
                        NIS
                      </th>
                      <th className="px-3 py-2.5 text-center font-medium text-xs w-[120px]">
                        Nilai
                      </th>
                      <th className="px-3 py-2.5 text-center font-medium text-xs w-[60px]">
                        Grade
                      </th>
                      <th className="px-3 py-2.5 text-left font-medium text-xs min-w-[200px]">
                        Catatan
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, idx) => {
                      const data = student.scores[tab.key];
                      const nilai = typeof data.nilai === "number" ? data.nilai : 0;
                      const grade = nilai > 0 ? getLetterGrade(nilai) : null;
                      const nilaiKey = `${student.id}-nilai`;
                      const catatanKey = `${student.id}-catatan`;
                      const isRowFocused = focusedCell === nilaiKey || focusedCell === catatanKey;

                      return (
                        <tr
                          key={student.id}
                          className={cn(
                            "border-b transition-colors",
                            idx % 2 === 1 && "bg-muted/30",
                            isRowFocused && "!bg-primary/5"
                          )}
                        >
                          {/* No */}
                          <td className="sticky left-0 z-10 bg-inherit px-3 py-2 text-xs text-muted-foreground font-mono">
                            {idx + 1}
                          </td>

                          {/* Name */}
                          <td className="sticky left-[40px] z-10 bg-inherit px-3 py-2 font-medium text-sm">
                            {student.name}
                          </td>

                          {/* NIS */}
                          <td className="px-3 py-2 text-xs text-muted-foreground font-mono">
                            {student.nis}
                          </td>

                          {/* Nilai Input */}
                          <td className="px-2 py-1.5">
                            <Input
                              ref={(el) => registerRef(nilaiKey, el)}
                              type="number"
                              min={0}
                              max={100}
                              value={data.nilai === "" ? "" : data.nilai}
                              onChange={(e) => {
                                const raw = e.target.value;
                                if (raw === "") {
                                  updateScore(student.id, "nilai", "");
                                } else {
                                  const v = Math.min(100, Math.max(0, Number(raw)));
                                  updateScore(student.id, "nilai", v);
                                }
                              }}
                              onFocus={() => setFocusedCell(nilaiKey)}
                              onBlur={() => setFocusedCell(null)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === "Tab") {
                                  e.preventDefault();
                                  navigateToNext(idx, "nilai");
                                }
                              }}
                              className={cn(
                                "h-8 w-[80px] mx-auto text-center tabular-nums font-medium border-transparent bg-transparent shadow-none focus:border-blue-500 focus:ring-blue-500/30 focus:bg-background transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                                typeof data.nilai === "number" && data.nilai > 0 && data.nilai >= 75
                                  ? "text-emerald-600"
                                  : typeof data.nilai === "number" && data.nilai > 0
                                    ? "text-rose-600"
                                    : ""
                              )}
                            />
                          </td>

                          {/* Grade Badge */}
                          <td className="px-3 py-2 text-center">
                            {grade && (
                              <Badge
                                variant="outline"
                                className={cn("text-[0.6rem] border-0 font-bold px-2", grade.color)}
                              >
                                {grade.letter}
                              </Badge>
                            )}
                          </td>

                          {/* Catatan Input */}
                          <td className="px-2 py-1.5">
                            <Input
                              ref={(el) => registerRef(catatanKey, el)}
                              type="text"
                              placeholder="Tambah catatan..."
                              value={data.catatan}
                              onChange={(e) => updateScore(student.id, "catatan", e.target.value)}
                              onFocus={() => setFocusedCell(catatanKey)}
                              onBlur={() => setFocusedCell(null)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  navigateToNext(idx, "catatan");
                                }
                              }}
                              className="h-8 text-xs border-transparent bg-transparent shadow-none focus:border-blue-500 focus:ring-blue-500/30 focus:bg-background transition-all placeholder:text-muted-foreground/40"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  Search, CheckCircle2, AlertCircle, FileSpreadsheet
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";

/* ═══════════════════════════════════════════
   Mock Data
   ═══════════════════════════════════════════ */

const SUBJECTS = [
  "PAI", "PPKN", "B.Indo", "Matematika", "Sejarah", "B.Inggris",
  "Seni Budaya", "PJOK", "Prakarya", "Mat.Minat", "Biologi", "Fisika", "Kimia"
];

// KKM Value
const KKM = 75;

const STUDENTS = Array.from({ length: 32 }).map((_, i) => {
  const scores: Record<string, number | null> = {};
  SUBJECTS.forEach((sub) => {
    // 5% chance of empty score (null)
    if (Math.random() < 0.05) {
      scores[sub] = null;
    } else {
      // Random score between 60 and 98
      scores[sub] = Math.floor(Math.random() * (99 - 60) + 60);
    }
  });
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
    scores,
  };
});

/* ═══════════════════════════════════════════
   Page Component
   ═══════════════════════════════════════════ */

export default function LegerNilaiPage() {
  const [search, setSearch] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const filtered = STUDENTS.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.nis.includes(search));

  const handleVerification = async () => {
    setIsVerifying(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    setIsVerified(true);
    setIsVerifying(false);
    toast.success("Nilai Berhasil Diverifikasi", {
      description: "Data nilai akhir telah dikunci dan siap untuk rapor.",
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* ═══ BREADCRUMB ═══ */}
      <CustomBreadcrumb homePath="/wali-kelas" items={[
        { label: "Akademik" },
        { label: "Leger Nilai" },
      ]} />

      {/* ═══ HEADER ═══ */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight">Leger Nilai Kelas X-IPA-1</h1>
            {isVerified && (
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 gap-1">
                    <CheckCircle2 className="size-3" /> Terverifikasi
                </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Rekapitulasi nilai akhir semua mata pelajaran semester ini.
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
             <Button variant="outline" className="gap-2">
                <FileSpreadsheet className="size-4" /> Download Excel
             </Button>
             <Button 
                variant={isVerified ? "secondary" : "default"} 
                className="gap-2"
                onClick={handleVerification}
                disabled={isVerified || isVerifying}
             >
                {isVerifying ? (
                    <>Verifikasi...</>
                ) : isVerified ? (
                    <><CheckCircle2 className="size-4" /> Nilai Terverifikasi</>
                ) : (
                    <><CheckCircle2 className="size-4" /> Verifikasi Nilai Akhir</>
                )}
             </Button>
        </div>
      </div>

      {/* ═══ CONTENT ═══ */}
      <Card>
        <CardHeader className="p-4 pb-2">
            <div className="flex items-center justify-between gap-4">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                    placeholder="Cari siswa..."
                    className="pl-9 h-9"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                {/* Legend */}
                <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-rose-50 border border-rose-100 rounded text-rose-700">
                        <span>Min. KKM ({KKM})</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-amber-50 border border-amber-100 rounded text-amber-700">
                        <AlertCircle className="size-3" />
                        <span>Nilai Kosong</span>
                    </div>
                </div>
            </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table className="whitespace-nowrap border-t">
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead className="w-[50px] text-center font-bold border-r">No</TableHead>
                <TableHead className="w-[250px] min-w-[250px] font-bold sticky left-0 bg-background z-20 shadow-[1px_0_0_0_#e2e8f0]">Nama Siswa</TableHead>
                {SUBJECTS.map((sub) => (
                  <TableHead key={sub} className="text-center font-semibold w-[100px] border-r last:border-r-0 min-w-[80px]">{sub}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s, idx) => (
                <TableRow key={s.id} className="hover:bg-muted/50">
                  <TableCell className="text-center font-medium border-r bg-muted/5">{idx + 1}</TableCell>
                  <TableCell className="sticky left-0 bg-background z-10 font-medium shadow-[1px_0_0_0_#e2e8f0]">
                    <div className="flex flex-col">
                        <span className="text-sm">{s.name}</span>
                        <span className="text-[10px] text-muted-foreground">{s.nis}</span>
                    </div>
                  </TableCell>
                  {SUBJECTS.map((sub) => {
                    const score = s.scores[sub];
                    const isEmpty = score === null;
                    const isLow = typeof score === 'number' && score < KKM;
                    
                    return (
                        <TableCell key={sub} className={`text-center p-0 border-r last:border-r-0 ${isEmpty ? 'bg-amber-50' : ''}`}>
                            <div className={`size-full py-3 px-2 flex items-center justify-center
                                ${isLow ? 'text-rose-600 font-bold' : ''}
                                ${isEmpty ? 'text-amber-600 italic' : ''}
                            `}>
                                {isEmpty ? (
                                    <span className="flex items-center gap-1 text-xs">
                                        <AlertCircle className="size-3" /> -
                                    </span>
                                ) : score}
                            </div>
                        </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

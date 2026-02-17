"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, FileText, CheckCircle2 } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";

// Mock Data
const STUDENT_CASES = [
  { id: 1, student: "Dedi Mahendra (X-B)", issue: "Merokok di lingkungan sekolah", date: "2024-02-10", status: "In Progress", action: "Pemanggilan Orang Tua" },
  { id: 2, student: "Sita Dewi (XI-IPA-1)", issue: "Bullying terhadap teman sekelas", date: "2024-02-15", status: "Open", action: "Konseling Khusus" },
  { id: 3, student: "Budi Santoso (XI-IPA-2)", issue: "Sering terlambat (>5x)", date: "2024-02-05", status: "Resolved", action: "Surat Peringatan 1" },
];

export default function KasusSiswaPage() {
  const [cases, setCases] = useState(STUDENT_CASES);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newCase, setNewCase] = useState({ student: "", issue: "", date: "", action: "" });

  const handleAddCase = () => {
    const id = cases.length + 1;
    const caseItem = { ...newCase, id, status: "Open" };
    setCases([caseItem, ...cases]);
    setIsDialogOpen(false);
    toast.error("Kasus baru dicatat");
    setNewCase({ student: "", issue: "", date: "", action: "" });
  };

  const resolveCase = (id: number) => {
    setCases(cases.map(c => c.id === id ? { ...c, status: "Resolved" } : c));
    toast.success("Kasus dinyatakan selesai");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/bk"
        items={[{ label: "Pencatatan Siswa Bermasalah" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Kasus & Pelanggaran</h1>
        <p className="text-muted-foreground">
          Rekam jejak masalah perilaku siswa dan tindak lanjut.
        </p>
      </div>

       <div className="flex justify-end">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button variant="destructive">
                        <AlertTriangle className="mr-2 h-4 w-4" />
                        Catat Kasus Baru
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Input Kasus Siswa</DialogTitle>
                        <DialogDescription>Catat detail permasalahan siswa.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>Nama Siswa</Label>
                            <Input 
                                value={newCase.student}
                                onChange={(e) => setNewCase({...newCase, student: e.target.value})}
                                placeholder="Nama siswa..."
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Tanggal Kejadian</Label>
                            <Input 
                                type="date"
                                value={newCase.date}
                                onChange={(e) => setNewCase({...newCase, date: e.target.value})}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Masalah / Pelanggaran</Label>
                            <Textarea 
                                value={newCase.issue}
                                onChange={(e) => setNewCase({...newCase, issue: e.target.value})}
                                placeholder="Deskripsi masalah..."
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Rencana Tindakan</Label>
                            <Input 
                                value={newCase.action}
                                onChange={(e) => setNewCase({...newCase, action: e.target.value})}
                                placeholder="Contoh: Konseling, SP, Panggilan Ortu"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                        <Button variant="destructive" onClick={handleAddCase}>Simpan</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>

      <div className="space-y-4">
        {cases.map((caseItem) => (
            <Card key={caseItem.id} className="border-l-4 border-l-rose-500">
                <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                        <div className="space-y-1">
                            <CardTitle className="text-lg">{caseItem.student}</CardTitle>
                            <CardDescription>{caseItem.date}</CardDescription>
                        </div>
                        <Badge variant={
                            caseItem.status === 'Resolved' ? 'outline' : 
                            caseItem.status === 'In Progress' ? 'secondary' : 'destructive'
                        }>
                            {caseItem.status}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <h4 className="text-sm font-semibold mb-1">Masalah:</h4>
                            <p className="text-sm text-muted-foreground">{caseItem.issue}</p>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold mb-1">Tindak Lanjut:</h4>
                            <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-blue-500" />
                                <span className="text-sm">{caseItem.action}</span>
                            </div>
                        </div>
                    </div>
                    
                    {caseItem.status !== 'Resolved' && (
                        <div className="mt-4 flex justify-end">
                            <Button size="sm" variant="outline" onClick={() => resolveCase(caseItem.id)}>
                                <CheckCircle2 className="w-4 h-4 mr-2" /> Tandai Selesai
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}

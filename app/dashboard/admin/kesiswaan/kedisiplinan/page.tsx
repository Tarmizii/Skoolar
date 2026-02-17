"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { Badge } from "@/components/ui/badge";
import { Search, Filter, ShieldAlert, FileWarning, Printer } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Mock Data
const INITIAL_CASES = [
  { id: 1, student: "Ahmad Rizki", class: "X-A", violation: "Terlambat > 15 Menit", points: 5, date: "2024-02-18", status: "Open" },
  { id: 2, student: "Budi Santoso", class: "XI-IPA-2", violation: "Tidak Membawa Topi Upacara", points: 2, date: "2024-02-17", status: "Resolved" },
  { id: 3, student: "Siti Aminah", class: "XII-IPS-1", violation: "Membolos Jam Pelajaran", points: 10, date: "2024-02-15", status: "Warning Letter Sent" },
  { id: 4, student: "Dedi Mahendra", class: "X-B", violation: "Merokok di Lingkungan Sekolah", points: 50, date: "2024-02-10", status: "Suspended" },
];

export default function KedisiplinanPage() {
  const [cases, setCases] = useState(INITIAL_CASES);
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newCase, setNewCase] = useState({ student: "", class: "X-A", violation: "", points: 5, description: "" });

  const filteredCases = cases.filter(c => 
    c.student.toLowerCase().includes(search.toLowerCase()) || 
    c.class.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddCase = () => {
    const id = cases.length + 1;
    const caseItem = { ...newCase, id, date: new Date().toISOString().split('T')[0], status: "Open" };
    setCases([caseItem, ...cases]);
    setIsDialogOpen(false);
    toast.error("Pelanggaran tercatat! Poin siswa bertambah.");
    setNewCase({ student: "", class: "X-A", violation: "", points: 5, description: "" });
  };

  const handleGenerateLetter = (studentName: string) => {
    toast.success(`Surat Peringatan untuk ${studentName} berhasil digenerate.`);
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kesiswaan"
        items={[{ label: "Monitoring Kedisiplinan" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Kedisiplinan Siswa</h1>
        <p className="text-muted-foreground">
          Pencatatan pelanggaran dan manajemen poin kedisiplinan.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full md:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari siswa atau kelas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button variant="destructive">
                    <ShieldAlert className="mr-2 h-4 w-4" />
                    Catat Pelanggaran
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Input Pelanggaran Siswa</DialogTitle>
                    <DialogDescription>Catat detail pelanggaran dan poin sanksi.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label>Nama Siswa</Label>
                        <Input 
                            value={newCase.student}
                            onChange={(e) => setNewCase({...newCase, student: e.target.value})}
                            placeholder="Cari nama siswa..."
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label>Kelas</Label>
                        <Select value={newCase.class} onValueChange={(val) => setNewCase({...newCase, class: val})}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="X-A">X-A</SelectItem>
                                <SelectItem value="X-B">X-B</SelectItem>
                                <SelectItem value="XI-IPA-1">XI-IPA-1</SelectItem>
                                <SelectItem value="XI-IPA-2">XI-IPA-2</SelectItem>
                                <SelectItem value="XII-IPS-1">XII-IPS-1</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label>Jenis Pelanggaran</Label>
                        <Input 
                            value={newCase.violation}
                            onChange={(e) => setNewCase({...newCase, violation: e.target.value})}
                            placeholder="Contoh: Terlambat"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label>Poin Sanksi</Label>
                        <Input 
                            type="number"
                            value={newCase.points}
                            onChange={(e) => setNewCase({...newCase, points: parseInt(e.target.value) || 0})}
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

      <div className="border rounded-lg bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Siswa</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead>Pelanggaran</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Poin</TableHead>
              <TableHead>Status Kasus</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCases.map((item) => (
                <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.student}</TableCell>
                    <TableCell><Badge variant="outline">{item.class}</Badge></TableCell>
                    <TableCell>{item.violation}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>
                        <Badge variant="destructive" className="font-bold">{item.points} Poin</Badge>
                    </TableCell>
                    <TableCell>
                        <Badge variant={
                            item.status === 'Resolved' ? 'outline' : 
                            item.status === 'Suspended' ? 'destructive' : 'secondary'
                        }>
                            {item.status}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        {item.points >= 10 && (
                            <Button size="sm" variant="outline" onClick={() => handleGenerateLetter(item.student)}>
                                <FileWarning className="w-4 h-4 mr-2" /> SP
                            </Button>
                        )}
                    </TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

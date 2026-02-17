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
import { Plus, Search, Pencil, Trash2, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";

// Mock Data
const INITIAL_SUBJECTS = [
  { id: 1, code: "MAT-X", name: "Matematika", category: "Umum", grade: "X", kkm: 75, teacher: "Budi Santoso" },
  { id: 2, code: "BIN-X", name: "Bahasa Indonesia", category: "Umum", grade: "X", kkm: 75, teacher: "Siti Aminah" },
  { id: 3, code: "FIS-XI", name: "Fisika", category: "Peminatan", grade: "XI", kkm: 78, teacher: "Eko Prasetyo" },
  { id: 4, code: "KIM-XI", name: "Kimia", category: "Peminatan", grade: "XI", kkm: 78, teacher: "Retno Wulandari" },
  { id: 5, code: "EKO-XII", name: "Ekonomi", category: "Peminatan", grade: "XII", kkm: 80, teacher: "Dewi Lestari" },
];

export default function MataPelajaranPage() {
  const [subjects, setSubjects] = useState(INITIAL_SUBJECTS);
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newSubject, setNewSubject] = useState({ code: "", name: "", category: "Umum", grade: "X", kkm: 75 });

  const filteredSubjects = subjects.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.code.toLowerCase().includes(search.toLowerCase()) ||
    s.teacher.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddSubject = () => {
    const id = subjects.length + 1;
    const subject = { ...newSubject, id, teacher: "Belum Ditentukan" };
    setSubjects([...subjects, subject]);
    setIsDialogOpen(false);
    toast.success("Mata Pelajaran berhasil ditambahkan");
    setNewSubject({ code: "", name: "", category: "Umum", grade: "X", kkm: 75 });
  };

  const handleDelete = (id: number) => {
    setSubjects(subjects.filter(s => s.id !== id));
    toast.success("Mata Pelajaran dihapus");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kurikulum"
        items={[{ label: "Mata Pelajaran" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Mata Pelajaran</h1>
        <p className="text-muted-foreground">
          Kelola daftar mata pelajaran, KKM, dan pengajar.
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari mapel, kode, atau guru..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Mapel
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tambah Mata Pelajaran</DialogTitle>
              <DialogDescription>
                Masukkan detail mata pelajaran baru.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Kode Mapel</Label>
                <Input
                  value={newSubject.code}
                  onChange={(e) => setNewSubject({ ...newSubject, code: e.target.value })}
                  placeholder="Contoh: MAT-X"
                />
              </div>
              <div className="grid gap-2">
                <Label>Nama Mapel</Label>
                <Input
                  value={newSubject.name}
                  onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                  placeholder="Contoh: Matematika"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="grid gap-2">
                    <Label>Kategori</Label>
                    <Input
                      value={newSubject.category}
                      onChange={(e) => setNewSubject({ ...newSubject, category: e.target.value })}
                    />
                 </div>
                 <div className="grid gap-2">
                    <Label>KKM</Label>
                    <Input
                      type="number"
                      value={newSubject.kkm}
                      onChange={(e) => setNewSubject({ ...newSubject, kkm: parseInt(e.target.value) })}
                    />
                 </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
              <Button onClick={handleAddSubject}>Simpan</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="border rounded-lg bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kode</TableHead>
              <TableHead>Mata Pelajaran</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Tingkat</TableHead>
              <TableHead>KKM</TableHead>
              <TableHead>Guru Pengampu</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSubjects.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={7} className="text-center h-24 text-muted-foreground">
                        Tidak ada data ditemukan.
                    </TableCell>
                </TableRow>
            ) : (
                filteredSubjects.map((subject) => (
                <TableRow key={subject.id}>
                    <TableCell className="font-medium">{subject.code}</TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4 text-primary" />
                            {subject.name}
                        </div>
                    </TableCell>
                    <TableCell><Badge variant="outline">{subject.category}</Badge></TableCell>
                    <TableCell>{subject.grade}</TableCell>
                    <TableCell className="font-semibold">{subject.kkm}</TableCell>
                    <TableCell>{subject.teacher}</TableCell>
                    <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-blue-500">
                        <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hover:text-destructive"
                            onClick={() => handleDelete(subject.id)}
                        >
                        <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                    </TableCell>
                </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

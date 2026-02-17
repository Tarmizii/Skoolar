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
import { Badge } from "@/components/ui/badge";
import { Search, Filter, CheckCircle2, AlertCircle } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

// Mock Data
const TEACHER_INPUTS = [
  { id: 1, teacher: "Budi Santoso", subject: "Matematika", class: "X-A", status: "submitted", date: "2024-02-14" },
  { id: 2, teacher: "Budi Santoso", subject: "Matematika", class: "X-B", status: "pending", date: "-" },
  { id: 3, teacher: "Siti Aminah", subject: "Bahasa Indonesia", class: "X-A", status: "submitted", date: "2024-02-15" },
  { id: 4, teacher: "Eko Prasetyo", subject: "Fisika", class: "XI-IPA-1", status: "submitted", date: "2024-02-13" },
  { id: 5, teacher: "Retno Wulandari", subject: "Kimia", class: "XI-IPA-1", status: "pending", date: "-" },
  { id: 6, teacher: "Dewi Lestari", subject: "Ekonomi", class: "XII-IPS-1", status: "submitted", date: "2024-02-12" },
];

export default function MonitoringNilaiPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredData = TEACHER_INPUTS.filter(item => {
    const matchesSearch = 
      item.teacher.toLowerCase().includes(search.toLowerCase()) || 
      item.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.class.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterStatus === "all" || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleRemind = (teacherName: string) => {
    toast.success(`Pengingat dikirim ke ${teacherName}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kurikulum"
        items={[{ label: "Monitoring Input Nilai" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Monitoring Nilai</h1>
        <p className="text-muted-foreground">
          Pantau progres input nilai oleh guru mata pelajaran.
        </p>
      </div>

      {/* ── Filters ───────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full md:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari guru, mapel, atau kelas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
             <Filter className="w-4 h-4 text-muted-foreground" />
             <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Status Input" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Semua Status</SelectItem>
                    <SelectItem value="submitted">Sudah Input</SelectItem>
                    <SelectItem value="pending">Belum Input</SelectItem>
                </SelectContent>
             </Select>
        </div>
      </div>

      {/* ── Table ─────────────────────────────────────────────────────── */}
      <div className="border rounded-lg bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Guru</TableHead>
              <TableHead>Mata Pelajaran</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead>Tanggal Input</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={6} className="text-center h-24 text-muted-foreground">
                        Tidak ada data ditemukan.
                    </TableCell>
                </TableRow>
            ) : (
                filteredData.map((item) => (
                <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.teacher}</TableCell>
                    <TableCell>{item.subject}</TableCell>
                    <TableCell><Badge variant="outline">{item.class}</Badge></TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>
                        {item.status === 'submitted' ? (
                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200">
                                <CheckCircle2 className="w-3 h-3 mr-1" /> Sukses
                            </Badge>
                        ) : (
                            <Badge variant="destructive" className="bg-rose-100 text-rose-700 hover:bg-rose-100 dark:bg-rose-900/30 dark:text-rose-400 border-rose-200">
                                <AlertCircle className="w-3 h-3 mr-1" /> Belum
                            </Badge>
                        )}
                    </TableCell>
                    <TableCell className="text-right">
                        {item.status === 'pending' && (
                            <Button size="sm" variant="outline" onClick={() => handleRemind(item.teacher)}>
                                Kirim Pengingat
                            </Button>
                        )}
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

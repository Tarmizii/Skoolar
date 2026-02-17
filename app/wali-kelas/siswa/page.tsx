"use client";

import { useState } from "react";
import {
  Search, Filter, MoreHorizontal, User,
  Phone, Mail, MapPin, Calendar,
  MoreVertical, FileText, CheckCircle2, XCircle
} from "lucide-react";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/* ═══════════════════════════════════════════
   Mock Data
   ═══════════════════════════════════════════ */

const STUDENTS = Array.from({ length: 32 }).map((_, i) => ({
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
  gender: i % 2 === 0 ? "L" : "P",
  status: i === 5 ? "Sakit" : i === 12 ? "Alpa" : "Hadir",
  attendance: { present: 90 + (i % 10), alpha: i % 3, sick: i % 2, permit: 0 },
  phone: "081234567890",
  parentPhone: "081987654321",
  address: "Jl. Merdeka No. " + (i + 1),
}));

/* ═══════════════════════════════════════════
   Page Component
   ═══════════════════════════════════════════ */

export default function DataSiswaPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredStudents = STUDENTS.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.nis.includes(search);
    const matchStatus = filterStatus === "all" ? true :
      filterStatus === "hadir" ? s.status === "Hadir" :
      filterStatus === "absen" ? s.status !== "Hadir" : true;
    return matchSearch && matchStatus;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* ═══ BREADCRUMB ═══ */}
      <CustomBreadcrumb homePath="/wali-kelas" items={[
        { label: "Data Siswa" },
      ]} />

      {/* ═══ HEADER ═══ */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Data Siswa X-IPA-1</h1>
          <p className="text-sm text-muted-foreground mr-12">
            Total {STUDENTS.length} siswa • Wali Kelas: Sri Handayani, S.Pd.
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
             <Button variant="outline" className="gap-2"><FileText className="size-4" />Export Excel</Button>
            <Button className="gap-2"><User className="size-4" />Edit Profil Kelas</Button>
        </div>
      </div>

      {/* ═══ SEARCH & FILTER ═══ */}
      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari nama atau NIS..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <div className="flex items-center gap-2">
                <Filter className="size-4 text-muted-foreground" />
                <SelectValue placeholder="Status Kehadiran" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Siswa</SelectItem>
              <SelectItem value="hadir">Hadir Hari Ini</SelectItem>
              <SelectItem value="absen">Tidak Hadir</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* ═══ STUDENT LIST ═══ */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="hover:shadow-md transition-all group">
            <CardHeader className="flex flex-row items-center gap-4 p-4 pb-2 space-y-0">
              <Avatar className="size-12 border-2 border-muted">
                <AvatarImage src={`https://api.dicebear.com/7.x/notionists/svg?seed=${student.name}`} />
                <AvatarFallback>{student.name.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold truncate">{student.name}</h3>
                   <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-muted-foreground">
                        <MoreVertical className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Lihat Profil Lengkap</DropdownMenuItem>
                      <DropdownMenuItem>Riwayat Kehadiran</DropdownMenuItem>
                      <DropdownMenuItem>Catatan Akademik</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-primary">Hubungi Orang Tua</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <p className="text-xs text-muted-foreground">{student.nis} • {student.gender === "L" ? "Laki-laki" : "Perempuan"}</p>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="size-3" /> {student.phone}
                </div>
                 <div className="flex items-center gap-2 text-muted-foreground truncate">
                  <MapPin className="size-3" /> {student.address}
                </div>
              </div>

              <div className="flex items-center gap-2 justify-between border-t pt-3">
                 <div className="flex flex-col">
                    <span className="text-[0.65rem] uppercase text-muted-foreground font-semibold">Kehadiran (Semester Ini)</span>
                    <div className="flex items-center gap-2 text-xs mt-1">
                        <span className="text-emerald-600 font-medium">{student.attendance.present}% Hadir</span>
                        <span className="text-muted-foreground">•</span>
                        <span className={student.attendance.alpha > 2 ? "text-rose-600 font-bold" : "text-muted-foreground"}>{student.attendance.alpha} Alpa</span>
                    </div>
                 </div>
                 <Badge variant={student.status === "Hadir" ? "outline" : "secondary"} className={
                    student.status === "Hadir" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                    student.status === "Sakit" ? "bg-amber-50 text-amber-700 border-amber-200" :
                    "bg-rose-50 text-rose-700 border-rose-200"
                 }>
                    {student.status}
                 </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

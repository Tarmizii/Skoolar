"use client";

import { useState } from "react";
import { StudentForm } from "@/components/dashboard/student-form";
import {
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Pencil,
  UserX,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// ── Types ──────────────────────────────────────────────────────────
type StudentStatus = "aktif" | "keluar" | "lulus";

interface Student {
  id: string;
  nisn: string;
  nama: string;
  kelas: string;
  waliMurid: string;
  noHpWali: string;
  status: StudentStatus;
  jenisKelamin: "L" | "P";
}

// ── Mock data ──────────────────────────────────────────────────────
const STUDENTS: Student[] = [
  {
    id: "STU-001",
    nisn: "0051234567",
    nama: "Budi Santoso",
    kelas: "X-IPA-1",
    waliMurid: "Hendra Santoso",
    noHpWali: "0812-3456-7890",
    status: "aktif",
    jenisKelamin: "L",
  },
  {
    id: "STU-002",
    nisn: "0051234568",
    nama: "Siti Aminah",
    kelas: "X-IPA-2",
    waliMurid: "Fatimah Zahra",
    noHpWali: "0813-9876-5432",
    status: "aktif",
    jenisKelamin: "P",
  },
  {
    id: "STU-003",
    nisn: "0051234569",
    nama: "Ahmad Rizki Pratama",
    kelas: "XI-IPS-1",
    waliMurid: "Ir. Bambang Pratama",
    noHpWali: "0821-5555-1234",
    status: "aktif",
    jenisKelamin: "L",
  },
  {
    id: "STU-004",
    nisn: "0051234570",
    nama: "Dewi Lestari",
    kelas: "XII-IPA-1",
    waliMurid: "Sri Wahyuni",
    noHpWali: "0856-7777-8888",
    status: "lulus",
    jenisKelamin: "P",
  },
  {
    id: "STU-005",
    nisn: "0051234571",
    nama: "Fajar Nugroho",
    kelas: "XI-IPA-3",
    waliMurid: "Drs. Agus Nugroho",
    noHpWali: "0878-1234-5678",
    status: "aktif",
    jenisKelamin: "L",
  },
  {
    id: "STU-006",
    nisn: "0051234572",
    nama: "Rina Putri Handayani",
    kelas: "X-IPS-1",
    waliMurid: "Yusuf Handayani",
    noHpWali: "0895-4321-8765",
    status: "keluar",
    jenisKelamin: "P",
  },
  {
    id: "STU-007",
    nisn: "0051234573",
    nama: "Muhammad Ilham",
    kelas: "XII-IPS-2",
    waliMurid: "Hj. Siti Khadijah",
    noHpWali: "0811-2222-3333",
    status: "aktif",
    jenisKelamin: "L",
  },
];

// ── Helpers ────────────────────────────────────────────────────────
function getStatusBadge(status: StudentStatus) {
  switch (status) {
    case "aktif":
      return (
        <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
          Aktif
        </Badge>
      );
    case "keluar":
      return (
        <Badge className="bg-red-500/10 text-red-600 dark:text-red-400 border-0">
          Keluar
        </Badge>
      );
    case "lulus":
      return (
        <Badge className="bg-gray-500/10 text-gray-600 dark:text-gray-400 border-0">
          Lulus
        </Badge>
      );
  }
}

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

// ── Unique class list for filter ───────────────────────────────────
const KELAS_OPTIONS = [
  "Semua Kelas",
  ...Array.from(new Set(STUDENTS.map((s) => s.kelas))).sort(),
];

// ── Page component ─────────────────────────────────────────────────
export default function StudentListPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKelas, setSelectedKelas] = useState("Semua Kelas");
  const [currentView, setCurrentView] = useState<"list" | "form">("list");

  // Filter logic
  const filteredStudents = STUDENTS.filter((s) => {
    const matchSearch =
      searchQuery === "" ||
      s.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nisn.includes(searchQuery);
    const matchKelas =
      selectedKelas === "Semua Kelas" || s.kelas === selectedKelas;
    return matchSearch && matchKelas;
  });

  // ── Show form view ─────────────────────────────────
  if (currentView === "form") {
    return (
      <StudentForm
        onCancel={() => setCurrentView("list")}
        onSave={() => setCurrentView("list")}
      />
    );
  }

  // ── Show list view ─────────────────────────────────
  return (
    <div className="grid gap-6">
      {/* ── Page header ───────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Data Peserta Didik
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Total <span className="font-semibold text-foreground">1.240</span>{" "}
            Siswa Aktif
          </p>
        </div>
        <Button
          size="lg"
          className="h-9 gap-1.5 font-semibold"
          onClick={() => setCurrentView("form")}
        >
          <Plus className="size-4" />
          Tambah Siswa Baru
        </Button>
      </div>

      {/* ── Filter bar ────────────────────────────────── */}
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center pt-0">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari Nama / NISN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 pl-8"
            />
          </div>

          {/* Class filter */}
          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
          >
            {KELAS_OPTIONS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {/* ── Data table ────────────────────────────────── */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Siswa</TableHead>
                <TableHead>Kelas / Rombel</TableHead>
                <TableHead>Wali Murid</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12 text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    Tidak ada data siswa ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    {/* Student info */}
                    <TableCell className="pl-4">
                      <div className="flex items-center gap-3">
                        <Avatar size="default">
                          <AvatarFallback className="text-xs">
                            {getInitials(student.nama)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium leading-tight">
                            {student.nama}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            NISN: {student.nisn}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Class */}
                    <TableCell>
                      <span className="text-sm">{student.kelas}</span>
                    </TableCell>

                    {/* Parent */}
                    <TableCell>
                      <div>
                        <p className="text-sm leading-tight">
                          {student.waliMurid}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {student.noHpWali}
                        </p>
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell>{getStatusBadge(student.status)}</TableCell>

                    {/* Actions */}
                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            className="text-muted-foreground"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              console.log("Lihat Detail:", student.id)
                            }
                          >
                            <Eye className="size-4" />
                            Lihat Detail
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              console.log("Edit Data:", student.id)
                            }
                          >
                            <Pencil className="size-4" />
                            Edit Data
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() =>
                              console.log("Non-aktifkan:", student.id)
                            }
                          >
                            <UserX className="size-4" />
                            Non-aktifkan
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* ── Table footer info ─────────────────────────── */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <p>
          Menampilkan {filteredStudents.length} dari {STUDENTS.length} siswa
        </p>
        <p>Halaman 1 dari 1</p>
      </div>
    </div>
  );
}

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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Filter, Eye, MoreHorizontal } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock Data
const STUDENTS = [
  { id: 1, name: "Ahmad Rizki", class: "X-A", nis: "23241001", status: "Active", risk: "Low" },
  { id: 2, name: "Budi Santoso", class: "XI-IPA-2", nis: "22231015", status: "Active", risk: "Medium" },
  { id: 3, name: "Siti Aminah", class: "XII-IPS-1", nis: "21221030", status: "Active", risk: "Low" },
  { id: 4, name: "Dedi Mahendra", class: "X-B", nis: "23241045", status: "Suspended", risk: "High" },
  { id: 5, name: "Eka Putri", class: "XI-IPA-1", nis: "22231060", status: "Active", risk: "Low" },
];

export default function MonitoringSiswaPage() {
  const [students, setStudents] = useState(STUDENTS);
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.class.toLowerCase().includes(search.toLowerCase()) ||
    s.nis.includes(search)
  );

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/bk"
        items={[{ label: "Monitoring Data Siswa" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Data Siswa</h1>
        <p className="text-muted-foreground">
          Direktori lengkap siswa dan status bimbingan.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full md:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari nama, kelas, atau NIS..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <div className="flex gap-2">
            <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" /> Filter
            </Button>
        </div>
      </div>

      <div className="border rounded-lg bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Avatar</TableHead>
              <TableHead>Nama Siswa</TableHead>
              <TableHead>NIS</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead>Status Akademik</TableHead>
              <TableHead>Tingkat Risiko</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                    <TableCell>
                        <Avatar>
                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} />
                            <AvatarFallback>{student.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                    </TableCell>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.nis}</TableCell>
                    <TableCell><Badge variant="outline">{student.class}</Badge></TableCell>
                    <TableCell>
                         <Badge variant={student.status === 'Active' ? 'default' : 'destructive'}>
                            {student.status}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        <Badge variant={
                            student.risk === 'High' ? 'destructive' : 
                            student.risk === 'Medium' ? 'secondary' : 
                            'outline'
                        } className={student.risk === 'Low' ? 'text-emerald-600 border-emerald-200' : ''}>
                            {student.risk} Risk
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                    <span className="sr-only">Open menu</span>
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                <DropdownMenuItem onClick={() => alert("Lihat profil lengkap")}>
                                     <Eye className="mr-2 h-4 w-4" /> Lihat Profil
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>Riwayat Konseling</DropdownMenuItem>
                                <DropdownMenuItem>Catatan Kedisiplinan</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

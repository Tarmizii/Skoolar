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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Building2, MapPin, Phone, Mail, Globe, Plus, Pencil, School } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";

// Mock Data
const FOUNDATION_INFO = {
  name: "Yayasan Pendidikan Skoolar Indonesia",
  address: "Jl. Pendidikan No. 123, Jakarta Selatan",
  phone: "(021) 555-0123",
  email: "info@yayasanskoolar.id",
  website: "www.yayasanskoolar.id",
  established: "1998",
  chairman: "H. Abdullah",
};

const SCHOOLS = [
  { id: 1, name: "SD Skoolar Unggul", type: "SD", principal: "Bpk. Ahmad Sujai", students: 450, teachers: 32, accreditation: "A", status: "Active" },
  { id: 2, name: "SMP Skoolar Cendekia", type: "SMP", principal: "Ibu Rina Wijaya", students: 380, teachers: 28, accreditation: "A", status: "Active" },
  { id: 3, name: "SMA Skoolar Future", type: "SMA", principal: "Dr. Budi Santoso", students: 420, teachers: 35, accreditation: "A", status: "Active" },
];

export default function YayasanPage() {
  const [schools, setSchools] = useState(SCHOOLS);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newSchool, setNewSchool] = useState({ name: "", type: "SD", principal: "" });

  const handleAddSchool = () => {
    const id = schools.length + 1;
    setSchools([...schools, { ...newSchool, id, students: 0, teachers: 0, accreditation: "Proses", status: "Active" }]);
    setIsDialogOpen(false);
    toast.success("Unit sekolah baru berhasil ditambahkan");
    setNewSchool({ name: "", type: "SD", principal: "" });
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/owner"
        items={[{ label: "Data Yayasan & Sekolah" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Profil Yayasan & Unit Sekolah</h1>
        <p className="text-muted-foreground">
          Informasi legalitas yayasan dan daftar unit pendidikan yang dikelola.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
            <CardHeader>
                <CardTitle>Profil Yayasan</CardTitle>
                <CardDescription>Informasi umum yayasan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                        <div className="font-semibold">{FOUNDATION_INFO.name}</div>
                        <div className="text-sm text-muted-foreground">Est. {FOUNDATION_INFO.established}</div>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div className="text-sm">{FOUNDATION_INFO.address}</div>
                </div>
                <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div className="text-sm">{FOUNDATION_INFO.phone}</div>
                </div>
                <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div className="text-sm">{FOUNDATION_INFO.email}</div>
                </div>
                <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div className="text-sm text-blue-600 hover:underline cursor-pointer">{FOUNDATION_INFO.website}</div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                    <Pencil className="w-4 h-4 mr-2" /> Edit Profil
                </Button>
            </CardContent>
        </Card>

        <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Daftar Unit Sekolah</CardTitle>
                    <CardDescription>Unit pendidikan di bawah naungan yayasan.</CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <Button onClick={() => setIsDialogOpen(true)}>
                        <Plus className="w-4 h-4 mr-2" /> Tambah Unit
                    </Button>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Unit Sekolah Baru</DialogTitle>
                            <DialogDescription>Masukkan detail unit sekolah baru.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label>Nama Sekolah</Label>
                                <Input 
                                    value={newSchool.name}
                                    onChange={(e) => setNewSchool({...newSchool, name: e.target.value})}
                                    placeholder="Contoh: TK Skoolar Ceria"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Jenjang</Label>
                                <Input 
                                    value={newSchool.type}
                                    onChange={(e) => setNewSchool({...newSchool, type: e.target.value})}
                                    placeholder="TK / SD / SMP / SMA / SMK"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Kepala Sekolah (Opsional)</Label>
                                <Input 
                                    value={newSchool.principal}
                                    onChange={(e) => setNewSchool({...newSchool, principal: e.target.value})}
                                    placeholder="Nama Kepala Sekolah"
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                            <Button onClick={handleAddSchool}>Simpan</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nama Unit</TableHead>
                            <TableHead>Jenjang</TableHead>
                            <TableHead>Akreditasi</TableHead>
                            <TableHead className="text-right">Total Siswa</TableHead>
                            <TableHead className="text-right">Guru</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {schools.map((school) => (
                            <TableRow key={school.id}>
                                <TableCell>
                                    <div className="font-medium flex items-center gap-2">
                                        <School className="w-4 h-4 text-muted-foreground" />
                                        {school.name}
                                    </div>
                                    <div className="text-xs text-muted-foreground ml-6">{school.principal}</div>
                                </TableCell>
                                <TableCell><Badge variant="outline">{school.type}</Badge></TableCell>
                                <TableCell>{school.accreditation}</TableCell>
                                <TableCell className="text-right">{school.students}</TableCell>
                                <TableCell className="text-right">{school.teachers}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

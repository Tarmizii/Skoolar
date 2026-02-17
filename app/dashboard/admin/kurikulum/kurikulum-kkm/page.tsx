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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { Pencil, Save, Plus } from "lucide-react";
import { Label } from "@/components/ui/label";

export default function KurikulumKKMPage() {
  const [activeTab, setActiveTab] = useState("kurikulum");

  // Mock Data
  const [curriculums] = useState([
    { id: 1, name: "Kurikulum Merdeka", grade: "X", status: "Aktif", year: "2024/2025" },
    { id: 2, name: "Kurikulum Merdeka", grade: "XI", status: "Aktif", year: "2024/2025" },
    { id: 3, name: "K-13 Revisi", grade: "XII", status: "Aktif", year: "2024/2025" },
  ]);

  const [kkms, setKkms] = useState([
    { id: 1, subject: "Matematika", grade: "X", kkm: 75 },
    { id: 2, subject: "Bahasa Indonesia", grade: "X", kkm: 75 },
    { id: 3, subject: "Fisika", grade: "XI", kkm: 78 },
    { id: 4, subject: "Biologi", grade: "XI", kkm: 78 },
  ]);

  const handleKkmChange = (id: number, val: string) => {
    const newKkms = kkms.map(k => k.id === id ? { ...k, kkm: parseInt(val) || 0 } : k);
    setKkms(newKkms);
  };

  const handleSaveKkm = () => {
    toast.success("Data KKM berhasil disimpan");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kurikulum"
        items={[{ label: "Kurikulum & KKM" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Kurikulum & KKM</h1>
        <p className="text-muted-foreground">
          Pengaturan kurikulum aktif dan standar penilaian (KKM).
        </p>
      </div>

      <Tabs defaultValue="kurikulum" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="kurikulum">Kurikulum Aktif</TabsTrigger>
          <TabsTrigger value="kkm">Pengaturan KKM</TabsTrigger>
        </TabsList>

        {/* ── Kurikulum Tab ───────────────────────────────────────────── */}
        <TabsContent value="kurikulum" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Daftar Kurikulum</CardTitle>
                        <CardDescription>Kurikulum yang digunakan per tingkat kelas.</CardDescription>
                    </div>
                    <Button size="sm"><Plus className="w-4 h-4 mr-2"/> Ubah Kurikulum</Button>
                </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tingkat Kelas</TableHead>
                    <TableHead>Nama Kurikulum</TableHead>
                    <TableHead>Tahun Ajaran</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {curriculums.map((curr) => (
                    <TableRow key={curr.id}>
                      <TableCell className="font-medium">Kelas {curr.grade}</TableCell>
                      <TableCell>{curr.name}</TableCell>
                      <TableCell>{curr.year}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                            {curr.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                            <Pencil className="w-4 h-4"/>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── KKM Tab ────────────────────────────────────────────────── */}
        <TabsContent value="kkm" className="space-y-4 mt-4">
           <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Kriteria Ketuntasan Minimal (KKM)</CardTitle>
                        <CardDescription>Atur nilai batas lulus untuk setiap mata pelajaran.</CardDescription>
                    </div>
                    <Button onClick={handleSaveKkm}>
                        <Save className="w-4 h-4 mr-2"/> Simpan Perubahan
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mata Pelajaran</TableHead>
                    <TableHead>Tingkat</TableHead>
                    <TableHead className="w-[150px]">Nilai KKM</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {kkms.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.subject}</TableCell>
                      <TableCell>Kelas {item.grade}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                             <Input 
                                type="number" 
                                value={item.kkm} 
                                onChange={(e) => handleKkmChange(item.id, e.target.value)}
                                className="w-20"
                             />
                             <span className="text-xs text-muted-foreground">/100</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

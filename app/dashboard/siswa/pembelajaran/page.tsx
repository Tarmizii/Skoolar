"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { BookOpen, FileText, Download, Upload, CheckCircle2, CloudUpload } from "lucide-react";
import { toast } from "sonner";

export default function PembelajaranPage() {
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/siswa"
        items={[{ label: "Materi & Tugas" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Pembelajaran</h1>
        <p className="text-sm text-muted-foreground">
          Akses materi pelajaran dan kumpulkan tugas sekolah.
        </p>
      </div>

      <Tabs defaultValue="materi" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="materi">Materi Pelajaran</TabsTrigger>
          <TabsTrigger value="tugas">Tugas Sekolah</TabsTrigger>
        </TabsList>
        
        <TabsContent value="materi" className="space-y-4">
            {['Matematika Wajib', 'Bahasa Indonesia', 'Fisika'].map((subject, index) => (
                <Card key={index}>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-blue-600" />
                            {subject}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <FileText className="w-8 h-8 text-rose-500 bg-rose-50 p-1.5 rounded" />
                                <div>
                                    <div className="text-sm font-medium">Modul Bab 1</div>
                                    <div className="text-xs text-muted-foreground">PDF • 2.4 MB</div>
                                </div>
                            </div>
                            <Button size="icon" variant="ghost">
                                <Download className="w-4 h-4" />
                            </Button>
                        </div>
                         <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <FileText className="w-8 h-8 text-blue-500 bg-blue-50 p-1.5 rounded" />
                                <div>
                                    <div className="text-sm font-medium">Latihan Soal</div>
                                    <div className="text-xs text-muted-foreground">DOCX • 1.1 MB</div>
                                </div>
                            </div>
                            <Button size="icon" variant="ghost">
                                <Download className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </TabsContent>
        
        <TabsContent value="tugas" className="space-y-4">
             <Card>
                <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-base">Laporan Praktikum Fisika</CardTitle>
                            <CardDescription className="text-xs">Tenggat: Hari ini, 23:59</CardDescription>
                        </div>
                        <Badge variant="destructive">Belum Dikumpul</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-gray-600 mb-4">
                        Buatlah laporan hasil praktikum gerak lurus berubah beraturan (GLBB) sesuai format yang telah diberikan.
                    </p>
                    <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center text-center gap-2 hover:bg-gray-50 cursor-pointer transition-colors" onClick={() => toast.info("Simulasi: File Chooser dibuka")}>
                        <CloudUpload className="w-8 h-8 text-gray-400" />
                        <span className="text-sm font-medium text-gray-600">Tap untuk upload file</span>
                        <span className="text-xs text-muted-foreground">(PDF, DOCX, JPG max 5MB)</span>
                    </div>
                    <Button className="w-full mt-4" onClick={() => toast.success("Tugas berhasil dikumpulkan!")}>
                        Kirim Tugas
                    </Button>
                </CardContent>
            </Card>

            <Card className="opacity-75">
                <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-base">Resensi Cerpen</CardTitle>
                            <CardDescription className="text-xs">Bahasa Indonesia</CardDescription>
                        </div>
                        <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">Sudah Dinilai</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 p-3 rounded-lg border border-emerald-100 mb-3">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Nilai: 85/100</span>
                    </div>
                    <Button variant="outline" className="w-full" disabled>
                        Tugas Selesai
                    </Button>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>

      <div className="h-10"></div>
    </div>
  );
}

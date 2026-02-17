"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { FileText, Download, Printer } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { toast } from "sonner";

export default function LaporanPerformaPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("Semester Ganjil 2023/2024");
  const [selectedUnit, setSelectedUnit] = useState("Semua Unit");

  const handleDownload = (format: string) => {
    toast.success(`Laporan ${selectedUnit} - ${selectedPeriod} berhasil diunduh dalam format ${format}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/owner"
        items={[{ label: "Laporan Performa Sekolah" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Laporan Performa</h1>
        <p className="text-muted-foreground">
          Unduh laporan eksekutif kinerja akademik dan operasional sekolah.
        </p>
      </div>

      <Card className="bg-muted/50 border-dashed">
        <CardContent className="flex flex-col md:flex-row items-center gap-4 p-6">
            <div className="flex-1 w-full md:w-auto grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Pilih Periode Laporan</label>
                    <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                        <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Pilih Periode" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Semester Ganjil 2023/2024">Semester Ganjil 2023/2024</SelectItem>
                            <SelectItem value="Semester Genap 2022/2023">Semester Genap 2022/2023</SelectItem>
                            <SelectItem value="Tahun Ajaran 2022/2023">Tahun Ajaran 2022/2023</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium">Pilih Unit Sekolah</label>
                    <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                        <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Pilih Unit" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Semua Unit">Semua Unit (Konsolidasi)</SelectItem>
                            <SelectItem value="SD Skoolar Unggul">SD Skoolar Unggul</SelectItem>
                            <SelectItem value="SMP Skoolar Cendekia">SMP Skoolar Cendekia</SelectItem>
                            <SelectItem value="SMA Skoolar Future">SMA Skoolar Future</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
                 <Button variant="outline" onClick={() => handleDownload("PDF")}>
                    <Download className="w-4 h-4 mr-2" /> PDF
                </Button>
                <Button variant="outline" onClick={() => handleDownload("Excel")}>
                    <FileText className="w-4 h-4 mr-2" /> Excel
                </Button>
            </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Ringkasan Eksekutif</CardTitle>
                <CardDescription>Highlight performa utama periode ini.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                    <li>Total penerimaan siswa baru meningkat <span className="text-emerald-600 font-bold">12%</span> dibanding tahun lalu.</li>
                    <li>Rata-rata nilai ujian nasional unit SMA mencapai target yayasan (85.0).</li>
                    <li>Efisiensi operasional meningkat, pengeluaran utilitas turun <span className="text-emerald-600 font-bold">5%</span>.</li>
                    <li>Satu guru unit SMP terpilih sebagai Guru Teladan Tingkat Provinsi.</li>
                </ul>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Rekomendasi Strategis</CardTitle>
                <CardDescription>Saran perbaikan untuk periode mendatang.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                    <li>Perlu penambahan fasilitas laboratorium komputer di unit SD.</li>
                    <li>Evaluasi kurikulum muatan lokal di unit SMP untuk meningkatkan relevansi.</li>
                    <li>Fokus pemasaran unit SMA ke sekolah-sekolah SMP swasta sekitar.</li>
                </ul>
            </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Pratinjau Laporan</CardTitle>
                    <CardDescription>Halaman 1 dari 12</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                    <Printer className="w-4 h-4 mr-2" /> Cetak
                </Button>
            </div>
        </CardHeader>
        <CardContent className="bg-white text-black p-8 min-h-[400px] border shadow-sm mx-6 mb-6 rounded-none">
            <div className="text-center mb-8 border-b pb-4">
                <h2 className="text-2xl font-bold uppercase tracking-wider mb-2">Laporan Kinerja Yayasan</h2>
                <p className="text-sm text-gray-500">Periode: {selectedPeriod}</p>
            </div>
            
            <div className="space-y-6">
                <div>
                     <h3 className="font-bold text-lg mb-2 border-b-2 border-black inline-block">1. Ikhtisar Akademik</h3>
                     <p className="text-justify text-sm leading-relaxed">
                        Secara keseluruhan, prestasi akademik seluruh unit sekolah menunjukkan tren positif. 
                        Rata-rata nilai rapor siswa meningkat 1.5 poin menjadi 84.2. Tingkat kelulusan mencapai 99.5%, 
                        dengan unit SD mencapai kelulusan sempurna 100%. Prestasi non-akademik juga membanggakan dengan 
                        diraihnya 128 penghargaan tingkat regional dan nasional.
                     </p>
                </div>

                 <div>
                     <h3 className="font-bold text-lg mb-2 border-b-2 border-black inline-block">2. Laporan Keuangan</h3>
                     <p className="text-justify text-sm leading-relaxed">
                        Kondisi keuangan yayasan berada dalam posisi sehat dengan surplus operasional sebesar Rp 400.000.000 bulan ini.
                        Total aset yayasan mengalami valuasi ulang dengan kenaikan sebesar 5% menjadi Rp 15.2 Miliar. 
                        Penerimaan dari SPP dan Dana BOS berjalan lancar sesuai target.
                     </p>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}

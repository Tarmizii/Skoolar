"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Printer, Filter } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function LaporanKeuanganPage() {
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/bendahara"
        items={[{ label: "Laporan Keuangan" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Pusat Laporan</h1>
        <p className="text-muted-foreground">
          Unduh dan cetak laporan keuangan bulanan dan tahunan.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Select defaultValue="2024">
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Pilih Tahun" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="2024">Tahun Ajaran 2023/2024</SelectItem>
                <SelectItem value="2023">Tahun Ajaran 2022/2023</SelectItem>
            </SelectContent>
        </Select>
        <Select defaultValue="Februari">
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Pilih Bulan" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="Januari">Januari</SelectItem>
                <SelectItem value="Februari">Februari</SelectItem>
                <SelectItem value="Maret">Maret</SelectItem>
            </SelectContent>
        </Select>
        <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Terapkan Filter
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Laporan Pemasukan SPP</CardTitle>
                <CardDescription>Rekapitulasi pembayaran SPP per kelas.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between p-4 border rounded-lg mb-4">
                    <div>
                        <div className="text-sm font-medium">Bulan Februari 2024</div>
                        <div className="text-2xl font-bold text-emerald-600">Rp 125.500.000</div>
                    </div>
                    <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" /> PDF
                    </Button>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Kelas</TableHead>
                            <TableHead className="text-right">Total Masuk</TableHead>
                            <TableHead className="text-right">Tunggakan</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell>Kelas X</TableCell>
                            <TableCell className="text-right">Rp 45.000.000</TableCell>
                            <TableCell className="text-right text-rose-500">Rp 5.000.000</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Kelas XI</TableCell>
                            <TableCell className="text-right">Rp 40.500.000</TableCell>
                            <TableCell className="text-right text-rose-500">Rp 9.500.000</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Kelas XII</TableCell>
                            <TableCell className="text-right">Rp 40.000.000</TableCell>
                            <TableCell className="text-right text-rose-500">Rp 10.000.000</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Laporan Tunggakan</CardTitle>
                <CardDescription>Daftar siswa dengan kewajiban tertunda.</CardDescription>
            </CardHeader>
             <CardContent>
                <div className="flex items-center justify-between p-4 border rounded-lg mb-4 bg-rose-50">
                    <div>
                        <div className="text-sm font-medium text-rose-700">Total Tunggakan Aktif</div>
                        <div className="text-2xl font-bold text-rose-700">Rp 24.500.000</div>
                    </div>
                    <Button variant="outline" size="sm" className="border-rose-200 text-rose-700 hover:bg-rose-100">
                        <Download className="mr-2 h-4 w-4" /> Excel
                    </Button>
                </div>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                        <span>SPP (Bulanan)</span>
                        <span className="font-semibold">Rp 15.000.000</span>
                    </div>
                     <div className="flex items-center justify-between text-sm">
                        <span>Uang Gedung</span>
                        <span className="font-semibold">Rp 7.500.000</span>
                    </div>
                     <div className="flex items-center justify-between text-sm">
                        <span>Lain-lain</span>
                        <span className="font-semibold">Rp 2.000.000</span>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

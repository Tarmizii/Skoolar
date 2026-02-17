"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function MonitoringKeuanganPage() {
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/owner"
        items={[{ label: "Monitoring Keuangan Lintas Sekolah" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Monitoring Keuangan</h1>
        <p className="text-muted-foreground">
          Rekapitulasi kondisi finansial seluruh unit sekolah.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-3">
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Aset</CardTitle>
                <DollarSign className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Rp 15.2M</div>
                <p className="text-xs text-muted-foreground">+5% Valuasi Aset</p>
            </CardContent>
         </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Pemasukan (Bulan Ini)</CardTitle>
                <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Rp 1.25M</div>
                <p className="text-xs text-muted-foreground">Dari SPP & Dana BOS</p>
            </CardContent>
         </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Pengeluaran (Bulan Ini)</CardTitle>
                <TrendingDown className="h-4 w-4 text-rose-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Rp 850jt</div>
                <p className="text-xs text-muted-foreground">Gaji & Operasional</p>
            </CardContent>
         </Card>
      </div>

      <Card>
          <CardHeader>
            <CardTitle>Ringkasan Laba Rugi per Unit</CardTitle>
            <CardDescription>
              Periode: Februari 2024
            </CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Unit Sekolah</TableHead>
                        <TableHead className="text-right">Pemasukan</TableHead>
                        <TableHead className="text-right">Pengeluaran</TableHead>
                        <TableHead className="text-right">Surplus/Defisit</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell className="font-medium">SD Skoolar Unggul</TableCell>
                        <TableCell className="text-right">Rp 450.000.000</TableCell>
                        <TableCell className="text-right text-rose-600">Rp 300.000.000</TableCell>
                        <TableCell className="text-right font-bold text-emerald-600">+ Rp 150.000.000</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="font-medium">SMP Skoolar Cendekia</TableCell>
                        <TableCell className="text-right">Rp 380.000.000</TableCell>
                        <TableCell className="text-right text-rose-600">Rp 280.000.000</TableCell>
                        <TableCell className="text-right font-bold text-emerald-600">+ Rp 100.000.000</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="font-medium">SMA Skoolar Future</TableCell>
                        <TableCell className="text-right">Rp 420.000.000</TableCell>
                        <TableCell className="text-right text-rose-600">Rp 270.000.000</TableCell>
                        <TableCell className="text-right font-bold text-emerald-600">+ Rp 150.000.000</TableCell>
                    </TableRow>
                    <TableRow className="bg-muted/50 font-bold">
                        <TableCell>TOTAL</TableCell>
                        <TableCell className="text-right">Rp 1.250.000.000</TableCell>
                        <TableCell className="text-right text-rose-600">Rp 850.000.000</TableCell>
                        <TableCell className="text-right text-emerald-600">+ Rp 400.000.000</TableCell>
                    </TableRow>
                </TableBody>
             </Table>
          </CardContent>
        </Card>
    </div>
  );
}

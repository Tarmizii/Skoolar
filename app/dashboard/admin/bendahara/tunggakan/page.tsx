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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Bell, Mail } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";

// Mock Data
const ARREARS = [
  { id: 1, student: "Dedi Mahendra", class: "X-B", amount: 1500000, months: 3, lastPayment: "2023-11-15", status: "Critical" },
  { id: 2, student: "Sita Dewi", class: "XI-IPA-1", amount: 500000, months: 1, lastPayment: "2024-01-10", status: "Warning" },
  { id: 3, student: "Budi Santoso", class: "XI-IPA-2", amount: 100000, months: 0, lastPayment: "2024-02-01", status: "Safe" }, // Small remaining fee
  { id: 4, student: "Gilang Ramadhan", class: "XII-IPS-2", amount: 1000000, months: 2, lastPayment: "2023-12-20", status: "Warning" },
];

export default function TunggakanPage() {
  const [arrears, setArrears] = useState(ARREARS);
  const [filter, setFilter] = useState("all");

  const handleRemind = (student: string) => {
    toast.success(`Pengingat pembayaran dikirim ke ${student}`);
  };

  const filteredArrears = arrears.filter(a => {
      if (filter === 'all') return true;
      if (filter === 'critical') return a.status === 'Critical';
      if (filter === 'warning') return a.status === 'Warning';
      return true;
  });

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/bendahara"
        items={[{ label: "Monitoring Tunggakan" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Data Tunggakan</h1>
        <p className="text-muted-foreground">
          Pantau siswa yang memiliki kewajiban pembayaran tertunda.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                placeholder="Cari siswa..."
                className="pl-8"
            />
        </div>
        <Select value={filter} onValueChange={setFilter}>
             <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter Status" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="critical">Critical ({'>'} 3 Bulan)</SelectItem>
                <SelectItem value="warning">Warning (1-2 Bulan)</SelectItem>
            </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nama Siswa</TableHead>
                        <TableHead>Kelas</TableHead>
                        <TableHead>Total Tunggakan</TableHead>
                        <TableHead>Durasi (Bln)</TableHead>
                        <TableHead>Pembayaran Terakhir</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredArrears.map((item) => (
                        <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.student}</TableCell>
                            <TableCell><Badge variant="outline">{item.class}</Badge></TableCell>
                            <TableCell className="font-bold text-rose-600">Rp {item.amount.toLocaleString('id-ID')}</TableCell>
                            <TableCell className="text-center">{item.months}</TableCell>
                            <TableCell className="text-muted-foreground text-sm">{item.lastPayment}</TableCell>
                            <TableCell>
                                <Badge variant={item.status === 'Critical' ? 'destructive' : 'secondary'} className={item.status === 'Warning' ? 'bg-amber-100 text-amber-700 hover:bg-amber-100' : ''}>
                                    {item.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button size="sm" variant="outline" onClick={() => handleRemind(item.student)}>
                                    <Bell className="w-4 h-4 mr-2" /> Ingatkan
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}

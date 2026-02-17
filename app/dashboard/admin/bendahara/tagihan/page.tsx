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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Receipt, Search, Filter, Trash2 } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";
import { format } from "date-fns";

// Mock Data
const BILLS = [
  { id: 1, title: "SPP Februari 2024", type: "SPP", amount: 500000, student: "Budi Santoso (X-A)", status: "Unpaid", date: "2024-02-01" },
  { id: 2, title: "Uang Gedung", type: "Non-SPP", amount: 2500000, student: "Rina Wati (X-B)", status: "Paid", date: "2024-01-15" },
  { id: 3, title: "SPP Februari 2024", type: "SPP", amount: 500000, student: "Siti Aminah (XI-IPA-1)", status: "Unpaid", date: "2024-02-01" },
  { id: 4, title: "Seragam Olahraga", type: "Non-SPP", amount: 350000, student: "Doni Pratama (X-A)", status: "Unpaid", date: "2024-01-20" },
];

export default function TagihanPage() {
  const [bills, setBills] = useState(BILLS);
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newBill, setNewBill] = useState({ title: "", type: "SPP", amount: 0, student: "" });

  const filteredBills = bills.filter(b => 
    b.student.toLowerCase().includes(search.toLowerCase()) || 
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateBill = () => {
    const id = bills.length + 1;
    const bill = { ...newBill, id, status: "Unpaid", date: new Date().toISOString().split('T')[0] };
    setBills([bill, ...bills]);
    setIsDialogOpen(false);
    toast.success("Tagihan berhasil dibuat");
    setNewBill({ title: "", type: "SPP", amount: 0, student: "" });
  };

  const handleDeleteBill = (id: number) => {
      setBills(bills.filter(b => b.id !== id));
      toast.success("Tagihan dihapus");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/bendahara"
        items={[{ label: "Data Tagihan" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Kelola Tagihan</h1>
        <p className="text-muted-foreground">
          Buat dan monitor tagihan SPP serta pembayaran lainnya.
        </p>
      </div>

      <div className="flex justify-between items-center">
        <div className="relative w-full max-w-sm">
             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                placeholder="Cari tagihan atau siswa..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8"
            />
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Buat Tagihan
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Buat Tagihan Baru</DialogTitle>
                    <DialogDescription>Tagihan akan muncul di akun siswa/orang tua.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label>Nama Tagihan</Label>
                        <Input 
                            value={newBill.title}
                            onChange={(e) => setNewBill({...newBill, title: e.target.value})}
                            placeholder="Contoh: SPP Maret 2024"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label>Jenis Transaksi</Label>
                        <Select value={newBill.type} onValueChange={(val) => setNewBill({...newBill, type: val})}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="SPP">SPP Bulanan</SelectItem>
                                <SelectItem value="Non-SPP">Non-SPP (Gedung, Seragam, dll)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label>Nominal (Rp)</Label>
                        <Input 
                            type="number"
                            value={newBill.amount}
                            onChange={(e) => setNewBill({...newBill, amount: parseInt(e.target.value) || 0})}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label>Nama Siswa / Kelas</Label>
                        <Input 
                            value={newBill.student}
                            onChange={(e) => setNewBill({...newBill, student: e.target.value})}
                            placeholder="Nama Siswa atau 'Semua Kelas X'"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                    <Button onClick={handleCreateBill}>Simpan & Kirim</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredBills.map((bill) => (
            <Card key={bill.id} className="relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-1 h-full ${bill.type === 'SPP' ? 'bg-blue-500' : 'bg-orange-500'}`} />
                <CardHeader className="pb-2 pl-6">
                    <div className="flex justify-between items-start">
                        <Badge variant="outline">{bill.type}</Badge>
                         <Badge variant={bill.status === 'Paid' ? 'default' : 'destructive'} className={bill.status === 'Paid' ? 'bg-emerald-600' : ''}>
                            {bill.status === 'Paid' ? 'Lunas' : 'Belum Lunas'}
                        </Badge>
                    </div>
                    <CardTitle className="mt-2 text-lg truncate" title={bill.title}>{bill.title}</CardTitle>
                    <CardDescription>{bill.student}</CardDescription>
                </CardHeader>
                <CardContent className="pl-6 pb-4">
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-xs text-muted-foreground">Nominal</p>
                            <p className="text-xl font-bold">Rp {bill.amount.toLocaleString('id-ID')}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => handleDeleteBill(bill.id)}>
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </div>
                     <p className="text-[10px] text-muted-foreground mt-2 text-right">Dibuat: {bill.date}</p>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}

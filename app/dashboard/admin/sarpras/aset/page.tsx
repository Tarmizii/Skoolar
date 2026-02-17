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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Search, Pencil, Trash2, Box, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock Data
const INITIAL_ASSETS = [
  { id: 1, code: "ASF-001", name: "Laptop Dell Vostro", category: "Elektronik", location: "Lab Komputer 1", status: "Baik", purchaseDate: "2023-01-15" },
  { id: 2, code: "ASF-002", name: "Proyektor Epson", category: "Elektronik", location: "Ruang Guru", status: "Rusak", purchaseDate: "2022-06-10" },
  { id: 3, code: "FUR-001", name: "Meja Guru Kayu Jati", category: "Furniture", location: "Kelas X-A", status: "Baik", purchaseDate: "2021-03-20" },
  { id: 4, code: "FUR-002", name: "Rak Buku Besi", category: "Furniture", location: "Perpustakaan", status: "Perbaikan", purchaseDate: "2021-03-20" },
  { id: 5, code: "LAB-001", name: "Mikroskop Binokuler", category: "Alat Lab", location: "Lab Biologi", status: "Baik", purchaseDate: "2023-11-05" },
];

export default function DataAsetPage() {
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newAsset, setNewAsset] = useState({ code: "", name: "", category: "Elektronik", location: "", status: "Baik" });

  const filteredAssets = assets.filter(a => {
    const matchesSearch = 
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.code.toLowerCase().includes(search.toLowerCase()) ||
      a.location.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddAsset = () => {
    const id = assets.length + 1;
    const asset = { ...newAsset, id, purchaseDate: new Date().toISOString().split('T')[0] };
    setAssets([...assets, asset]);
    setIsDialogOpen(false);
    toast.success("Aset berhasil ditambahkan");
    setNewAsset({ code: "", name: "", category: "Elektronik", location: "", status: "Baik" });
  };

  const handleDelete = (id: number) => {
    setAssets(assets.filter(a => a.id !== id));
    toast.success("Aset dihapus");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/sarpras"
        items={[{ label: "Data Aset" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Manajemen Aset</h1>
        <p className="text-muted-foreground">
          Kelola inventaris sekolah, lokasi, dan kondisi barang.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full md:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari aset, kode, atau lokasi..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
             <Filter className="w-4 h-4 text-muted-foreground" />
             <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Semua Status</SelectItem>
                    <SelectItem value="Baik">Baik</SelectItem>
                    <SelectItem value="Rusak">Rusak</SelectItem>
                    <SelectItem value="Perbaikan">Perbaikan</SelectItem>
                </SelectContent>
             </Select>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button>
                <Plus className="mr-2 h-4 w-4" />
                Tambah Aset
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                <DialogTitle>Tambah Aset Baru</DialogTitle>
                <DialogDescription>
                    Masukkan detail barang inventaris baru.
                </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                    <Label>Kode Aset</Label>
                    <Input
                    value={newAsset.code}
                    onChange={(e) => setNewAsset({ ...newAsset, code: e.target.value })}
                    placeholder="Contoh: ASF-001"
                    />
                </div>
                <div className="grid gap-2">
                    <Label>Nama Barang</Label>
                    <Input
                    value={newAsset.name}
                    onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                    placeholder="Contoh: Laptop Dell"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label>Kategori</Label>
                        <Select value={newAsset.category} onValueChange={(val) => setNewAsset({ ...newAsset, category: val })}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Elektronik">Elektronik</SelectItem>
                                <SelectItem value="Furniture">Furniture</SelectItem>
                                <SelectItem value="Alat Lab">Alat Lab</SelectItem>
                                <SelectItem value="Lainnya">Lainnya</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label>Kondisi</Label>
                         <Select value={newAsset.status} onValueChange={(val) => setNewAsset({ ...newAsset, status: val })}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Baik">Baik</SelectItem>
                                <SelectItem value="Rusak">Rusak</SelectItem>
                                <SelectItem value="Perbaikan">Perbaikan</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="grid gap-2">
                    <Label>Lokasi Penempatan</Label>
                    <Input
                    value={newAsset.location}
                    onChange={(e) => setNewAsset({ ...newAsset, location: e.target.value })}
                    placeholder="Contoh: Lab Komputer 1"
                    />
                </div>
                </div>
                <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                <Button onClick={handleAddAsset}>Simpan</Button>
                </DialogFooter>
            </DialogContent>
            </Dialog>
        </div>
      </div>

      <div className="border rounded-lg bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kode</TableHead>
              <TableHead>Nama Aset</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Lokasi</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Tgl Beli</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAssets.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={7} className="text-center h-24 text-muted-foreground">
                        Tidak ada aset ditemukan.
                    </TableCell>
                </TableRow>
            ) : (
                filteredAssets.map((asset) => (
                <TableRow key={asset.id}>
                    <TableCell className="font-medium">{asset.code}</TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            <Box className="h-4 w-4 text-muted-foreground" />
                            {asset.name}
                        </div>
                    </TableCell>
                    <TableCell><Badge variant="outline">{asset.category}</Badge></TableCell>
                    <TableCell>{asset.location}</TableCell>
                    <TableCell>
                        <Badge 
                            variant={asset.status === 'Baik' ? 'default' : asset.status === 'Rusak' ? 'destructive' : 'secondary'}
                            className={asset.status === 'Baik' ? 'bg-emerald-500 hover:bg-emerald-600' : ''}
                        >
                            {asset.status}
                        </Badge>
                    </TableCell>
                    <TableCell>{asset.purchaseDate}</TableCell>
                    <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-blue-500">
                        <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hover:text-destructive"
                            onClick={() => handleDelete(asset.id)}
                        >
                        <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                    </TableCell>
                </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  ArrowLeft,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Eye,
  School,
  Phone,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// ── Types ──────────────────────────────────────────────────────────

interface Alumni {
  id: string;
  nama: string;
  tahunLulus: string;
  status: "kuliah" | "kerja" | "wirausaha" | "lainnya";
  detailStatus: string; // Kampus/Perusahaan
  noHp: string;
}

// ── Mock Data ──────────────────────────────────────────────────────

const ALUMNI_DATA: Alumni[] = [
  {
    id: "AL-001",
    nama: "Aditya Pratama",
    tahunLulus: "2023",
    status: "kuliah",
    detailStatus: "Universitas Indonesia",
    noHp: "0812-3456-7890",
  },
  {
    id: "AL-002",
    nama: "Bella Saphira",
    tahunLulus: "2023",
    status: "kerja",
    detailStatus: "PT Astra Honda Motor",
    noHp: "0857-1234-5678",
  },
  {
    id: "AL-003",
    nama: "Chandra Wijaya",
    tahunLulus: "2022",
    status: "wirausaha",
    detailStatus: "Coffee Shop Owner",
    noHp: "0813-9988-7766",
  },
  {
    id: "AL-004",
    nama: "Dinda Kirana",
    tahunLulus: "2023",
    status: "kuliah",
    detailStatus: "ITB",
    noHp: "0821-5544-3322",
  },
  {
    id: "AL-005",
    nama: "Eko Prasetyo",
    tahunLulus: "2021",
    status: "lainnya",
    detailStatus: "Gap Year",
    noHp: "0896-1122-3344",
  },
];

// ── Helpers ────────────────────────────────────────────────────────

const getStatusBadge = (status: Alumni["status"]) => {
  switch (status) {
    case "kuliah":
      return (
        <Badge className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-0">
          Kuliah
        </Badge>
      );
    case "kerja":
      return (
        <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
          Bekerja
        </Badge>
      );
    case "wirausaha":
      return (
        <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-0">
          Wirausaha
        </Badge>
      );
    default:
      return (
        <Badge variant="secondary" className="text-muted-foreground">
          Lainnya
        </Badge>
      );
  }
};

// ════════════════════════════════════════════════════════════════════
// ── LIST VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function AlumniListView({ onAddNew }: { onAddNew: () => void }) {
  const [search, setSearch] = useState("");

  const filtered = ALUMNI_DATA.filter((item) =>
    item.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Data Alumni</h1>
        <p className="text-muted-foreground">
          Kelola data penelusuran tamatan sekolah.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Cari Nama Alumni..."
            className="pl-8 h-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button className="h-9 gap-1.5" onClick={onAddNew}>
          <Plus className="size-4" />
          Tambah Alumni
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Nama Siswa</TableHead>
                <TableHead>Tahun Lulus</TableHead>
                <TableHead>Melanjutkan Ke</TableHead>
                <TableHead>No. HP</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    Tidak ada data alumni ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="pl-4 font-medium">
                      {item.nama}
                    </TableCell>
                    <TableCell>{item.tahunLulus}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 items-start">
                        {getStatusBadge(item.status)}
                        <span className="text-xs text-muted-foreground">
                          {item.detailStatus}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Phone className="size-3.5" />
                        <span className="text-sm">{item.noHp}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm">
                            <MoreHorizontal className="size-4 text-muted-foreground" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="size-4 mr-2" /> Detail
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Pencil className="size-4 mr-2" /> Edit
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── FORM VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function AlumniFormView({ onCancel }: { onCancel: () => void }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("kuliah");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Berhasil menyimpan data Alumni");
      onCancel();
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 border-b pb-4">
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <ArrowLeft className="size-5" />
        </Button>
        <div>
          <h2 className="text-lg font-semibold">Tambah Data Alumni</h2>
          <p className="text-sm text-muted-foreground">
            Lengkapi data penelusuran tamatan.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="space-y-4 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Nama Lengkap Alumni</Label>
                <Input placeholder="Nama Siswa" required />
              </div>
              <div className="space-y-2">
                <Label>Tahun Lulus</Label>
                <Input type="number" placeholder="2024" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Status Saat Ini</Label>
                <select
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="kuliah">Melanjutkan Kuliah</option>
                  <option value="kerja">Bekerja</option>
                  <option value="wirausaha">Wirausaha</option>
                  <option value="lainnya">Lainnya / Belum Bekerja</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Detail Instansi / Keterangan</Label>
                <Input
                  placeholder={
                    status === "kuliah"
                      ? "Nama Universitas"
                      : status === "kerja"
                      ? "Nama Perusahaan"
                      : "Keterangan usaha / kegiatan"
                  }
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Nomor Handphone (WA)</Label>
              <Input type="tel" placeholder="08..." required />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3 mt-6">
          <Button type="button" variant="outline" onClick={onCancel}>
            Batal
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan Data"}
          </Button>
        </div>
      </form>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── MAIN PAGE ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

export default function AlumniPage() {
  const [viewMode, setViewMode] = useState<"list" | "form">("list");

  if (viewMode === "form") {
    return <AlumniFormView onCancel={() => setViewMode("list")} />;
  }

  return <AlumniListView onAddNew={() => setViewMode("form")} />;
}

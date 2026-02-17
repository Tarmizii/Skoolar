"use client";

import { useState } from "react";
import {
  ArrowLeft,
  FileText,
  Mail,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Plus,
  Search,
  Eye,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";

// ── Types ──────────────────────────────────────────────────────────

interface SuratMasuk {
  id: string;
  noSurat: string;
  tanggal: string;
  pengirim: string;
  perihal: string;
  keterangan: string;
  file?: string;
}

// ── Mock Data ──────────────────────────────────────────────────────

const SURAT_MASUK_DATA: SuratMasuk[] = [
  {
    id: "SM-001",
    noSurat: "421.2/015/Disdik",
    tanggal: "2024-03-01",
    pengirim: "Dinas Pendidikan Kota",
    perihal: "Undangan Rapat Koordinasi UNBK",
    keterangan: "Wajib hadir Kepala Sekolah & Proktor",
    file: "undangan-rakor.pdf",
  },
  {
    id: "SM-002",
    noSurat: "005/Und/XII/2024",
    tanggal: "2024-03-03",
    pengirim: "Puskesmas Kecamatan",
    perihal: "Jadwal Screening Kesehatan Siswa",
    keterangan: "Dilaksanakan minggu depan",
  },
  {
    id: "SM-003",
    noSurat: "B/123/Telkom/2024",
    tanggal: "2024-03-05",
    pengirim: "PT Telkom Indonesia",
    perihal: "Penawaran Kerjasama Internet Sekolah",
    keterangan: "",
    file: "proposal-wifi.pdf",
  },
];

// ── Helpers ────────────────────────────────────────────────────────

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

// ════════════════════════════════════════════════════════════════════
// ── LIST VIEW ──────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function SuratMasukListView({ onAddNew }: { onAddNew: () => void }) {
  const [search, setSearch] = useState("");

  const filtered = SURAT_MASUK_DATA.filter(
    (item) =>
      item.noSurat.toLowerCase().includes(search.toLowerCase()) ||
      item.perihal.toLowerCase().includes(search.toLowerCase()) ||
      item.pengirim.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Surat Masuk</h1>
        <p className="text-muted-foreground">
          Kelola arsip surat yang diterima sekolah.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Cari No. Surat / Pengirim / Perihal..."
            className="pl-8 h-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button className="h-9 gap-1.5" onClick={onAddNew}>
          <Plus className="size-4" />
          Catat Surat Masuk
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4 w-[180px]">No. Surat & Tgl</TableHead>
                <TableHead>Pengirim & Perihal</TableHead>
                <TableHead className="w-[100px] text-center">File</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-24 text-center text-muted-foreground"
                  >
                    Tidak ada data surat masuk ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="pl-4 align-top py-3">
                      <div className="font-medium text-sm text-foreground">
                        {item.noSurat}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {formatDate(item.tanggal)}
                      </div>
                    </TableCell>
                    <TableCell className="align-top py-3">
                      <div className="font-medium text-sm line-clamp-1">
                        {item.pengirim}
                      </div>
                      <div className="text-sm text-muted-foreground line-clamp-1 mt-0.5">
                        {item.perihal}
                      </div>
                    </TableCell>
                    <TableCell className="text-center align-top py-3">
                      {item.file ? (
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          title="Lihat File"
                          onClick={() => toast.info(`Membuka file: ${item.file}`)}
                        >
                          <FileText className="size-4 text-blue-600" />
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground italic sm:text-[10px]">
                          -
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-center align-top py-3">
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
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="size-4 mr-2" /> Hapus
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

function SuratMasukFormView({ onCancel }: { onCancel: () => void }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Berhasil menyimpan data Surat Masuk");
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
          <h2 className="text-lg font-semibold">Catat Surat Masuk Baru</h2>
          <p className="text-sm text-muted-foreground">
            Lengkapi detail surat masuk di bawah ini.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="space-y-4 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Nomor Surat</Label>
                <Input placeholder="Contoh: 421.2/015/Disdik..." required />
              </div>
              <div className="space-y-2">
                <Label>Tanggal Surat</Label>
                <Input type="date" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Pengirim Surat</Label>
              <Input placeholder="Contoh: Dinas Pendidikan..." required />
            </div>

            <div className="space-y-2">
              <Label>Perihal</Label>
              <Input placeholder="Contoh: Undangan Rapat..." required />
            </div>

            <div className="space-y-2">
              <Label>File Lampiran</Label>
              <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/50 transition-colors">
                <Paperclip className="size-8 text-muted-foreground mb-2" />
                <span className="text-sm font-medium">Klik untuk upload file</span>
                <span className="text-xs text-muted-foreground mt-1">
                  PDF, DOCX, atau Gambar (Maks. 5MB)
                </span>
                <Input type="file" className="hidden" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Keterangan Tambahan (Disposisi)</Label>
              <Textarea
                placeholder="Catatan tambahan..."
                rows={3}
              />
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

export default function SuratMasukPage() {
  const [viewMode, setViewMode] = useState<"list" | "form">("list");

  if (viewMode === "form") {
    return <SuratMasukFormView onCancel={() => setViewMode("list")} />;
  }

  return <SuratMasukListView onAddNew={() => setViewMode("form")} />;
}

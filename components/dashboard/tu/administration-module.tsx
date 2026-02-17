"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Eye,
  FileText,
  Mail,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Plus,
  Search,
  School,
  Trash2,
  Users,
  ExternalLink,
  Phone,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

interface Surat {
  id: string;
  noSurat: string;
  tanggal: string;
  pengirimTujuan: string; // Pengirim for Masuk, Tujuan for Keluar
  perihal: string;
  keterangan: string;
  file?: string;
  tipe: "masuk" | "keluar";
}

interface Alumni {
  id: string;
  nama: string;
  tahunLulus: string;
  status: "kuliah" | "kerja" | "wirausaha" | "lainnya";
  detailStatus: string; // Kampus/Perusahaan
  noHp: string;
}

// ── Mock Data ──────────────────────────────────────────────────────

const SURAT_MASUK_DATA: Surat[] = [
  {
    id: "SM-001",
    noSurat: "421.2/015/Disdik",
    tanggal: "2024-03-01",
    pengirimTujuan: "Dinas Pendidikan Kota",
    perihal: "Undangan Rapat Koordinasi UNBK",
    keterangan: "Wajib hadir Kepala Sekolah & Proktor",
    tipe: "masuk",
    file: "undangan-rakor.pdf",
  },
  {
    id: "SM-002",
    noSurat: "005/Und/XII/2024",
    tanggal: "2024-03-03",
    pengirimTujuan: "Puskesmas Kecamatan",
    perihal: "Jadwal Screening Kesehatan Siswa",
    keterangan: "Dilaksanakan minggu depan",
    tipe: "masuk",
  },
  {
    id: "SM-003",
    noSurat: "B/123/Telkom/2024",
    tanggal: "2024-03-05",
    pengirimTujuan: "PT Telkom Indonesia",
    perihal: "Penawaran Kerjasama Internet Sekolah",
    keterangan: "",
    tipe: "masuk",
    file: "proposal-wifi.pdf",
  },
];

const SURAT_KELUAR_DATA: Surat[] = [
  {
    id: "SK-001",
    noSurat: "421.5/020/SMK-SK/2024",
    tanggal: "2024-03-02",
    pengirimTujuan: "Orang Tua Siswa Kelas XII",
    perihal: "Pemberitahuan Ujian Sekolah",
    keterangan: "Edaran resmi",
    tipe: "keluar",
    file: "edaran-ujian.pdf",
  },
  {
    id: "SK-002",
    noSurat: "421.5/021/SMK-SK/2024",
    tanggal: "2024-03-04",
    pengirimTujuan: "Dinas Pendidikan Provinsi",
    perihal: "Laporan Bulanan",
    keterangan: "Dikirim via email juga",
    tipe: "keluar",
  },
];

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

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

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
// ── SUB-COMPONENT: SURAT LIST ──────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function SuratListView({
  type,
  data,
  onAddNew,
}: {
  type: "masuk" | "keluar";
  data: Surat[];
  onAddNew: () => void;
}) {
  const [search, setSearch] = useState("");

  const filtered = data.filter(
    (item) =>
      item.noSurat.toLowerCase().includes(search.toLowerCase()) ||
      item.perihal.toLowerCase().includes(search.toLowerCase()) ||
      item.pengirimTujuan.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Cari No. Surat / Perihal..."
            className="pl-8 h-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button className="h-9 gap-1.5" onClick={onAddNew}>
          <Plus className="size-4" />
          {type === "masuk" ? "Catat Surat Masuk" : "Buat Surat Keluar"}
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4 w-[180px]">No. Surat & Tgl</TableHead>
                <TableHead>
                  {type === "masuk" ? "Pengirim" : "Tujuan"} & Perihal
                </TableHead>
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
                    Tidak ada data surat {type} ditemukan.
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
                        {item.pengirimTujuan}
                      </div>
                      <div className="text-sm text-muted-foreground line-clamp-1 mt-0.5">
                        {item.perihal}
                      </div>
                    </TableCell>
                    <TableCell className="text-center align-top py-3">
                      {item.file ? (
                        <Button variant="ghost" size="icon-sm" title="Lihat File">
                          <FileText className="size-4 text-blue-600" />
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foregrounditalic sm:text-[10px]">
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
// ── SUB-COMPONENT: SURAT FORM ──────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function SuratFormView({
  type,
  onCancel,
}: {
  type: "masuk" | "keluar";
  onCancel: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(
        `Berhasil menyimpan data Surat ${
          type === "masuk" ? "Masuk" : "Keluar"
        }`
      );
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
          <h2 className="text-lg font-semibold">
            {type === "masuk" ? "Catat Surat Masuk Baru" : "Buat Surat Keluar Baru"}
          </h2>
          <p className="text-sm text-muted-foreground">
            Lengkapi detail surat di bawah ini.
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
              <Label>
                {type === "masuk" ? "Pengirim Surat" : "Tujuan Surat"}
              </Label>
              <Input
                placeholder={
                  type === "masuk"
                    ? "Contoh: Dinas Pendidikan..."
                    : "Contoh: Orang Tua Siswa..."
                }
                required
              />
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
              <Label>Keterangan Tambahan</Label>
              <Textarea
                placeholder="Catatan tambahan, disposisi, dll..."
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
// ── SUB-COMPONENT: ALUMNI LIST ─────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

function AlumniListView({
  onAddNew,
}: {
  onAddNew: () => void;
}) {
  const [search, setSearch] = useState("");

  const filtered = ALUMNI_DATA.filter((item) =>
    item.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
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
// ── SUB-COMPONENT: ALUMNI FORM ─────────────────────────────────────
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
// ── MAIN MODULE: ADMINISTRATION ────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

type DefaultTab = "surat-masuk" | "surat-keluar" | "alumni";

interface AdministrationModuleProps {
  defaultTab?: DefaultTab;
}

export default function AdministrationModule({
  defaultTab = "surat-masuk",
}: AdministrationModuleProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>(defaultTab);
  const [viewMode, setViewMode] = useState<"list" | "form">("list");

  // Sync tab state when defaultTab prop changes (e.g. routing)
  useEffect(() => {
    setActiveTab(defaultTab);
    setViewMode("list"); // Reset view when tab changes
  }, [defaultTab]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setViewMode("list");

    // Optional: Route syncing if using real pages
    if (value === "surat-masuk") {
      router.push("/dashboard/admin/tu/surat-masuk");
    } else if (value === "surat-keluar") {
      router.push("/dashboard/admin/tu/surat-keluar");
    } else if (value === "alumni") {
      router.push("/dashboard/admin/tu/alumni");
    }
  };

  // Render Form Views
  if (viewMode === "form") {
    if (activeTab === "surat-masuk") {
      return (
        <SuratFormView
          type="masuk"
          onCancel={() => setViewMode("list")}
        />
      );
    }
    if (activeTab === "surat-keluar") {
      return (
        <SuratFormView
          type="keluar"
          onCancel={() => setViewMode("list")}
        />
      );
    }
    if (activeTab === "alumni") {
      return <AlumniFormView onCancel={() => setViewMode("list")} />;
    }
  }

  // Render List View (Main)
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Administrasi & Data
        </h1>
        <p className="text-muted-foreground">
          Kelola persuratan sekolah dan data alumni dalam satu modul terpadu.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-[600px] mb-6">
          <TabsTrigger value="surat-masuk">
            <Mail className="size-4 mr-2" />
            Surat Masuk
          </TabsTrigger>
          <TabsTrigger value="surat-keluar">
            <ExternalLink className="size-4 mr-2" />
            Surat Keluar
          </TabsTrigger>
          <TabsTrigger value="alumni">
            <School className="size-4 mr-2" />
            Data Alumni
          </TabsTrigger>
        </TabsList>

        <TabsContent value="surat-masuk" className="mt-0">
          <SuratListView
            type="masuk"
            data={SURAT_MASUK_DATA}
            onAddNew={() => setViewMode("form")}
          />
        </TabsContent>

        <TabsContent value="surat-keluar" className="mt-0">
          <SuratListView
            type="keluar"
            data={SURAT_KELUAR_DATA}
            onAddNew={() => setViewMode("form")}
          />
        </TabsContent>

        <TabsContent value="alumni" className="mt-0">
          <AlumniListView onAddNew={() => setViewMode("form")} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  ArrowLeft,
  MoreHorizontal,
  UserPlus,
  Search,
  Pencil,
  Phone,
  Link2,
  Trash2,
  KeyRound,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// ── Types ──────────────────────────────────────────────────────────
type Hubungan = "ayah" | "ibu" | "wali";
type StatusAkun = "aktif" | "nonaktif";

interface SiswaRingkas {
  id: string;
  nama: string;
  kelas: string;
}

interface OrangTua {
  id: string;
  nama: string;
  hubungan: Hubungan;
  pekerjaan: string;
  noWa: string;
  email: string;
  status: StatusAkun;
  siswa: SiswaRingkas[]; // One-to-many relationship
}

// ── Mock data needs to be more robust ──────────────────────────────
const PARENTS: OrangTua[] = [
  {
    id: "ORT-001",
    nama: "Budi Santoso",
    hubungan: "ayah",
    pekerjaan: "Wiraswasta",
    noWa: "0812-3456-7001",
    email: "budi.santoso@gmail.com",
    status: "aktif",
    siswa: [
      { id: "S-001", nama: "Andi Prasetyo", kelas: "X-MIPA-1" },
      { id: "S-099", nama: "Bima Prasetyo", kelas: "XII-IPS-2" }, // Sibling example
    ],
  },
  {
    id: "ORT-002",
    nama: "Sri Wahyuni",
    hubungan: "ibu",
    pekerjaan: "Ibu Rumah Tangga",
    noWa: "0813-9876-5002",
    email: "sri.wahyuni@gmail.com",
    status: "aktif",
    siswa: [{ id: "S-001", nama: "Andi Prasetyo", kelas: "X-MIPA-1" }],
  },
  {
    id: "ORT-003",
    nama: "Hendra Wijaya",
    hubungan: "ayah",
    pekerjaan: "PNS",
    noWa: "0856-1234-6003",
    email: "hendra.w@gmail.com",
    status: "aktif",
    siswa: [{ id: "S-002", nama: "Bunga Citra Lestari", kelas: "X-MIPA-1" }],
  },
  {
    id: "ORT-004",
    nama: "Dewi Kartika",
    hubungan: "ibu",
    pekerjaan: "Dokter",
    noWa: "0878-5432-1004",
    email: "dewi.kartika@gmail.com",
    status: "nonaktif",
    siswa: [{ id: "S-003", nama: "Cahya Dewi Pertiwi", kelas: "X-MIPA-2" }],
  },
  {
    id: "ORT-005",
    nama: "Agus Pramono",
    hubungan: "wali",
    pekerjaan: "TNI",
    noWa: "0821-8765-4005",
    email: "agus.pramono@yahoo.com",
    status: "aktif",
    siswa: [{ id: "S-004", nama: "Dimas Arya Nugraha", kelas: "XI-MIPA-1" }],
  },
];

// ── Student options for form (Simulated Database) ──────────────────
const ALL_STUDENTS: SiswaRingkas[] = [
  { id: "S-001", nama: "Andi Prasetyo", kelas: "X-MIPA-1" },
  { id: "S-002", nama: "Bunga Citra Lestari", kelas: "X-MIPA-1" },
  { id: "S-003", nama: "Cahya Dewi Pertiwi", kelas: "X-MIPA-2" },
  { id: "S-004", nama: "Dimas Arya Nugraha", kelas: "XI-MIPA-1" },
  { id: "S-005", nama: "Eka Putri Rahayu", kelas: "XI-SOS-1" },
  { id: "S-006", nama: "Farhan Rizky Maulana", kelas: "X-IPS-1" },
  { id: "S-099", nama: "Bima Prasetyo", kelas: "XII-IPS-2" },
];

// ── Helpers ────────────────────────────────────────────────────────
function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const HUBUNGAN_CONFIG: Record<Hubungan, { label: string; color: string }> = {
  ayah: {
    label: "Ayah",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-0",
  },
  ibu: {
    label: "Ibu",
    color: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-0",
  },
  wali: {
    label: "Wali",
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-0",
  },
};

const FILTER_OPTIONS = [
  { value: "semua", label: "Semua Hubungan" },
  { value: "ayah", label: "Ayah" },
  { value: "ibu", label: "Ibu" },
  { value: "wali", label: "Wali" },
];

// ════════════════════════════════════════════════════════════════════
// ── COMPONENT: LIST VIEW ───────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function ParentListView({ onAddNew }: { onAddNew: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [hubunganFilter, setHubunganFilter] = useState("semua");

  // Advanced Filtering: Search in Parent Name OR Student Name
  const filtered = PARENTS.filter((p) => {
    const q = searchQuery.toLowerCase();
    
    // Check if any student name matches
    const hasStudentMatch = p.siswa.some((s) => 
      s.nama.toLowerCase().includes(q)
    );

    const matchSearch =
      !q ||
      p.nama.toLowerCase().includes(q) ||
      hasStudentMatch;

    const matchFilter =
      hubunganFilter === "semua" || p.hubungan === hubunganFilter;
    
    return matchSearch && matchFilter;
  });

  return (
    <div className="grid gap-6">
      {/* ── Breadcrumb ──────────────────────────────── */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">
              Beranda
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu/beranda">
              Data Induk
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Orang Tua & Relasi</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Data Orang Tua & Relasi Siswa
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Kelola akun akses orang tua dan hubungkan dengan data siswa (mendukung kakak-adik).
          </p>
        </div>
        <Button
          size="lg"
          className="h-9 gap-1.5 font-semibold"
          onClick={onAddNew}
        >
          <UserPlus className="size-4" />
          Tambah Akun Wali
        </Button>
      </div>

      {/* ── Filter bar ────────────────────────────────── */}
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center pt-0">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari Nama Wali atau Nama Siswa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 pl-8"
            />
          </div>
          <select
            value={hubunganFilter}
            onChange={(e) => setHubunganFilter(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50 max-w-[200px]"
          >
            {FILTER_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {/* ── Data table ────────────────────────────────── */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Nama Orang Tua / Wali</TableHead>
                <TableHead>Kontak (Akun)</TableHead>
                <TableHead>Siswa Terhubung (Relasi)</TableHead>
                <TableHead>Status Akun</TableHead>
                <TableHead className="w-12 text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    Tidak ada data orang tua ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((p) => (
                  <TableRow key={p.id}>
                    {/* Nama Wali & Hubungan */}
                    <TableCell className="pl-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="text-xs">
                            {getInitials(p.nama)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                             <p className="text-sm font-bold leading-tight">
                                {p.nama}
                             </p>
                             <Badge variant="outline" className={`h-5 px-1.5 text-[10px] uppercase ${HUBUNGAN_CONFIG[p.hubungan].color}`}>
                                {p.hubungan}
                             </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {p.pekerjaan}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Kontak (Akun) */}
                    <TableCell>
                       <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1.5">
                             <Phone className="size-3 text-emerald-600" />
                             <span className="text-xs font-semibold font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                                {p.noWa}
                             </span>
                          </div>
                          <span className="text-xs text-muted-foreground">{p.email}</span>
                       </div>
                    </TableCell>

                    {/* Siswa Terhubung */}
                    <TableCell>
                      <div className="flex flex-wrap gap-1.5 max-w-[250px]">
                        {p.siswa.map((s) => (
                           <Badge 
                             key={s.id} 
                             variant="secondary" 
                             className="gap-1.5 font-normal bg-muted hover:bg-muted-foreground/10 text-foreground border-border"
                           >
                              <Link2 className="size-3 opacity-50" />
                              <span>{s.nama} <span className="text-muted-foreground">({s.kelas})</span></span>
                           </Badge>
                        ))}
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        variant={p.status === "aktif" ? "default" : "destructive"}
                        className={p.status === "aktif" ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                      >
                         {p.status === "aktif" ? "Aktif" : "Non-Aktif"}
                      </Badge>
                    </TableCell>

                    {/* Aksi */}
                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            className="text-muted-foreground"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuLabel>Aksi Akun</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => console.log("Edit:", p.id)}>
                            <Pencil className="size-4 mr-2" />
                            Edit Profil
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => console.log("Reset:", p.id)}>
                            <KeyRound className="size-4 mr-2" />
                            Reset Password App
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600 focus:text-red-700 focus:bg-red-50" onClick={() => console.log("Unlink:", p.id)}>
                            <ShieldAlert className="size-4 mr-2" />
                            Putuskan Relasi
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
      
      {/* ── Footer ──────────────────────────────────── */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <p>
          Menampilkan {filtered.length} dari {PARENTS.length} data orang tua / wali
        </p>
        <p>Halaman 1 dari 1</p>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── COMPONENT: FORM VIEW ───────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
function ParentFormView({ onCancel }: { onCancel: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Data Diri
  const [nama, setNama] = useState("");
  const [hubungan, setHubungan] = useState<string>("ayah");
  const [noWa, setNoWa] = useState("");
  const [pekerjaan, setPekerjaan] = useState("");

  // Relasi Siswa Logic
  const [searchStudent, setSearchStudent] = useState("");
  const [selectedStudents, setSelectedStudents] = useState<SiswaRingkas[]>([]);

  // Function to add student to list
  const addStudent = (studentId: string) => {
    const student = ALL_STUDENTS.find(s => s.id === studentId);
    if (student && !selectedStudents.some(s => s.id === studentId)) {
      setSelectedStudents([...selectedStudents, student]);
      setSearchStudent(""); // Reset search
    }
  };

  // Function to remove student from list
  const removeStudent = (studentId: string) => {
    setSelectedStudents(selectedStudents.filter(s => s.id !== studentId));
  };

  // Filter students for dropdown (exclude already selected)
  const availableStudents = ALL_STUDENTS.filter(s => 
     !selectedStudents.some(sel => sel.id === s.id) && 
     s.nama.toLowerCase().includes(searchStudent.toLowerCase())
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedStudents.length === 0) {
       toast.error("Wajib memilih minimal satu siswa!");
       return;
    }
    
    setIsSubmitting(true);

    const formData = {
      nama,
      hubungan,
      noWa,
      pekerjaan,
      siswaIds: selectedStudents.map(s => s.id),
    };

    console.log(
      "📤 Orang Tua Payload:",
      JSON.stringify(formData, null, 2)
    );

    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Data Orang Tua Berhasil Disimpan!", {
      description: `${nama} kini terhubung dengan ${selectedStudents.length} siswa.`,
    });

    setIsSubmitting(false);
    setTimeout(() => onCancel(), 500);
  }

  return (
    <div className="grid gap-6">
      {/* ── Breadcrumb ──────────────────────────────── */}
      <Breadcrumb>
        <BreadcrumbList>
           <BreadcrumbItem>
             <BreadcrumbLink href="#" onClick={onCancel}>Orang Tua</BreadcrumbLink>
           </BreadcrumbItem>
           <BreadcrumbSeparator />
           <BreadcrumbItem>
             <BreadcrumbPage>Tambah/Edit Wali</BreadcrumbPage>
           </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          className="shrink-0"
          onClick={onCancel}
        >
          <ArrowLeft className="size-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Formulir Data Orang Tua / Wali
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Pautkan data orang tua dengan satu atau lebih siswa (kakak-adik).
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6">
           {/* ── Section 1: Identitas Wali ──────────────── */}
           <Card>
             <CardContent className="grid gap-6 pt-6">
               <div className="flex items-center gap-2 pb-2 border-b">
                 <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">1</div>
                 <h2 className="font-semibold">Identitas Orang Tua / Wali</h2>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="grid gap-2">
                   <Label>Nama Lengkap <span className="text-destructive">*</span></Label>
                   <Input 
                      required 
                      value={nama} 
                      onChange={e => setNama(e.target.value)} 
                      placeholder="Contoh: Budi Santoso"
                   />
                 </div>
                 
                 <div className="grid gap-2">
                   <Label>Hubungan <span className="text-destructive">*</span></Label>
                   <select 
                      className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={hubungan}
                      onChange={e => setHubungan(e.target.value)}
                   >
                      <option value="ayah">Ayah Kandung</option>
                      <option value="ibu">Ibu Kandung</option>
                      <option value="wali">Wali Murid</option>
                   </select>
                 </div>

                 <div className="grid gap-2">
                   <Label>No. WhatsApp (Username Login) <span className="text-destructive">*</span></Label>
                   <Input 
                      required 
                      type="tel"
                      value={noWa} 
                      onChange={e => setNoWa(e.target.value)} 
                      placeholder="0812xxxx"
                   />
                   <p className="text-[10px] text-muted-foreground">Nomor ini akan digunakan sebagai username login aplikasi orang tua.</p>
                 </div>

                 <div className="grid gap-2">
                   <Label>Pekerjaan</Label>
                   <Input 
                      value={pekerjaan} 
                      onChange={e => setPekerjaan(e.target.value)} 
                      placeholder="Contoh: Pegawai Swasta"
                   />
                 </div>
               </div>
             </CardContent>
           </Card>

           {/* ── Section 2: Hubungkan Siswa ──────────────── */}
           <Card>
             <CardContent className="grid gap-6 pt-6">
               <div className="flex items-center gap-2 pb-2 border-b">
                 <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">2</div>
                 <h2 className="font-semibold">Hubungkan Siswa (Anak)</h2>
               </div>
               
               <div className="grid gap-4">
                  <div className="grid gap-2">
                     <Label>Cari & Tambahkan Siswa</Label>
                     <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input 
                           placeholder="Ketik nama siswa untuk mencari..." 
                           className="pl-9"
                           value={searchStudent}
                           onChange={e => setSearchStudent(e.target.value)}
                        />
                     </div>
                     
                     {/* Search Results Dropdown Simulation */}
                     {searchStudent.length > 0 && (
                        <div className="border rounded-md mt-1 max-h-40 overflow-y-auto bg-background shadow-sm">
                           {availableStudents.length === 0 ? (
                              <div className="p-3 text-sm text-muted-foreground text-center">Siswa tidak ditemukan atau sudah dipilih.</div>
                           ) : (
                              availableStudents.map(s => (
                                 <button
                                    key={s.id}
                                    type="button"
                                    className="w-full text-left px-4 py-2 text-sm hover:bg-muted flex justify-between items-center"
                                    onClick={() => addStudent(s.id)}
                                 >
                                    <span>{s.nama}</span>
                                    <Badge variant="outline" className="text-[10px]">{s.kelas}</Badge>
                                 </button>
                              ))
                           )}
                        </div>
                     )}
                  </div>

                  {/* Selected Students List */}
                  <div className="bg-muted/30 rounded-lg p-4 border border-dashed min-h-[100px]">
                     <Label className="mb-3 block text-xs uppercase text-muted-foreground font-semibold">Siswa Terpilih ({selectedStudents.length})</Label>
                     
                     {selectedStudents.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-20 text-muted-foreground text-sm">
                           <UserPlus className="size-8 mb-2 opacity-20" />
                           Belum ada siswa yang dipilih
                        </div>
                     ) : (
                        <div className="grid gap-2">
                           {selectedStudents.map((s, idx) => (
                              <div key={s.id} className="flex items-center justify-between bg-background p-3 rounded border shadow-sm animate-in fade-in slide-in-from-bottom-2">
                                 <div className="flex items-center gap-3">
                                    <div className="size-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-xs font-bold">
                                       {idx + 1}
                                    </div>
                                    <div>
                                       <p className="font-medium text-sm">{s.nama}</p>
                                       <p className="text-xs text-muted-foreground">{s.kelas}</p>
                                    </div>
                                 </div>
                                 <Button 
                                    size="icon" 
                                    variant="ghost" 
                                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                    onClick={() => removeStudent(s.id)}
                                 >
                                    <Trash2 className="size-4" />
                                 </Button>
                              </div>
                           ))}
                        </div>
                     )}
                  </div>
               </div>
             </CardContent>
           </Card>

           {/* ── Action Buttons ──────────────────────────── */}
           <div className="flex items-center justify-end gap-3">
              <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
                 Batal
              </Button>
              <Button type="submit" disabled={isSubmitting || selectedStudents.length === 0}>
                 {isSubmitting ? "Menyimpan..." : "Simpan Data & Relasi"}
              </Button>
           </div>
        </div>
      </form>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// ── MAIN MODULE ────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════
export default function ParentModule() {
  const [currentView, setCurrentView] = useState<"list" | "create">("list");

  if (currentView === "create") {
    return <ParentFormView onCancel={() => setCurrentView("list")} />;
  }

  return <ParentListView onAddNew={() => setCurrentView("create")} />;
}

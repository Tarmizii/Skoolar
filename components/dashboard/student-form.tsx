"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// ── Props ──────────────────────────────────────────────────────────
interface StudentFormProps {
  onCancel: () => void;
  onSave: (data: Record<string, string>) => void;
}

// ── Component ──────────────────────────────────────────────────────
export function StudentForm({ onCancel, onSave }: StudentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form fields
  const [namaLengkap, setNamaLengkap] = useState("");
  const [nisn, setNisn] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState("");
  const [tempatLahir, setTempatLahir] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [tahunMasuk, setTahunMasuk] = useState("");
  const [kelasSaatIni, setKelasSaatIni] = useState("");
  const [statusSiswa, setStatusSiswa] = useState("aktif");
  const [namaWali, setNamaWali] = useState("");
  const [hubunganWali, setHubunganWali] = useState("");
  const [noWhatsapp, setNoWhatsapp] = useState("");
  const [emailWali, setEmailWali] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      namaLengkap,
      nisn,
      jenisKelamin,
      tempatLahir,
      tanggalLahir,
      tahunMasuk,
      kelasSaatIni,
      statusSiswa,
      namaWali,
      hubunganWali,
      noWhatsapp,
      emailWali,
    };

    console.log("📤 Data Siswa (simulated POST):", JSON.stringify(formData, null, 2));

    // Simulate API delay
    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Data Siswa Berhasil Disimpan!", {
      description: `${namaLengkap} telah ditambahkan ke database.`,
    });

    setIsSubmitting(false);

    // Navigate back after 1 second
    setTimeout(() => {
      onSave(formData);
    }, 1000);
  }

  return (
    <div className="grid gap-6">
      {/* ── Breadcrumb override ────────────────────────── */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu">Beranda</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/admin/tu">
              Data Induk
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onCancel();
              }}
            >
              Siswa
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Tambah Siswa Baru</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── Page header ───────────────────────────────── */}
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
            Formulir Peserta Didik
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Pastikan data NISN dan data orang tua valid untuk akses aplikasi
            mobile.
          </p>
        </div>
      </div>

      {/* ── Form ──────────────────────────────────────── */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="grid gap-8 pt-6">
            {/* ── Section A: Data Pribadi ──────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">A. Data Pribadi Siswa</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Informasi identitas dasar peserta didik
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Nama Lengkap */}
                <div className="grid gap-2">
                  <Label htmlFor="namaLengkap">
                    Nama Lengkap <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="namaLengkap"
                    placeholder="Contoh: Budi Santoso"
                    value={namaLengkap}
                    onChange={(e) => setNamaLengkap(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                {/* NISN */}
                <div className="grid gap-2">
                  <Label htmlFor="nisn">
                    NISN <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="nisn"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={10}
                    placeholder="Contoh: 0054829102"
                    value={nisn}
                    onChange={(e) => setNisn(e.target.value.replace(/\D/g, ""))}
                    required
                    className="h-9"
                  />
                </div>

                {/* Jenis Kelamin */}
                <div className="grid gap-2">
                  <Label htmlFor="jenisKelamin">
                    Jenis Kelamin <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="jenisKelamin"
                    value={jenisKelamin}
                    onChange={(e) => setJenisKelamin(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Jenis Kelamin
                    </option>
                    <option value="L">Laki-laki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>

                {/* Tempat Lahir */}
                <div className="grid gap-2">
                  <Label htmlFor="tempatLahir">
                    Tempat Lahir <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="tempatLahir"
                    placeholder="Contoh: Jakarta"
                    value={tempatLahir}
                    onChange={(e) => setTempatLahir(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                {/* Tanggal Lahir */}
                <div className="grid gap-2">
                  <Label htmlFor="tanggalLahir">
                    Tanggal Lahir <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="tanggalLahir"
                    type="date"
                    value={tanggalLahir}
                    onChange={(e) => setTanggalLahir(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section B: Data Akademik ─────────────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">B. Data Akademik</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Informasi kelas dan status akademik siswa
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {/* Tahun Masuk */}
                <div className="grid gap-2">
                  <Label htmlFor="tahunMasuk">
                    Tahun Masuk <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="tahunMasuk"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={4}
                    placeholder="Contoh: 2024"
                    value={tahunMasuk}
                    onChange={(e) =>
                      setTahunMasuk(e.target.value.replace(/\D/g, ""))
                    }
                    required
                    className="h-9"
                  />
                </div>

                {/* Kelas Saat Ini */}
                <div className="grid gap-2">
                  <Label htmlFor="kelasSaatIni">
                    Kelas Saat Ini <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="kelasSaatIni"
                    value={kelasSaatIni}
                    onChange={(e) => setKelasSaatIni(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Kelas
                    </option>
                    <option value="X-IPA-1">X-IPA-1</option>
                    <option value="X-IPA-2">X-IPA-2</option>
                    <option value="X-IPS-1">X-IPS-1</option>
                    <option value="X-IPS-2">X-IPS-2</option>
                    <option value="XI-IPA-1">XI-IPA-1</option>
                    <option value="XI-IPA-2">XI-IPA-2</option>
                    <option value="XI-IPA-3">XI-IPA-3</option>
                    <option value="XI-IPS-1">XI-IPS-1</option>
                    <option value="XI-IPS-2">XI-IPS-2</option>
                    <option value="XII-IPA-1">XII-IPA-1</option>
                    <option value="XII-IPS-1">XII-IPS-1</option>
                    <option value="XII-IPS-2">XII-IPS-2</option>
                  </select>
                </div>

                {/* Status Siswa */}
                <div className="grid gap-2">
                  <Label htmlFor="statusSiswa">Status Siswa</Label>
                  <select
                    id="statusSiswa"
                    value={statusSiswa}
                    onChange={(e) => setStatusSiswa(e.target.value)}
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="aktif">Aktif</option>
                    <option value="pindahan">Pindahan</option>
                    <option value="cuti">Cuti</option>
                  </select>
                </div>
              </div>
            </div>

            <Separator />

            {/* ── Section C: Data Orang Tua / Wali ─────── */}
            <div className="grid gap-5">
              <div>
                <h2 className="text-sm font-semibold">
                  C. Data Orang Tua / Wali
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Data ini digunakan sebagai akun login aplikasi mobile orang
                  tua
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Nama Wali */}
                <div className="grid gap-2">
                  <Label htmlFor="namaWali">
                    Nama Wali <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="namaWali"
                    placeholder="Contoh: Hendra Santoso"
                    value={namaWali}
                    onChange={(e) => setNamaWali(e.target.value)}
                    required
                    className="h-9"
                  />
                </div>

                {/* Hubungan */}
                <div className="grid gap-2">
                  <Label htmlFor="hubunganWali">
                    Hubungan <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="hubunganWali"
                    value={hubunganWali}
                    onChange={(e) => setHubunganWali(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="" disabled>
                      Pilih Hubungan
                    </option>
                    <option value="ayah">Ayah</option>
                    <option value="ibu">Ibu</option>
                    <option value="wali">Wali</option>
                  </select>
                </div>

                {/* No. WhatsApp */}
                <div className="grid gap-2">
                  <Label htmlFor="noWhatsapp">
                    No. WhatsApp <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="noWhatsapp"
                    type="tel"
                    placeholder="Contoh: 08123456789"
                    value={noWhatsapp}
                    onChange={(e) => setNoWhatsapp(e.target.value)}
                    required
                    className="h-9"
                  />
                  <p className="text-xs text-muted-foreground">
                    Nomor ini akan digunakan sebagai username untuk login
                    aplikasi mobile.
                  </p>
                </div>

                {/* Email Wali */}
                <div className="grid gap-2">
                  <Label htmlFor="emailWali">Email Wali</Label>
                  <Input
                    id="emailWali"
                    type="email"
                    placeholder="Contoh: wali@email.com (opsional)"
                    value={emailWali}
                    onChange={(e) => setEmailWali(e.target.value)}
                    className="h-9"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ── Action Buttons ──────────────────────────── */}
        <div className="flex items-center justify-end gap-3 mt-6">
          <Button
            type="button"
            variant="outline"
            className="h-9"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Batal
          </Button>
          <Button
            type="submit"
            className="h-9 gap-1.5 font-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Menyimpan…
              </>
            ) : (
              "Simpan Data"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}

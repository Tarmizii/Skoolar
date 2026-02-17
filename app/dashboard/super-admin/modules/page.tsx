"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { Zap, Lock, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

// Mock Tenants for Dropdown
const TENANTS = [
  { id: "all", name: "Global (Semua Tenant)" },
  { id: "1", name: "Yayasan Pendidikan Skoolar Indonesia" },
  { id: "2", name: "Yayasan Bina Insani" },
  { id: "3", name: "Yayasan Harapan Bangsa" },
];

export default function KonfigurasiModulPage() {
  const [selectedTenant, setSelectedTenant] = useState("all");
  const [modules, setModules] = useState([
    { id: "ppdb", name: "PPDB Online", description: "Sistem Penerimaan Peserta Didik Baru", active: true, global: true },
    { id: "evoting", name: "E-Voting OSIS", description: "Modul pemilihan ketua OSIS digital", active: true, global: false },
    { id: "finance", name: "Keuangan & SPP", description: "Manajemen pembayaran dan tagihan", active: true, global: true },
    { id: "elearning", name: "E-Learning", description: "LMS untuk materi dan ujian online", active: true, global: true },
    { id: "inventory", name: "Inventaris Sarpras", description: "Pencatatan aset sekolah", active: false, global: false },
  ]);

  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const handleToggleModule = (id: string, currentState: boolean) => {
    setModules(modules.map(m => m.id === id ? { ...m, active: !currentState } : m));
    toast.success(`Modul berhasil ${!currentState ? 'diaktifkan' : 'dinonaktifkan'}`);
  };

  const handleSaveConfig = () => {
    toast.success("Konfigurasi berhasil disimpan");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/super-admin"
        items={[{ label: "Konfigurasi Modul" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Konfigurasi Modul & Fitur</h1>
        <p className="text-muted-foreground">
          Aktifkan atau nonaktifkan fitur sistem secara global atau per tenant.
        </p>
      </div>

      <Card className="border-l-4 border-l-blue-500">
        <CardContent className="pt-6 flex items-center justify-between">
            <div className="space-y-1">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                    Global Maintenance Mode
                </h3>
                <p className="text-sm text-muted-foreground">
                    Jika aktif, hanya Super Admin yang bisa login. User lain akan melihat halaman maintenance.
                </p>
            </div>
            <div className="flex items-center space-x-2">
                <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
                <Label>{maintenanceMode ? 'Aktif' : 'Nonaktif'}</Label>
            </div>
        </CardContent>
      </Card>

      <div className="flex items-center gap-4">
        <Label>Pilih Scope Konfigurasi:</Label>
        <Select value={selectedTenant} onValueChange={setSelectedTenant}>
            <SelectTrigger className="w-[300px]">
                <SelectValue placeholder="Pilih Tenant" />
            </SelectTrigger>
            <SelectContent>
                {TENANTS.map(t => (
                    <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                ))}
            </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Daftar Modul Sistem</CardTitle>
            <CardDescription>
                Konfigurasi ketersediaan modul untuk {selectedTenant === 'all' ? 'seluruh sistem' : 'tenant terpilih'}.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {modules.map((module) => (
                <div key={module.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="space-y-0.5">
                        <div className="font-medium flex items-center gap-2">
                            {module.name}
                            {module.global && <Badge variant="secondary" className="text-xs">Core Module</Badge>}
                        </div>
                        <div className="text-sm text-muted-foreground">{module.description}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                        {module.global && selectedTenant !== 'all' ? (
                            <Lock className="w-4 h-4 text-muted-foreground" />
                        ) : (
                            <Switch 
                                checked={module.active} 
                                onCheckedChange={() => handleToggleModule(module.id, module.active)} 
                            />
                        )}
                        <Label>{module.active ? 'Aktif' : 'Nonaktif'}</Label>
                    </div>
                </div>
            ))}
             <Button onClick={handleSaveConfig} className="w-full mt-4">
                <Zap className="mr-2 h-4 w-4" /> Simpan Perubahan
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}

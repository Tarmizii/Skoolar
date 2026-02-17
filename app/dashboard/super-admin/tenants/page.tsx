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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Search, MoreHorizontal, Building, School, Calendar, Ban } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";

// Mock Data
const TENANTS = [
  { id: 1, name: "Yayasan Pendidikan Skoolar Indonesia", schools: 3, plan: "Enterprise", status: "Active", expiry: "2025-12-31", contact: "H. Abdullah" },
  { id: 2, name: "Yayasan Bina Insani", schools: 2, plan: "Pro", status: "Active", expiry: "2024-10-15", contact: "Drs. M. Taufik" },
  { id: 3, name: "Yayasan Harapan Bangsa", schools: 5, plan: "Enterprise", status: "Active", expiry: "2025-06-20", contact: "Ibu Siti Aminah" },
  { id: 4, name: "Yayasan Al-Azhar Mandiri", schools: 1, plan: "Basic", status: "Suspended", expiry: "2024-01-01", contact: "Bpk. Rahmat" },
];

export default function ManajemenTenantPage() {
  const [tenants, setTenants] = useState(TENANTS);
  const [search, setSearch] = useState("");

  const filteredTenants = tenants.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase()) || 
    t.contact.toLowerCase().includes(search.toLowerCase())
  );

  const handleStatusToggle = (id: number) => {
    setTenants(tenants.map(t => t.id === id ? { ...t, status: t.status === 'Active' ? 'Suspended' : 'Active' } : t));
    const tenant = tenants.find(t => t.id === id);
    toast.success(tenant?.status === 'Active' ? `Tenant ${tenant.name} berhasil dinonaktifkan` : `Tenant ${tenant?.name} berhasil diaktifkan kembali`);
  };

  const handleExtend = (id: number) => {
      toast.success("Masa aktif tenant berhasil diperpanjang 1 tahun.");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/super-admin"
        items={[{ label: "Manajemen Tenant" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Manajemen Tenant</h1>
        <p className="text-muted-foreground">
          Kelola data yayasan, status langganan, dan akses sistem.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                placeholder="Cari yayasan atau kontak..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8"
            />
        </div>
        <Button>
            <Building className="mr-2 h-4 w-4" /> Registrasi Yayasan Baru
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nama Yayasan</TableHead>
                        <TableHead>Paket Langganan</TableHead>
                        <TableHead>Total Unit</TableHead>
                        <TableHead>Masa Aktif</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredTenants.map((tenant) => (
                        <TableRow key={tenant.id}>
                            <TableCell>
                                <div className="font-medium">{tenant.name}</div>
                                <div className="text-xs text-muted-foreground">Kontak: {tenant.contact}</div>
                            </TableCell>
                            <TableCell>
                                <Badge variant="outline" className={
                                    tenant.plan === 'Enterprise' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                                    tenant.plan === 'Pro' ? 'bg-blue-50 text-blue-700 border-blue-200' : ''
                                }>
                                    {tenant.plan}
                                </Badge>
                            </TableCell>
                             <TableCell>
                                <div className="flex items-center gap-1">
                                    <School className="w-4 h-4 text-muted-foreground" />
                                    {tenant.schools} Unit
                                </div>
                            </TableCell>
                            <TableCell className="text-sm">
                                {tenant.expiry}
                            </TableCell>
                            <TableCell>
                                <Badge variant={tenant.status === 'Active' ? 'default' : 'destructive'} className={tenant.status === 'Active' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}>
                                    {tenant.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">Open menu</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Aksi Tenant</DropdownMenuLabel>
                                        <DropdownMenuItem onClick={() => handleExtend(tenant.id)}>
                                            <Calendar className="mr-2 h-4 w-4" /> Perpanjang Langganan
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => handleStatusToggle(tenant.id)} className="text-rose-600">
                                            <Ban className="mr-2 h-4 w-4" /> {tenant.status === 'Active' ? 'Nonaktifkan' : 'Aktifkan'}
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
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

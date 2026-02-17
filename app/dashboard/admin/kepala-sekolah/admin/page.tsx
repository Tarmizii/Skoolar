"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, MoreHorizontal, Shield, KeyRound, Ban } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

// Mock Data
const ADMINS = [
  { id: 1, name: "Admin TU", email: "admin.tu@skoolar.id", role: "Tata Usaha", status: "Active", lastLogin: "2024-02-17 08:30" },
  { id: 2, name: "Bendahara Sekolah", email: "bendahara@skoolar.id", role: "Bendahara", status: "Active", lastLogin: "2024-02-17 09:15" },
  { id: 3, name: "Admin Sarpras", email: "sarpras@skoolar.id", role: "Sarana Prasarana", status: "Active", lastLogin: "2024-02-16 16:00" },
  { id: 4, name: "Admin Kurikulum", email: "kurikulum@skoolar.id", role: "Kurikulum", status: "Active", lastLogin: "2024-02-17 07:45" },
  { id: 5, name: "Admin Kesiswaan", email: "kesiswaan@skoolar.id", role: "Kesiswaan", status: "Inactive", lastLogin: "2024-02-10 14:20" },
  { id: 6, name: "Guru BK", email: "guru.bk@skoolar.id", role: "Bimbingan Konseling", status: "Active", lastLogin: "2024-02-17 10:00" },
];

export default function ManajemenAdminPage() {
  const [admins, setAdmins] = useState(ADMINS);
  const [search, setSearch] = useState("");

  const filteredAdmins = admins.filter(a => 
    a.name.toLowerCase().includes(search.toLowerCase()) || 
    a.role.toLowerCase().includes(search.toLowerCase())
  );

  const handleResetPassword = (name: string) => {
    toast.success(`Link reset password dikirim ke email ${name}`);
  };

  const handleToggleStatus = (id: number) => {
    setAdmins(admins.map(a => a.id === id ? { ...a, status: a.status === 'Active' ? 'Inactive' : 'Active' } : a));
    toast.success("Status akun berhasil diperbarui");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kepala-sekolah"
        items={[{ label: "Manajemen Admin" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Manajemen Admin</h1>
        <p className="text-muted-foreground">
          Kelola akun dan akses untuk administrator sekolah.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                placeholder="Cari admin..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8"
            />
        </div>
        <Button>
            <Shield className="mr-2 h-4 w-4" /> Tambah Admin Baru
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nama</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Terakhir Login</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredAdmins.map((admin) => (
                        <TableRow key={admin.id}>
                            <TableCell>
                                <div className="font-medium">{admin.name}</div>
                                <div className="text-xs text-muted-foreground">{admin.email}</div>
                            </TableCell>
                            <TableCell>
                                <Badge variant="outline">{admin.role}</Badge>
                            </TableCell>
                            <TableCell>
                                <Badge variant={admin.status === 'Active' ? 'default' : 'secondary'} className={admin.status === 'Active' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}>
                                    {admin.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground text-sm">{admin.lastLogin}</TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">Open menu</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Aksi Akun</DropdownMenuLabel>
                                        <DropdownMenuItem onClick={() => handleResetPassword(admin.name)}>
                                            <KeyRound className="mr-2 h-4 w-4" /> Reset Password
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => handleToggleStatus(admin.id)} className={admin.status === 'Active' ? 'text-rose-600' : 'text-emerald-600'}>
                                            {admin.status === 'Active' ? (
                                                <>
                                                    <Ban className="mr-2 h-4 w-4" /> Nonaktifkan
                                                </>
                                            ) : (
                                                <>
                                                    <Shield className="mr-2 h-4 w-4" /> Aktifkan
                                                </>
                                            )}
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

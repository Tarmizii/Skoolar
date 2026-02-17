"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { ShieldAlert, Database, Lock, History, Download, RefreshCcw } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";

export default function MaintenanceSecurityPage() {
  const [loading, setLoading] = useState(false);

  const handleBackup = () => {
    setLoading(true);
    toast.info("Memulai proses backup database...");
    setTimeout(() => {
        setLoading(false);
        toast.success("Backup database berhasil diselesaikan. File tersimpan di Cloud Storage.");
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/super-admin"
        items={[{ label: "Maintenance & Security" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Maintenance & Security</h1>
        <p className="text-muted-foreground">
          Pusat kendali backup, update sistem, dan audit keamanan.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5 text-blue-500" />
                    Database Backup
                </CardTitle>
                <CardDescription>
                    Kelola backup data sistem secara manual atau terjadwal.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
                    <div>
                        <div className="font-semibold">Last Backup</div>
                        <div className="text-sm text-muted-foreground">2024-02-17 03:00:00 (Auto)</div>
                    </div>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">Success</Badge>
                </div>
                <div className="flex gap-3">
                    <Button onClick={handleBackup} disabled={loading} className="flex-1">
                        {loading ? <RefreshCcw className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
                        Backup Sekarang
                    </Button>
                    <Button variant="outline" className="flex-1">
                        <History className="w-4 h-4 mr-2" /> Riwayat Backup
                    </Button>
                </div>
            </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
             <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-amber-500" />
                    Security Audit
                </CardTitle>
                <CardDescription>
                    Log aktivitas mencurigakan dan upaya login gagal.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                     <div className="flex items-center justify-between border-b pb-3">
                        <div className="flex items-center gap-3">
                            <Lock className="w-4 h-4 text-rose-500" />
                            <div>
                                <div className="text-sm font-medium">Failed Login Attempt</div>
                                <div className="text-xs text-muted-foreground">IP: 192.168.1.105 - User: admin.sekolah</div>
                            </div>
                        </div>
                        <span className="text-xs text-muted-foreground">2 mins ago</span>
                    </div>
                    <div className="flex items-center justify-between border-b pb-3">
                        <div className="flex items-center gap-3">
                            <ShieldAlert className="w-4 h-4 text-amber-500" />
                            <div>
                                <div className="text-sm font-medium">Suspicious file upload blocked</div>
                                <div className="text-xs text-muted-foreground">Type: .exe - User: siswa.001</div>
                            </div>
                        </div>
                        <span className="text-xs text-muted-foreground">1 hour ago</span>
                    </div>
                     <Button variant="link" className="w-full text-blue-600">
                        Lihat Semua Log Keamanan
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>System Updates</CardTitle>
            <CardDescription>Status versi aplikasi dan patch keamanan.</CardDescription>
        </CardHeader>
        <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Version</TableHead>
                        <TableHead>Release Date</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Changes</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell className="font-mono">v2.4.0</TableCell>
                        <TableCell>2024-02-15</TableCell>
                        <TableCell><Badge>Feature</Badge></TableCell>
                        <TableCell><Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">Current</Badge></TableCell>
                        <TableCell className="text-sm text-muted-foreground">Added Super Admin Module, Dashboard improvements</TableCell>
                    </TableRow>
                    <TableRow className="opacity-60">
                         <TableCell className="font-mono">v2.3.5</TableCell>
                        <TableCell>2024-02-01</TableCell>
                        <TableCell><Badge variant="secondary">Patch</Badge></TableCell>
                         <TableCell><Badge variant="outline">Installed</Badge></TableCell>
                        <TableCell className="text-sm text-muted-foreground">Security fix for file upload vulnerability</TableCell>
                    </TableRow>
                     <TableRow className="opacity-60">
                         <TableCell className="font-mono">v2.3.0</TableCell>
                        <TableCell>2024-01-20</TableCell>
                        <TableCell><Badge>Feature</Badge></TableCell>
                         <TableCell><Badge variant="outline">Installed</Badge></TableCell>
                        <TableCell className="text-sm text-muted-foreground">Released Owner Module</TableCell>
                    </TableRow>
                </TableBody>
             </Table>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Activity,
  User,
  FileText,
  DollarSign,
  AlertCircle,
  LogIn,
  LogOut,
  Database,
  CheckCircle2,
} from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";

// Mock Data for Activity Log
const INITIAL_LOGS = [
  { id: 1, user: "Admin TU", action: "Input Data Siswa Baru", module: "Kesiswaan", time: "Baru saja", type: "create" },
  { id: 2, user: "Bendahara", action: "Verifikasi Pembayaran SPP", module: "Keuangan", time: "2 menit yang lalu", type: "update" },
  { id: 3, user: "Guru BK", action: "Menambahkan Jadwal Konseling", module: "BK", time: "5 menit yang lalu", type: "create" },
  { id: 4, user: "Pak Budi (Guru)", action: "Upload Nilai Ujian Matematika", module: "Akademik", time: "10 menit yang lalu", type: "upload" },
  { id: 5, user: "Admin Sarpras", action: "Laporan Kerusakan Aset", module: "Sarpras", time: "15 menit yang lalu", type: "alert" },
  { id: 6, user: "Siti Aminah (Siswa)", action: "Login ke Portal Siswa", module: "Auth", time: "20 menit yang lalu", type: "login" },
];

export default function MonitoringAktivitasPage() {
  const [logs, setLogs] = useState(INITIAL_LOGS);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        user: ["Admin TU", "Bendahara", "Guru Mapel", "Siswa"][Math.floor(Math.random() * 4)],
        action: ["Login System", "Update Data", "Generate Laporan", "Logout"][Math.floor(Math.random() * 4)],
        module: ["System", "Akademik", "Keuangan", "Sarpras"][Math.floor(Math.random() * 4)],
        time: "Baru saja",
        type: ["login", "update", "create", "alert"][Math.floor(Math.random() * 4)],
      };
      setLogs((prev) => [newLog, ...prev].slice(0, 20)); // Keep last 20 logs
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case "login": return <LogIn className="w-4 h-4 text-blue-500" />;
      case "logout": return <LogOut className="w-4 h-4 text-gray-500" />;
      case "create": return <Database className="w-4 h-4 text-emerald-500" />;
      case "update": return <FileText className="w-4 h-4 text-amber-500" />;
      case "upload": return <FileText className="w-4 h-4 text-purple-500" />;
      case "alert": return <AlertCircle className="w-4 h-4 text-rose-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kepala-sekolah"
        items={[{ label: "Monitoring Aktivitas Sistem" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Audit Log & Aktivitas</h1>
        <p className="text-muted-foreground">
          Pantau aktivitas pengguna dan kesehatan sistem secara real-time.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
            <CardHeader>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                         <CardTitle>Live Activity Feed</CardTitle>
                    </div>
                     <Badge variant="outline">Real-time update</Badge>
                </div>
                <CardDescription>Log aktivitas terbaru di seluruh modul.</CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[500px] pr-4">
                    <div className="space-y-4">
                        {logs.map((log) => (
                            <div key={log.id} className="flex items-start gap-4 p-3 border rounded-lg bg-card transition-all hover:bg-muted/30">
                                <div className="mt-1 bg-secondary p-2 rounded-full">
                                    {getIcon(log.type)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <span className="font-semibold text-sm">{log.user}</span>
                                        <span className="text-xs text-muted-foreground">{log.time}</span>
                                    </div>
                                    <p className="text-sm text-foreground mt-0.5">{log.action}</p>
                                    <div className="mt-1">
                                        <Badge variant="secondary" className="text-[10px] h-5 px-1.5 font-normal">
                                            {log.module}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">System Health</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Database</span>
                        <div className="flex items-center text-emerald-600 text-sm font-medium">
                            <CheckCircle2 className="w-4 h-4 mr-1" /> Online
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">API Server</span>
                        <div className="flex items-center text-emerald-600 text-sm font-medium">
                            <CheckCircle2 className="w-4 h-4 mr-1" /> 99.9% Uptime
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Storage</span>
                        <div className="flex items-center text-blue-600 text-sm font-medium">
                            <Database className="w-4 h-4 mr-1" /> 45% Used
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-base">User Online</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold mb-2">124</div>
                    <p className="text-xs text-muted-foreground">Pengguna aktif saat ini</p>
                    <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-xs">
                            <span>Siswa</span>
                            <span className="font-medium">85</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-1.5">
                            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '70%' }}></div>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span>Guru</span>
                            <span className="font-medium">32</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-1.5">
                            <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '25%' }}></div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

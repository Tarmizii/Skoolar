"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Building, 
  School, 
  Users, 
  Server, 
  ShieldCheck, 
  AlertTriangle,
  RotateCcw,
  Zap,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function SuperAdminDashboard() {
  const handleSystemAction = (action: string) => {
    toast.info(`Memproses: ${action}...`);
    setTimeout(() => {
        toast.success(`${action} berhasil dijalankan.`);
    }, 2000);
  };

  const systemStats = [
    {
      title: "Total Tenant",
      value: "12",
      description: "Yayasan Aktif",
      icon: Building,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Total Sekolah",
      value: "35",
      description: "Unit Pendidikan",
      icon: School,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      title: "User Aktif",
      value: "12,450",
      description: "Guru, Siswa, Staff",
      icon: Users,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Server Uptime",
      value: "99.98%",
      description: "30 Hari Terakhir",
      icon: Server,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Super Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Panel kontrol pusat untuk monitoring dan manajemen sistem global.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {systemStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-full ${stat.bg}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
            <CardHeader>
                <CardTitle>Status Kesehatan Server</CardTitle>
                <CardDescription>Metrics realtime performa infrastruktur.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-6 md:grid-cols-3">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2"><Activity className="w-4 h-4 text-blue-500"/> CPU Usage</span>
                            <span className="font-bold text-blue-600">42%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 w-[42%]" />
                        </div>
                    </div>
                    <div className="space-y-2">
                         <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500"/> Memory</span>
                            <span className="font-bold text-amber-600">65%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500 w-[65%]" />
                        </div>
                    </div>
                    <div className="space-y-2">
                         <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2"><Server className="w-4 h-4 text-emerald-500"/> Storage</span>
                            <span className="font-bold text-emerald-600">28%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 w-[28%]" />
                        </div>
                    </div>
                </div>
                <div className="mt-6 border rounded-lg p-4 bg-muted/50">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                        System Status: Operational
                    </h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex justify-between border-b pb-2">
                            <span>Database Cluster</span>
                            <Badge variant="outline" className="text-emerald-600 bg-emerald-50 border-emerald-200">Healthy</Badge>
                        </div>
                         <div className="flex justify-between border-b pb-2">
                            <span>API Gateway</span>
                            <Badge variant="outline" className="text-emerald-600 bg-emerald-50 border-emerald-200">Healthy</Badge>
                        </div>
                         <div className="flex justify-between pt-1">
                            <span>Backup Service</span>
                            <Badge variant="outline" className="text-blue-600 bg-blue-50 border-blue-200">Running</Badge>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Kontrol darurat dan maintenance.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => handleSystemAction('Clear System Cache')}>
                    <RotateCcw className="mr-2 h-4 w-4" /> Clear System Cache
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => handleSystemAction('Restart API Services')}>
                    <RotateCcw className="mr-2 h-4 w-4" /> Restart API Services
                </Button>
                <Button variant="outline" className="w-full justify-start border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700" onClick={() => handleSystemAction('Maintenance Mode')}>
                    <AlertTriangle className="mr-2 h-4 w-4" /> Enable Maintenance Mode
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

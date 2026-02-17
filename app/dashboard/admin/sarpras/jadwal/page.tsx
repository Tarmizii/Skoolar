"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

// Mock Data
const INITIAL_SCHEDULE = [
  { id: 1, task: "Servis AC Ruang Guru", date: "2024-02-20", status: "Pending", tech: "CV Sejuk Abadi" },
  { id: 2, task: "Pembersihan Proyektor Lab", date: "2024-02-22", status: "Scheduled", tech: "Internal IT" },
  { id: 3, task: "Pengecekan Instalasi Listrik", date: "2024-02-25", status: "Pending", tech: "PLN" },
  { id: 4, task: "Perbaikan Bangku Kelas X", date: "2024-02-18", status: "Completed", tech: "Tukang Sekolah" },
];

export default function JadwalPage() {
  const [schedules, setSchedules] = useState(INITIAL_SCHEDULE);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTask, setNewTask] = useState({ task: "", date: "", tech: "" });

  const handleAddTask = () => {
    const id = schedules.length + 1;
    const task = { ...newTask, id, status: "Pending" };
    setSchedules([...schedules, task]);
    setIsDialogOpen(false);
    toast.success("Jadwal pemeliharaan ditambahkan");
    setNewTask({ task: "", date: "", tech: "" });
  };

  const handleComplete = (id: number) => {
    setSchedules(schedules.map(s => s.id === id ? { ...s, status: "Completed" } : s));
    toast.success("Tugas ditandai selesai");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/sarpras"
        items={[{ label: "Jadwal Pemeliharaan" }]}
      />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Jadwal Pemeliharaan</h1>
                <p className="text-muted-foreground">
                Agenda perawatan rutin dan perbaikan fasilitas sekolah.
                </p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button><CalendarIcon className="mr-2 h-4 w-4"/> Buat Jadwal</Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Buat Jadwal Pemeliharaan</DialogTitle>
                        <DialogDescription>Tambahkan agenda maintenance baru.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>Nama Kegiatan</Label>
                            <Input 
                                value={newTask.task}
                                onChange={(e) => setNewTask({...newTask, task: e.target.value})}
                                placeholder="Contoh: Servis AC Berkala"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Tanggal Pelaksanaan</Label>
                            <Input 
                                type="date"
                                value={newTask.date}
                                onChange={(e) => setNewTask({...newTask, date: e.target.value})}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Teknisi / Petugas</Label>
                            <Input 
                                value={newTask.tech}
                                onChange={(e) => setNewTask({...newTask, tech: e.target.value})}
                                placeholder="Nama Teknisi atau Vendor"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                        <Button onClick={handleAddTask}>Simpan</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Agenda Akan Datang</CardTitle>
                <CardDescription>Jadwal maintenance yang belum terlaksana.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {schedules.filter(s => s.status !== 'Completed').map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
                            <div className="flex items-start gap-4">
                                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary font-bold">
                                    <span className="text-sm">{new Date(item.date).getDate()}</span>
                                    <span className="text-[10px] uppercase">{new Date(item.date).toLocaleString('default', { month: 'short' })}</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold">{item.task}</h4>
                                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> Oleh: {item.tech}
                                    </p>
                                </div>
                            </div>
                            <Button size="sm" variant="outline" onClick={() => handleComplete(item.id)}>
                                Selesai
                            </Button>
                        </div>
                    ))}
                    {schedules.filter(s => s.status !== 'Completed').length === 0 && (
                        <p className="text-center text-muted-foreground py-8">Tidak ada agenda mendatang.</p>
                    )}
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Riwayat Pemeliharaan</CardTitle>
                <CardDescription>Daftar maintenance yang sudah selesai dikerjakan.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="space-y-4">
                    {schedules.filter(s => s.status === 'Completed').map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg bg-muted/30 opacity-75">
                            <div className="flex items-start gap-4">
                                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-muted text-muted-foreground font-bold grayscale">
                                    <span className="text-sm">{new Date(item.date).getDate()}</span>
                                    <span className="text-[10px] uppercase">{new Date(item.date).toLocaleString('default', { month: 'short' })}</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold line-through text-muted-foreground">{item.task}</h4>
                                    <p className="text-sm text-muted-foreground">Oleh: {item.tech}</p>
                                </div>
                            </div>
                            <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200">
                                <CheckCircle2 className="w-3 h-3 mr-1" /> Selesai
                            </Badge>
                        </div>
                    ))}
                 </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

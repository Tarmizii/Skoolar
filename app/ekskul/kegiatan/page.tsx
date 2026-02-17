"use client";

import { useState } from "react";
import {
  CalendarDays,
  MapPin,
  Clock,
  Plus,
  Pencil,
  Trash2,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogDescription
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function EkskulKegiatanPage() {
    const [activities, setActivities] = useState([
        { id: 1, name: "Pramuka", day: "Rabu", time: "15:00 - 17:00", location: "Lapangan Utama", mentor: "Budi Santoso", members: 42 },
        { id: 2, name: "Pramuka", day: "Jumat", time: "15:00 - 17:00", location: "Aula Sekolah", mentor: "Budi Santoso", members: 42 },
    ]);

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [newSchedule, setNewSchedule] = useState({ day: "", time: "", location: "" });

    const handleAddSchedule = () => {
        if (!newSchedule.day || !newSchedule.time || !newSchedule.location) {
            toast.error("Mohon lengkapi data jadwal.");
            return;
        }
        
        const newEntry = {
            id: activities.length + 1,
            name: "Pramuka",
            day: newSchedule.day,
            time: newSchedule.time,
            location: newSchedule.location,
            mentor: "Budi Santoso",
            members: 42
        };

        setActivities([...activities, newEntry]);
        setIsDialogOpen(false);
        setNewSchedule({ day: "", time: "", location: "" });
        toast.success("Jadwal Berhasil Ditambahkan");
    };

    const handleDelete = (id: number) => {
        setActivities(activities.filter(a => a.id !== id));
        toast.success("Jadwal Dihapus");
    };

    return (
        <div className="flex flex-col gap-6">
            <CustomBreadcrumb 
                homePath="/ekskul" 
                items={[
                    { label: "Kegiatan & Jadwal" }
                ]} 
            />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                    <h1 className="text-2xl font-bold tracking-tight">Kegiatan & Jadwal</h1>
                    <p className="text-sm text-muted-foreground">
                        Kelola data ekstrakurikuler dan jadwal pertemuan.
                    </p>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2">
                            <Plus className="size-4" /> Tambah Jadwal
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Jadwal Kegiatan</DialogTitle>
                            <DialogDescription>
                                Atur jadwal pertemuan baru untuk ekstrakurikuler Pramuka.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="day" className="text-right">Hari</Label>
                                <Select onValueChange={(v) => setNewSchedule({...newSchedule, day: v})}>
                                    <SelectTrigger className="col-span-3">
                                        <SelectValue placeholder="Pilih Hari" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Senin">Senin</SelectItem>
                                        <SelectItem value="Selasa">Selasa</SelectItem>
                                        <SelectItem value="Rabu">Rabu</SelectItem>
                                        <SelectItem value="Kamis">Kamis</SelectItem>
                                        <SelectItem value="Jumat">Jumat</SelectItem>
                                        <SelectItem value="Sabtu">Sabtu</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="time" className="text-right">Waktu</Label>
                                <Input 
                                    id="time" 
                                    placeholder="Contoh: 15:00 - 17:00" 
                                    className="col-span-3"
                                    value={newSchedule.time}
                                    onChange={(e) => setNewSchedule({...newSchedule, time: e.target.value})}
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="location" className="text-right">Lokasi</Label>
                                <Input 
                                    id="location" 
                                    placeholder="Contoh: Lapangan Utama" 
                                    className="col-span-3"
                                    value={newSchedule.location}
                                    onChange={(e) => setNewSchedule({...newSchedule, location: e.target.value})}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                            <Button onClick={handleAddSchedule}>Simpan</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* ── Info Card ────────────────────────────────────────────── */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="size-5 text-primary" /> Informasi Ekstrakurikuler
                    </CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-6">
                    <div>
                        <Label className="text-muted-foreground">Nama Kegiatan</Label>
                        <div className="font-semibold text-lg mt-1">Pramuka Wajib</div>
                    </div>
                    <div>
                        <Label className="text-muted-foreground">Pembina</Label>
                        <div className="font-semibold text-lg mt-1">Budi Santoso, S.Pd.</div>
                    </div>
                    <div>
                        <Label className="text-muted-foreground">Total Peserta</Label>
                        <div className="font-semibold text-lg mt-1">42 Siswa</div>
                    </div>
                </CardContent>
            </Card>

            {/* ── Schedule Table ──────────────────────────────────────── */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                         <CalendarDays className="size-5 text-primary" /> Daftar Jadwal
                    </CardTitle>
                    <CardDescription>Jadwal rutin kegiatan mingguan.</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[50px]">No</TableHead>
                                <TableHead>Hari</TableHead>
                                <TableHead>Waktu</TableHead>
                                <TableHead>Lokasi</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {activities.map((activity, idx) => (
                                <TableRow key={activity.id}>
                                    <TableCell className="text-center font-medium">{idx + 1}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{activity.day}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Clock className="size-3 text-muted-foreground" />
                                            {activity.time}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="size-3 text-muted-foreground" />
                                            {activity.location}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <Pencil className="size-4" />
                                            </Button>
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => handleDelete(activity.id)}
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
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

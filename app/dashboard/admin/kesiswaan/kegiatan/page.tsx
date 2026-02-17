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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin, Users, Plus, Pencil, Trash2, CheckCircle2 } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";

// Mock Data
const EXTRACURRICULARS = [
  { id: 1, name: "Pramuka", supervisor: "Pak Budi", members: 120, schedule: "Jumat, 15:00" },
  { id: 2, name: "Paskibra", supervisor: "Bu Siti", members: 45, schedule: "Sabtu, 08:00" },
  { id: 3, name: "Futsal", supervisor: "Pak Eko", members: 30, schedule: "Rabu, 16:00" },
  { id: 4, name: "Paduan Suara", supervisor: "Bu Ratna", members: 25, schedule: "Kamis, 15:30" },
  { id: 5, name: "English Club", supervisor: "Mr. John", members: 20, schedule: "Selasa, 14:00" },
];

const EVENTS = [
  { id: 1, name: "Class Meeting Semester Genap", date: "2024-06-15", organizer: "OSIS", status: "Approved" },
  { id: 2, name: "Pentas Seni Tahunan", date: "2024-08-20", organizer: "Panitia Pensi", status: "Pending" },
  { id: 3, name: "LDKS Calon Pengurus OSIS", date: "2024-09-10", organizer: "Kesiswaan", status: "Draft" },
];

export default function KegiatanPage() {
  const [ekskulList, setEkskulList] = useState(EXTRACURRICULARS);
  const [eventList, setEventList] = useState(EVENTS);
  const [isEkskulDialogOpen, setIsEkskulDialogOpen] = useState(false);
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const [newEkskul, setNewEkskul] = useState({ name: "", supervisor: "", schedule: "" });
  const [newEvent, setNewEvent] = useState({ name: "", date: "", organizer: "" });

  const handleAddEkskul = () => {
    const id = ekskulList.length + 1;
    const ekskul = { ...newEkskul, id, members: 0 };
    setEkskulList([...ekskulList, ekskul]);
    setIsEkskulDialogOpen(false);
    toast.success("Ekstrakurikuler berhasil ditambahkan");
    setNewEkskul({ name: "", supervisor: "", schedule: "" });
  };

  const handleAddEvent = () => {
    const id = eventList.length + 1;
    const event = { ...newEvent, id, status: "Draft" };
    setEventList([...eventList, event]);
    setIsEventDialogOpen(false);
    toast.success("Kegiatan berhasil dibuat");
    setNewEvent({ name: "", date: "", organizer: "" });
  };

  const handleApproveEvent = (id: number) => {
    setEventList(eventList.map(e => e.id === id ? { ...e, status: "Approved" } : e));
    toast.success("Kegiatan disetujui");
  };

  const handleDeleteEkskul = (id: number) => {
    setEkskulList(ekskulList.filter(e => e.id !== id));
    toast.success("Ekstrakurikuler dihapus");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kesiswaan"
        items={[{ label: "Kegiatan & Ekskul" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Kegiatan Kesiswaan</h1>
        <p className="text-muted-foreground">
          Kelola ekstrakurikuler dan acara sekolah.
        </p>
      </div>

      <Tabs defaultValue="ekskul" className="w-full">
        <TabsList>
            <TabsTrigger value="ekskul">Ekstrakurikuler</TabsTrigger>
            <TabsTrigger value="events">Agenda Kegiatan</TabsTrigger>
        </TabsList>

        {/* ── Ekskul Tab ──────────────────────────────────────────────── */}
        <TabsContent value="ekskul" className="mt-4 space-y-4">
            <div className="flex justify-between items-center">
                <Input placeholder="Cari ekstrakurikuler..." className="max-w-xs" />
                <Dialog open={isEkskulDialogOpen} onOpenChange={setIsEkskulDialogOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2 h-4 w-4"/> Tambah Ekskul</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Ekstrakurikuler</DialogTitle>
                            <DialogDescription>Daftarkan kegiatan ekstrakurikuler baru.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label>Nama Ekskul</Label>
                                <Input 
                                    value={newEkskul.name}
                                    onChange={(e) => setNewEkskul({...newEkskul, name: e.target.value})}
                                    placeholder="Contoh: Robotik"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Pembina</Label>
                                <Input 
                                    value={newEkskul.supervisor}
                                    onChange={(e) => setNewEkskul({...newEkskul, supervisor: e.target.value})}
                                    placeholder="Nama Guru Pembina"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Jadwal Latihan</Label>
                                <Input 
                                    value={newEkskul.schedule}
                                    onChange={(e) => setNewEkskul({...newEkskul, schedule: e.target.value})}
                                    placeholder="Hari & Jam"
                                />
                            </div>
                        </div>
                         <DialogFooter>
                            <Button variant="outline" onClick={() => setIsEkskulDialogOpen(false)}>Batal</Button>
                            <Button onClick={handleAddEkskul}>Simpan</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {ekskulList.map((ekskul) => (
                    <Card key={ekskul.id}>
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <CardTitle className="text-lg">{ekskul.name}</CardTitle>
                                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={() => handleDeleteEkskul(ekskul.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                            <CardDescription>Pembina: {ekskul.supervisor}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center text-sm text-muted-foreground mt-2">
                                <div className="flex items-center gap-1">
                                    <Users className="h-4 w-4" />
                                    <span>{ekskul.members} Anggota</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <CalendarDays className="h-4 w-4" />
                                    <span>{ekskul.schedule}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </TabsContent>

        {/* ── Events Tab ──────────────────────────────────────────────── */}
        <TabsContent value="events" className="mt-4 space-y-4">
             <div className="flex justify-between items-center">
                <Input placeholder="Cari kegiatan..." className="max-w-xs" />
                <Dialog open={isEventDialogOpen} onOpenChange={setIsEventDialogOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2 h-4 w-4"/> Buat Kegiatan</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Buat Agenda Kegiatan</DialogTitle>
                            <DialogDescription>Rencanakan acara sekolah baru.</DialogDescription>
                        </DialogHeader>
                         <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label>Nama Kegiatan</Label>
                                <Input 
                                    value={newEvent.name}
                                    onChange={(e) => setNewEvent({...newEvent, name: e.target.value})}
                                    placeholder="Contoh: Perpisahan Kelas XII"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Tanggal Pelaksanaan</Label>
                                <Input 
                                    type="date"
                                    value={newEvent.date}
                                    onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Penyelenggara</Label>
                                <Input 
                                    value={newEvent.organizer}
                                    onChange={(e) => setNewEvent({...newEvent, organizer: e.target.value})}
                                    placeholder="Contoh: OSIS / Panitia"
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsEventDialogOpen(false)}>Batal</Button>
                            <Button onClick={handleAddEvent}>Simpan</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="space-y-4">
                {eventList.map((event) => (
                    <Card key={event.id}>
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-start gap-4">
                                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary font-bold">
                                    <span className="text-sm">{new Date(event.date).getDate()}</span>
                                    <span className="text-[10px] uppercase">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold">{event.name}</h4>
                                    <p className="text-sm text-muted-foreground">Oleh: {event.organizer}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Badge variant={event.status === 'Approved' ? 'default' : 'secondary'} className={event.status === 'Approved' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}>
                                    {event.status}
                                </Badge>
                                {event.status !== 'Approved' && (
                                    <Button size="sm" variant="outline" onClick={() => handleApproveEvent(event.id)}>
                                        <CheckCircle2 className="mr-2 h-4 w-4" /> Approve
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

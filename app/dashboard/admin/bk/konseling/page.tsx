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
  CardFooter,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, MessageCircleHeart, Calendar, CheckCircle2, Clock } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";
import { format } from "date-fns";

// Mock Data
const COUNSELING_SESSIONS = [
  { id: 1, student: "Rina Wati (XII-IPA-2)", date: "2024-02-19", time: "09:00", type: "Karir", status: "Scheduled", notes: "Konsultasi pilihan universitas." },
  { id: 2, student: "Dimas Anggara (X-B)", date: "2024-02-19", time: "13:00", type: "Sosial", status: "Scheduled", notes: "Masalah adaptasi di kelas." },
  { id: 3, student: "Siti Aminah (XI-IPS-1)", date: "2024-02-20", time: "10:30", type: "Akademik", status: "Follow-up", notes: "Evaluasi nilai semester ganjil." },
  { id: 4, student: "Budi Santoso (XI-IPA-2)", date: "2024-02-15", time: "11:00", type: "Pribadi", status: "Done", notes: "Selesai dengan baik." },
];

export default function KonselingPage() {
  const [sessions, setSessions] = useState(COUNSELING_SESSIONS);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newSession, setNewSession] = useState({ student: "", date: "", time: "", type: "Pribadi", notes: "" });

  const handleAddSession = () => {
    const id = sessions.length + 1;
    const session = { ...newSession, id, status: "Scheduled" };
    setSessions([session, ...sessions]);
    setIsDialogOpen(false);
    toast.success("Jadwal konseling berhasil ditambahkan");
    setNewSession({ student: "", date: "", time: "", type: "Pribadi", notes: "" });
  };

  const updateStatus = (id: number, status: string) => {
    setSessions(sessions.map(s => s.id === id ? { ...s, status } : s));
    toast.success("Status konseling diperbarui");
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/bk"
        items={[{ label: "Konseling & Pembinaan" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Jadwal Konseling</h1>
        <p className="text-muted-foreground">
          Kelola sesi bimbingan dan konseling siswa.
        </p>
      </div>

       <div className="flex justify-end">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Buat Jadwal Baru
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Jadwal Konseling Baru</DialogTitle>
                        <DialogDescription>Tambahkan agenda pertemuan dengan siswa.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>Nama Siswa</Label>
                            <Input 
                                value={newSession.student}
                                onChange={(e) => setNewSession({...newSession, student: e.target.value})}
                                placeholder="Cari siswa..."
                            />
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Tanggal</Label>
                                <Input 
                                    type="date"
                                    value={newSession.date}
                                    onChange={(e) => setNewSession({...newSession, date: e.target.value})}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Jam</Label>
                                <Input 
                                    type="time"
                                    value={newSession.time}
                                    onChange={(e) => setNewSession({...newSession, time: e.target.value})}
                                />
                            </div>
                         </div>
                        <div className="grid gap-2">
                            <Label>Jenis Layanan</Label>
                            <Select value={newSession.type} onValueChange={(val) => setNewSession({...newSession, type: val})}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Pribadi">Bimbingan Pribadi</SelectItem>
                                    <SelectItem value="Sosial">Bimbingan Sosial</SelectItem>
                                    <SelectItem value="Akademik">Bimbingan Akademik</SelectItem>
                                    <SelectItem value="Karir">Bimbingan Karir</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label>Catatan Awal</Label>
                            <Textarea 
                                value={newSession.notes}
                                onChange={(e) => setNewSession({...newSession, notes: e.target.value})}
                                placeholder="Topik pembahasan..."
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                        <Button onClick={handleAddSession}>Simpan Jadwal</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sessions.map((session) => (
             <Card key={session.id} className="flex flex-col">
                <CardHeader>
                    <div className="flex justify-between items-start">
                         <Badge variant={
                            session.type === 'Karir' ? 'secondary' : 
                            session.type === 'Akademik' ? 'outline' : 'default'
                        }>
                            {session.type}
                        </Badge>
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${
                            session.status === 'Scheduled' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                            session.status === 'Done' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                            'bg-amber-50 text-amber-600 border-amber-200'
                        }`}>
                            {session.status}
                        </span>
                    </div>
                    <CardTitle className="mt-2 text-lg">{session.student}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                         <Calendar className="w-3 h-3" /> {new Date(session.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })} • {session.time}
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground italic">"{session.notes}"</p>
                </CardContent>
                <CardFooter className="pt-4 border-t flex justify-end gap-2">
                    {session.status !== 'Done' && (
                        <Button size="sm" variant="outline" onClick={() => updateStatus(session.id, 'Done')}>
                            <CheckCircle2 className="w-4 h-4 mr-1" /> Selesai
                        </Button>
                    )}
                     {session.status === 'Done' && (
                        <Button size="sm" variant="ghost" disabled>
                            Sesi Berakhir
                        </Button>
                    )}
                    {session.status !== 'Follow-up' && session.status !== 'Done' && (
                         <Button size="sm" variant="ghost" onClick={() => updateStatus(session.id, 'Follow-up')}>
                            <Clock className="w-4 h-4 mr-1" /> Perlu Follow-up
                        </Button>
                    )}
                </CardFooter>
            </Card>
        ))}
      </div>
    </div>
  );
}

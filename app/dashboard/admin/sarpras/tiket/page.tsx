"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { toast } from "sonner";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";

// Mock Data
const INITIAL_TICKETS = [
  { id: 1, title: "Kursi Patah di X-A", location: "Kelas X-A", priority: "High", status: "Open", reporter: "Pak Budi", date: "2024-02-17" },
  { id: 2, title: "Kran Air Bocor", location: "Toilet Guru", priority: "Medium", status: "In Progress", reporter: "Bu Siti", date: "2024-02-16" },
  { id: 3, title: "Lampu Kedap-kedip", location: "Perpustakaan", priority: "Low", status: "Resolved", reporter: "Pak Eko", date: "2024-02-15" },
  { id: 4, title: "Pintu Lemari Rusak", location: "Ruang BK", priority: "Low", status: "Open", reporter: "Bu Ratna", date: "2024-02-14" },
];

export default function TiketPage() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTicket, setNewTicket] = useState({ title: "", location: "", priority: "Medium", description: "" });

  const filteredTickets = tickets.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.location.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const handleCreateTicket = () => {
    const id = tickets.length + 1;
    const ticket = {
        id,
        title: newTicket.title,
        location: newTicket.location,
        priority: newTicket.priority,
        status: "Open",
        reporter: "Admin",
        date: new Date().toISOString().split('T')[0]
    };
    setTickets([ticket, ...tickets]);
    setIsDialogOpen(false);
    toast.success("Tiket laporan berhasil dibuat");
    setNewTicket({ title: "", location: "", priority: "Medium", description: "" });
  };

  const updateStatus = (id: number, newStatus: string) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: newStatus } : t));
    toast.success(`Status tiket #${id} diperbarui menjadi ${newStatus}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/sarpras"
        items={[{ label: "Tiket & Perbaikan" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Tiket Laporan</h1>
        <p className="text-muted-foreground">
          Kelola laporan kerusakan dan permintaan perbaikan fasilitas.
        </p>
      </div>

       <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full md:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari tiket..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
             <Filter className="w-4 h-4 text-muted-foreground" />
             <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Semua Status</SelectItem>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                </SelectContent>
             </Select>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button variant="destructive">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Buat Laporan
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                <DialogTitle>Buat Laporan Kerusakan</DialogTitle>
                <DialogDescription>
                    Laporkan kerusakan fasilitas atau aset sekolah.
                </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                    <Label>Judul Masalah</Label>
                    <Input
                    value={newTicket.title}
                    onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
                    placeholder="Contoh: AC Bocor"
                    />
                </div>
                <div className="grid gap-2">
                    <Label>Lokasi</Label>
                    <Input
                    value={newTicket.location}
                    onChange={(e) => setNewTicket({ ...newTicket, location: e.target.value })}
                    placeholder="Contoh: Ruang Guru"
                    />
                </div>
                <div className="grid gap-2">
                    <Label>Prioritas</Label>
                    <Select value={newTicket.priority} onValueChange={(val) => setNewTicket({ ...newTicket, priority: val })}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Low">Low (Rendah)</SelectItem>
                            <SelectItem value="Medium">Medium (Sedang)</SelectItem>
                            <SelectItem value="High">High (Darurat)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-2">
                    <Label>Deskripsi Masalah</Label>
                    <Textarea 
                         value={newTicket.description}
                         onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                         placeholder="Jelaskan detail kerusakan..."
                    />
                </div>
                </div>
                <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                <Button onClick={handleCreateTicket} variant="destructive">Kirim Laporan</Button>
                </DialogFooter>
            </DialogContent>
            </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTickets.map((ticket) => (
            <Card key={ticket.id} className="flex flex-col">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <Badge variant={ticket.priority === 'High' ? 'destructive' : ticket.priority === 'Medium' ? 'default' : 'secondary'}>
                            {ticket.priority} Priority
                        </Badge>
                        <Badge variant="outline" className={ticket.status === 'Resolved' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : ''}>
                             {ticket.status}
                        </Badge>
                    </div>
                    <CardTitle className="mt-2 text-lg">{ticket.title}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                         <span className="font-medium text-foreground">{ticket.location}</span> • {ticket.date}
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground">Pelapor: {ticket.reporter}</p>
                </CardContent>
                <CardFooter className="pt-4 border-t flex justify-end gap-2">
                    {ticket.status === 'Open' && (
                        <Button size="sm" onClick={() => updateStatus(ticket.id, 'In Progress')}>
                            Proses <Clock className="ml-2 h-3.5 w-3.5" />
                        </Button>
                    )}
                    {ticket.status === 'In Progress' && (
                        <Button size="sm" variant="default" className="bg-emerald-600 hover:bg-emerald-700" onClick={() => updateStatus(ticket.id, 'Resolved')}>
                            Selesai <CheckCircle2 className="ml-2 h-3.5 w-3.5" />
                        </Button>
                    )}
                    {ticket.status === 'Resolved' && (
                        <Button size="sm" variant="outline" disabled>
                            Teratasi
                        </Button>
                    )}
                </CardFooter>
            </Card>
        ))}
      </div>
    </div>
  );
}

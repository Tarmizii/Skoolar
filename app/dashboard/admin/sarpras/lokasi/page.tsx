"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Box, Users, ChevronRight } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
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
import { toast } from "sonner";

// Mock Data
const INITIAL_LOCATIONS = [
  { id: 1, name: "Lab Komputer 1", type: "Laboratorium", manager: "Pak Budi", assetsCount: 24, capacity: 40 },
  { id: 2, name: "Ruang Guru", type: "Kantor", manager: "Bu Siti", assetsCount: 15, capacity: 50 },
  { id: 3, name: "Kelas X-A", type: "Kelas", manager: "Wali Kelas X-A", assetsCount: 35, capacity: 36 },
  { id: 4, name: "Perpustakaan", type: "Fasilitas Umum", manager: "Bu Rina", assetsCount: 120, capacity: 100 },
  { id: 5, name: "Aula Utama", type: "Fasilitas Umum", manager: "Pak Joko", assetsCount: 8, capacity: 500 },
];

export default function LokasiPage() {
  const [locations, setLocations] = useState(INITIAL_LOCATIONS);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newLocation, setNewLocation] = useState({ name: "", type: "Kelas", manager: "", capacity: 30 });

  const handleAddLocation = () => {
    const id = locations.length + 1;
    const loc = { ...newLocation, id, assetsCount: 0 };
    setLocations([...locations, loc]);
    setIsDialogOpen(false);
    toast.success("Lokasi baru ditambahkan");
    setNewLocation({ name: "", type: "Kelas", manager: "", capacity: 30 });
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/sarpras"
        items={[{ label: "Lokasi Aset" }]}
      />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Lokasi & Ruangan</h1>
                <p className="text-muted-foreground">
                Daftar ruangan dan penanggung jawab aset di setiap lokasi.
                </p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button><MapPin className="mr-2 h-4 w-4"/> Tambah Lokasi</Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tambah Lokasi Baru</DialogTitle>
                        <DialogDescription>Tambahkan data ruangan atau fasilitas sekolah baru.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>Nama Ruangan</Label>
                            <Input 
                                value={newLocation.name}
                                onChange={(e) => setNewLocation({...newLocation, name: e.target.value})}
                                placeholder="Contoh: Lab Bahasa"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Tipe Ruangan</Label>
                            <Input 
                                value={newLocation.type}
                                onChange={(e) => setNewLocation({...newLocation, type: e.target.value})}
                                placeholder="Contoh: Laboratorium"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Penanggung Jawab</Label>
                            <Input 
                                value={newLocation.manager}
                                onChange={(e) => setNewLocation({...newLocation, manager: e.target.value})}
                                placeholder="Nama Staff/Guru"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Kapasitas Orang</Label>
                            <Input 
                                type="number"
                                value={newLocation.capacity}
                                onChange={(e) => setNewLocation({...newLocation, capacity: parseInt(e.target.value) || 0})}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                        <Button onClick={handleAddLocation}>Simpan</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {locations.map((loc) => (
            <Card key={loc.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                        <Badge variant="outline" className="mb-2">{loc.type}</Badge>
                        <Button variant="ghost" size="icon" className="h-6 w-6"><ChevronRight className="h-4 w-4 text-muted-foreground"/></Button>
                    </div>
                    <CardTitle className="text-lg">{loc.name}</CardTitle>
                    <CardDescription>PJ: {loc.manager}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center text-sm text-muted-foreground mt-2">
                        <div className="flex items-center gap-1">
                            <Box className="h-4 w-4" />
                            <span>{loc.assetsCount} Aset</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>Kapasitas {loc.capacity}</span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="pt-0">
                    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-2/3 rounded-full"/>
                    </div>
                </CardFooter>
            </Card>
        ))}
      </div>
    </div>
  );
}

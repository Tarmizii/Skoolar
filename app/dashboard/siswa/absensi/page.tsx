"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { MapPin, Camera, CheckCircle2, XCircle, Clock } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { id } from "date-fns/locale";

// Mock History Data
const ATTENDANCE_HISTORY = [
  { id: 1, date: "2024-02-16", checkIn: "06:45", checkOut: "14:05", status: "Hadir", location: "Gerbang Utama" },
  { id: 2, date: "2024-02-15", checkIn: "06:50", checkOut: "14:00", status: "Hadir", location: "Gerbang Utama" },
  { id: 3, date: "2024-02-14", checkIn: "-", checkOut: "-", status: "Sakit", location: "-" },
  { id: 4, date: "2024-02-13", checkIn: "06:55", checkOut: "14:10", status: "Hadir", location: "Gerbang Utama" },
];

export default function AbsensiPage() {
  const [isScanning, setIsScanning] = useState(false);
  const today = format(new Date(), "EEEE, d MMMM yyyy", { locale: id });

  const handleScan = () => {
    setIsScanning(true);
    // Simulate scan process
    setTimeout(() => {
        setIsScanning(false);
        toast.success("Presensi berhasil dicatat! (Simulasi)");
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/siswa"
        items={[{ label: "Presensi" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Presensi Kehadiran</h1>
        <p className="text-sm text-muted-foreground">
          Catat kehadiranmu setiap hari sekolah.
        </p>
      </div>

      <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4">
             <div className="bg-white/10 p-4 rounded-full backdrop-blur-sm">
                <MapPin className="w-8 h-8 text-white" />
             </div>
             <div>
                 <h2 className="text-lg font-semibold">{today}</h2>
                 <p className="text-blue-100 text-sm">SMK Negeri 1 Jakarta</p>
             </div>
             
             <div className="grid grid-cols-2 gap-8 w-full max-w-xs mt-2">
                <div className="text-center">
                    <div className="text-xs text-blue-200 mb-1">Jam Masuk</div>
                    <div className="text-2xl font-bold">06:45</div>
                </div>
                <div className="text-center">
                    <div className="text-xs text-blue-200 mb-1">Jam Pulang</div>
                    <div className="text-2xl font-bold">-</div>
                </div>
             </div>

             <Button 
                size="lg" 
                className="w-full max-w-xs mt-4 bg-white text-blue-700 hover:bg-blue-50 font-bold h-12 rounded-xl shadow-md"
                onClick={handleScan}
                disabled={isScanning}
             >
                {isScanning ? (
                    <>Sedang Memproses...</>
                ) : (
                    <>
                        <Camera className="mr-2 h-5 w-5" /> SCANT TIKET
                    </>
                )}
             </Button>
             <p className="text-xs text-blue-200">Pastikan Anda berada di area sekolah</p>
        </CardContent>
      </Card>

      <div>
        <h3 className="font-semibold mb-3 flex items-center gap-2">
            <HistoryIcon className="w-4 h-4" /> Riwayat Kehadiran
        </h3>
        <div className="space-y-3">
            {ATTENDANCE_HISTORY.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl border flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${
                            item.status === 'Hadir' ? 'bg-emerald-100 text-emerald-600' : 
                            item.status === 'Sakit' ? 'bg-amber-100 text-amber-600' : 'bg-rose-100 text-rose-600'
                        }`}>
                            {item.status === 'Hadir' && <CheckCircle2 className="w-5 h-5" />}
                            {item.status === 'Sakit' && <Clock className="w-5 h-5" />}
                            {item.status === 'Alpha' && <XCircle className="w-5 h-5" />}
                        </div>
                        <div>
                            <div className="font-semibold text-sm">{format(new Date(item.date), "dd MMM yyyy", { locale: id })}</div>
                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                                {item.status} • {item.location}
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                         <div className="text-xs font-mono font-medium text-gray-900">{item.checkIn}</div>
                         <div className="text-xs font-mono text-gray-500">{item.checkOut}</div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    
      <div className="h-10"></div>
    </div>
  );
}

function HistoryIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
            <path d="M12 7v5l4 2"/>
        </svg>
    )
}

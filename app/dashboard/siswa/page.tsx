"use client";

import { Badge } from "@/components/ui/badge";
import { 
  LogIn, 
  LogOut, 
  Clock, 
  BookOpen, 
  Bell, 
  User,
  MoreHorizontal,
  GraduationCap,
  CalendarDays,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { toast } from "sonner";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function SiswaDashboardPage() {
  const [mounted, setMounted] = useState(false);
  const time = new Date();
  const formattedDate = format(time, "EEEE, d MMMM yyyy", { locale: id });
  
  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  const handleAttendance = (type: 'in' | 'out') => {
    toast.success(`Berhasil melakukan presensi ${type === 'in' ? 'Masuk' : 'Pulang'}`);
  };

  if (!mounted) return null;

  const hour = new Date().getHours();
  let greeting = "";
  if (hour < 12) greeting = "Selamat Pagi";
  else if (hour < 15) greeting = "Selamat Siang";
  else if (hour < 18) greeting = "Selamat Sore";
  else greeting = "Selamat Malam";

  return (
    <div className="flex flex-col gap-6 pb-24 max-w-md mx-auto w-full">
      {/* ── Header Section ───────────────────────────────────────────── */}
      <div className="flex justify-between items-center px-2 pt-2">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm">{formattedDate}</p>
        </div>
        <div className="bg-white p-2.5 rounded-full shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer relative">
           <Bell className="w-5 h-5 text-slate-600" />
           <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </div>
      </div>

      {/* ── Bento Grid ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 px-1">
        
        {/* 1. Profile / Greeting Card (Full Width) */}
        <div className="col-span-2 bg-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
           <div className="relative z-10 flex justify-between items-center">
              <div>
                <p className="text-slate-300 text-sm font-medium mb-1">{greeting}</p>
                <h2 className="text-2xl font-bold tracking-tight mb-3">Tarmizi</h2>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-medium border border-white/5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Kelas XII IPA 1</span>
                </div>
              </div>
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                <User className="w-7 h-7 text-white/80" />
              </div>
           </div>
        </div>

        {/* 2. Attendance IN */}
        <div 
          onClick={() => handleAttendance('in')}
          className="bg-white rounded-3xl p-5 flex flex-col justify-between h-40 border border-slate-100 shadow-sm relative group cursor-pointer active:scale-95 transition-all"
        >
           <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-100 transition-colors">
             <LogIn className="w-6 h-6" />
           </div>
           <div>
             <h3 className="font-bold text-slate-900 text-base">Check In</h3>
             <p className="text-slate-500 text-xs mt-1">07:00 WIB</p>
           </div>
           <div className="absolute top-5 right-5">
             <CheckCircle2 className="w-5 h-5 text-emerald-500" />
           </div>
        </div>

        {/* 3. Attendance OUT */}
        <div 
          onClick={() => handleAttendance('out')}
          className="bg-white rounded-3xl p-5 flex flex-col justify-between h-40 border border-slate-100 shadow-sm relative group cursor-pointer active:scale-95 transition-all"
        >
           <div className="bg-rose-50 w-12 h-12 rounded-2xl flex items-center justify-center text-rose-600 group-hover:bg-rose-100 transition-colors">
             <LogOut className="w-6 h-6" />
           </div>
           <div>
             <h3 className="font-bold text-slate-900 text-base">Check Out</h3>
             <p className="text-slate-500 text-xs mt-1">--:-- WIB</p>
           </div>
        </div>

        {/* 4. Schedule Card (Full Width) */}
        <div className="col-span-2 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
           <div className="flex justify-between items-center mb-4">
             <div className="flex items-center gap-2.5">
               <div className="bg-blue-50 p-2 rounded-xl text-blue-600">
                 <Clock className="w-4 h-4" />
               </div>
               <span className="font-bold text-slate-800 text-sm">Jadwal Sekarang</span>
             </div>
             <Link href="/dashboard/siswa/jadwal" className="text-xs font-medium text-slate-400 hover:text-blue-600 transition-colors">
               Lihat Semua
             </Link>
           </div>

           <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="h-full w-1 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                 <h3 className="font-bold text-slate-900 text-sm">Matematika Wajib</h3>
                 <p className="text-slate-500 text-xs mb-3 mt-1">08:00 - 09:30 • Ruang 101</p>
                 <div className="flex gap-2">
                    <Badge variant="secondary" className="bg-white text-slate-700 shadow-sm border border-slate-100 text-[10px] hover:bg-slate-50">Pak Budi</Badge>
                    <Badge variant="outline" className="text-[10px] text-blue-600 border-blue-200 bg-blue-50">
                      Berlangsung
                    </Badge>
                 </div>
              </div>
           </div>
        </div>

        {/* 5. Next Class */}
        <div className="bg-amber-50 rounded-3xl p-5 flex flex-col justify-center gap-1 border border-amber-100">
           <span className="text-[10px] font-bold text-amber-600/70 uppercase tracking-wider">Selanjutnya</span>
           <h4 className="font-bold text-slate-800 leading-snug">Bhs. Indonesia</h4>
           <p className="text-xs text-amber-700/80 mt-1">09:45 WIB</p>
        </div>

        {/* 6. Tasks */}
        <div className="bg-indigo-50 rounded-3xl p-5 flex flex-col justify-center gap-1 border border-indigo-100 relative overflow-hidden">
           <div className="absolute -right-2 -top-2 w-12 h-12 bg-indigo-100 rounded-full blur-xl"></div>
           <span className="text-[10px] font-bold text-indigo-600/70 uppercase tracking-wider">Tugas</span>
           <h4 className="font-bold text-slate-800 leading-snug">Fisika (Bab 3)</h4>
           <p className="text-xs text-indigo-700/80 mt-1">2 Tugas Aktif</p>
        </div>

        {/* 7. Announcement */}
        <div className="col-span-2 bg-slate-900 rounded-3xl p-5 text-white relative overflow-hidden">
           <div className="flex items-start gap-3 relative z-10">
              <div className="bg-white/10 p-2.5 rounded-xl backdrop-blur-sm shrink-0">
                 <AlertCircle className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                 <div className="flex items-center gap-2 mb-1.5">
                    <Badge className="bg-yellow-400 text-slate-900 hover:bg-yellow-500 border-0 text-[10px] px-1.5 py-0">Penting</Badge>
                    <span className="text-[10px] text-slate-400">1 jam yang lalu</span>
                 </div>
                 <h3 className="font-bold text-sm leading-tight mb-1">Persiapan Ujian Tengah Semester</h3>
                 <p className="text-xs text-slate-400 line-clamp-1">Harap melunasi administrasi sebelum tgl 20.</p>
              </div>
           </div>
        </div>

        {/* 8. Menu Grid */}
        <div className="col-span-2 grid grid-cols-4 gap-2 mt-2">
            {[
                { icon: CalendarDays, label: "Jadwal", color: "text-slate-600", bg: "bg-slate-50" },
                { icon: BookOpen, label: "Materi", color: "text-slate-600", bg: "bg-slate-50" },
                { icon: User, label: "Profil", color: "text-slate-600", bg: "bg-slate-50" },
                { icon: MoreHorizontal, label: "Lainnya", color: "text-slate-600", bg: "bg-slate-50" },
            ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 group cursor-pointer">
                    <div className={`${item.bg} group-hover:bg-slate-100 p-4 rounded-2xl w-full aspect-square flex items-center justify-center transition-colors border border-slate-100`}>
                        <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                </div>
            ))}
        </div>

      </div>
    </div>
  );
}

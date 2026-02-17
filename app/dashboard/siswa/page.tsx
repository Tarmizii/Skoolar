"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { QrCode, LogIn, LogOut, Clock, Calendar, ChevronRight, BookOpen } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { toast } from "sonner";
import Link from "next/link";

export default function SiswaDashboardPage() {
  const time = new Date();
  const formattedDate = format(time, "EEEE, d MMMM yyyy", { locale: id });

  const handleAttendance = (type: 'in' | 'out') => {
    toast.success(`Berhasil melakukan presensi ${type === 'in' ? 'Masuk' : 'Pulang'}`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Greeting Card */}
      <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex justify-between items-start mb-4">
            <div>
                <h1 className="text-2xl font-bold mb-1">Halo, Tarmizi! 👋</h1>
                <p className="text-blue-100 text-sm">Semangat belajar hari ini!</p>
            </div>
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                 <Clock className="w-6 h-6 text-white" />
            </div>
        </div>
        <div className="flex items-center gap-2 text-blue-50 text-sm bg-blue-700/50 py-2 px-3 rounded-lg w-fit">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
        </div>
      </div>

      {/* Quick Attendance */}
      <Card>
        <CardHeader className="pb-3">
            <CardTitle className="text-base">Presensi Harian</CardTitle>
            <CardDescription className="text-xs">Jangan lupa absen ya!</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3">
            <Button 
                variant="outline" 
                className="h-20 flex flex-col gap-2 border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                onClick={() => handleAttendance('in')}
            >
                <LogIn className="w-6 h-6" />
                <span className="text-xs font-semibold">Masuk</span>
            </Button>
            <Button 
                variant="outline" 
                className="h-20 flex flex-col gap-2 border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700"
                onClick={() => handleAttendance('out')}
            >
                <LogOut className="w-6 h-6" />
                <span className="text-xs font-semibold">Pulang</span>
            </Button>
        </CardContent>
      </Card>

      {/* Next Class */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="font-semibold text-gray-800">Jadwal Hari Ini</h2>
            <Link href="/dashboard/siswa/jadwal" className="text-xs text-blue-600 font-medium">Lihat Semua</Link>
        </div>
        <div className="space-y-3">
            <div className="flex gap-4 items-center bg-white p-4 rounded-xl border shadow-sm relative overflow-hidden">
                <div className="w-1 absolute left-0 top-0 bottom-0 bg-blue-500"></div>
                <div className="bg-blue-100 p-3 rounded-full">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Matematika Wajib</h3>
                    <p className="text-xs text-gray-500">08:00 - 09:30 • Ruang 101</p>
                    <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-[10px] h-5">Pak Budi</Badge>
                        <Badge variant="outline" className="text-[10px] h-5 border-blue-200 text-blue-600 bg-blue-50">Sedang Berlangsung</Badge>
                    </div>
                </div>
            </div>

             <div className="flex gap-4 items-center bg-white p-4 rounded-xl border shadow-sm relative overflow-hidden opacity-70">
                <div className="w-1 absolute left-0 top-0 bottom-0 bg-gray-300"></div>
                <div className="bg-gray-100 p-3 rounded-full">
                    <BookOpen className="w-5 h-5 text-gray-500" />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Bahasa Indonesia</h3>
                    <p className="text-xs text-gray-500">09:45 - 11:15 • Ruang 101</p>
                     <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-[10px] h-5">Bu Ratna</Badge>
                        <Badge variant="outline" className="text-[10px] h-5">Akan Datang</Badge>
                    </div>
                </div>
            </div>
        </div>
      </div>

       {/* Announcements */}
       <div>
        <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="font-semibold text-gray-800">Pengumuman</h2>
        </div>
        <Card className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white border-0 shadow-md">
            <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 text-[10px]">PENTING</Badge>
                    <span className="text-xs text-purple-100">1 jam yang lalu</span>
                </div>
                <h3 className="font-bold text-sm mb-1">Persiapan Ujian Tengah Semester</h3>
                <p className="text-xs text-purple-100 line-clamp-2">
                    Diharapkan seluruh siswa melunasi administrasi sebelum tanggal 20 Februari 2024 untuk pengambilan kartu ujian.
                </p>
            </CardContent>
        </Card>
      </div>
    
    <div className="h-10"></div>
    </div>
  );
}

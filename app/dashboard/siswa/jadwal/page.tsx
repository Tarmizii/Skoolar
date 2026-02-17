"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { Calendar, Clock, MapPin, Search } from "lucide-react";
import { format, addDays } from "date-fns";
import { id } from "date-fns/locale";

const SCHEDULE = [
    { day: "Senin", classes: [
        { subject: "Upacara Bendera", time: "07:00 - 07:45", room: "Lapangan", teacher: "-" },
        { subject: "Matematika Wajib", time: "07:45 - 09:15", room: "Ruang 101", teacher: "Pak Budi" },
        { subject: "Bahasa Indonesia", time: "09:30 - 11:00", room: "Ruang 101", teacher: "Bu Ratna" },
        { subject: "Biologi", time: "11:15 - 12:45", room: "Lab Biologi", teacher: "Pak Asep" },
    ]},
    { day: "Selasa", classes: [
        { subject: "Fisika", time: "07:00 - 08:30", room: "Lab Fisika", teacher: "Bu Siti" },
        { subject: "Kimia", time: "08:45 - 10:15", room: "Ruang 101", teacher: "Pak Dedi" },
        { subject: "Sejarah", time: "10:30 - 12:00", room: "Ruang 101", teacher: "Bu Wati" },
    ]},
    { day: "Rabu", classes: [
        { subject: "Bahasa Inggris", time: "07:00 - 08:30", room: "Ruang 101", teacher: "Mr. John" },
        { subject: "Seni Budaya", time: "08:45 - 10:15", room: "Ruang Seni", teacher: "Pak Eko" },
        { subject: "PJOK", time: "10:30 - 12:00", room: "Lapangan", teacher: "Pak Ujang" },
    ]},
];

const ANNOUNCEMENTS = [
    { title: "Persiapan UTS", date: "2024-02-15", category: "Akademik", content: "Diharapkan seluruh siswa mempersiapkan diri untuk Ujian Tengah Semester yang akan dilaksanakan mulai tanggal 20 Februari 2024." },
    { title: "Libur Nasional", date: "2024-02-10", category: "Umum", content: "Hari Kamis, 8 Februari 2024 adalah hari libur nasional (Isra Mi'raj)." },
    { title: "Lomba Futsal Antar Kelas", date: "2024-02-05", category: "Kesiswaan", content: "Pendaftaran lomba futsal antar kelas dibuka mulai hari ini. Hubungi OSIS untuk pendaftaran." },
];

export default function JadwalPage() {
  const [selectedDay, setSelectedDay] = useState("Senin");

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/siswa"
        items={[{ label: "Jadwal" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Jadwal & Info</h1>
        <p className="text-sm text-muted-foreground">
          Jadwal pelajaran mingguan dan pengumuman sekolah.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="font-semibold text-lg flex items-center gap-2">
            <Calendar className="w-5 h-5" /> Jadwal Pelajaran
        </h2>
        
        {/* Day Selector */}
        <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
            {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'].map((day) => (
                <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                        selectedDay === day 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white border text-gray-600 hover:bg-gray-50'
                    }`}
                >
                    {day}
                </button>
            ))}
        </div>

        {/* Schedule List */}
        <div className="space-y-3">
             {SCHEDULE.find(d => d.day === selectedDay)?.classes.map((cls, index) => (
                <div key={index} className="bg-white p-4 rounded-xl border flex gap-4 shadow-sm relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-l-xl"></div>
                    <div className="flex flex-col items-center justify-center min-w-[60px] border-r pr-4">
                        <span className="text-xs font-bold text-gray-500">{cls.time.split(' - ')[0]}</span>
                        <div className="w-0.5 h-3 bg-gray-200 my-1"></div>
                        <span className="text-xs font-bold text-gray-500">{cls.time.split(' - ')[1]}</span>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">{cls.subject}</h3>
                        <div className="flex flex-col gap-1 mt-1">
                            <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                <MapPin className="w-3 h-3" /> {cls.room}
                            </div>
                            {cls.teacher !== '-' && (
                                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                    <Badge variant="secondary" className="text-[10px] h-4 px-1">{cls.teacher}</Badge>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
             )) || (
                 <div className="text-center py-8 text-gray-500 text-sm">
                     Tidak ada jadwal untuk hari ini.
                 </div>
             )}
        </div>
      </div>

       <div className="space-y-4 pt-4">
        <h2 className="font-semibold text-lg flex items-center gap-2">
            <Search className="w-5 h-5" /> Pengumuman Terkini
        </h2>
        
        <div className="space-y-3">
            {ANNOUNCEMENTS.map((item, index) => (
                <Card key={index}>
                    <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                             <Badge variant={item.category === 'Akademik' ? 'default' : 'secondary'}>{item.category}</Badge>
                             <span className="text-xs text-muted-foreground">{format(new Date(item.date), "d MMM", { locale: id })}</span>
                        </div>
                        <CardTitle className="text-base mt-2">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-600 line-clamp-3">
                            {item.content}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>

      <div className="h-10"></div>
    </div>
  );
}

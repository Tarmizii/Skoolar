"use client";

import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Clock,
  MoreVertical,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function TeacherDashboardPage() {
  return (
    <div className="grid gap-4 md:gap-8">
      {/* ── Welcome Banner ────────────────────────────────────────── */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">
          Selamat Datang, Pak Budi! 👋
        </h1>
        <p className="text-muted-foreground">
          Berikut adalah ringkasan aktivitas akademik Anda hari ini.
        </p>
      </div>

      {/* ── Quick Stats ───────────────────────────────────────────── */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Siswa Ajar
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground">
              4 Kelas Berbeda
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Jadwal Hari Ini
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6 Jam</div>
            <p className="text-xs text-muted-foreground">
              07:00 - 13:00 WIB
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tugas Menunggu
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Perlu diperiksa
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Agenda Rapat
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">
              Evaluasi Kurikulum
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ── Main Dashboard Content ────────────────────────────────── */}
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        
        {/* Today's Schedule */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Jadwal Mengajar Hari Ini</CardTitle>
              <CardDescription>
                Selasa, 12 Februari 2026
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/guru/jadwal">
                Lihat Semua
                <span className="sr-only">Lihat Semua Jadwal</span>
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
               {[
                  { time: "07:00 - 08:30", class: "X-MIPA-1", subject: "Matematika Wajib", status: "Selesai", variant: "bg-muted" },
                  { time: "08:30 - 10:00", class: "X-MIPA-2", subject: "Matematika Wajib", status: "Selesai", variant: "bg-muted" },
                  { time: "10:15 - 11:45", class: "XI-IPS-1", subject: "Matematika Peminatan", status: "Sedang Berlangsung", variant: "bg-emerald-50 border-emerald-200" },
                  { time: "12:30 - 14:00", class: "XI-IPS-2", subject: "Matematika Peminatan", status: "Akan Datang", variant: "bg-background" },
               ].map((item, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${item.variant}`}>
                     <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{item.subject}</p>
                        <p className="text-xs text-muted-foreground">{item.class} • {item.time}</p>
                     </div>
                     <Badge variant={item.status === "Selesai" ? "secondary" : item.status === "Sedang Berlangsung" ? "default" : "outline"}>
                        {item.status}
                     </Badge>
                  </div>
               ))}
            </div>
          </CardContent>
        </Card>

        {/* Gradebook Quick Access */}
        <Card>
          <CardHeader>
            <CardTitle>Input Nilai Terbaru</CardTitle>
            <CardDescription>
               Pintasan cepat ke Buku Nilai
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
             <div className="flex items-center gap-4">
                <Avatar className="hidden h-9 w-9 sm:flex">
                  <AvatarImage src="/avatars/01.png" alt="Avatar" />
                  <AvatarFallback className="bg-primary/10 text-primary">UH</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">Ulangan Harian 1</p>
                  <p className="text-xs text-muted-foreground">X-MIPA-1 • Sudah Dinilai</p>
                </div>
                <div className="ml-auto font-medium text-xs text-emerald-600">Complete</div>
             </div>
             <div className="flex items-center gap-4">
                <Avatar className="hidden h-9 w-9 sm:flex">
                  <AvatarImage src="/avatars/02.png" alt="Avatar" />
                  <AvatarFallback className="bg-amber-100 text-amber-700">T1</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">Tugas Kelompok</p>
                  <p className="text-xs text-muted-foreground">XI-IPS-1 • 5 Belum Dinilai</p>
                </div>
                <Button variant="ghost" size="icon" className="ml-auto h-8 w-8">
                   <MoreVertical className="h-3.5 w-3.5" />
                </Button>
             </div>
             <Button className="w-full mt-2" variant="outline" asChild>
                <Link href="/guru/buku-nilai">
                   Buka Buku Nilai
                </Link>
             </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

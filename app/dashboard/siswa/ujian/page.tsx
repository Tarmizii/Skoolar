"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { Timer, AlertCircle, CheckCircle2, ChevronRight, Play } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function UjianPage() {
  const [examToken, setExamToken] = useState("");
  const [examStatus, setExamStatus] = useState<'idle' | 'started'>('idle');

  const handleStartExam = () => {
    if (examToken !== "123456") {
        toast.error("Token ujian tidak valid!");
        return;
    }
    setExamStatus('started');
    toast.success("Ujian dimulai! Selamat mengerjakan.");
  };

  if (examStatus === 'started') {
      return (
          <div className="flex flex-col gap-4 h-[calc(100vh-80px)]">
              <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border sticky top-0 z-10">
                  <div>
                      <h2 className="font-bold text-sm">Ulangan Harian 1</h2>
                      <p className="text-xs text-muted-foreground">Matematika Wajib</p>
                  </div>
                  <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg font-mono font-bold">
                      <Timer className="w-4 h-4" />
                      <span>59:45</span>
                  </div>
              </div>

               <Card className="flex-1 overflow-y-auto">
                    <CardContent className="p-6 space-y-6">
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">Soal No. 1</h3>
                            <p className="text-gray-700">
                                Jika f(x) = 2x + 5 dan g(x) = x - 3, maka nilai dari (f o g)(2) adalah...
                            </p>
                            <div className="space-y-3">
                                {['A. 3', 'B. 5', 'C. 7', 'D. 9', 'E. 11'].map((option, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                                        <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-semibold text-gray-500">
                                            {String.fromCharCode(65 + i)}
                                        </div>
                                        <span className="text-sm">{option}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-3 pb-4">
                     <Button variant="outline">Sebelumnya</Button>
                     <Button>Selanjutnya <ChevronRight className="w-4 h-4 ml-1" /></Button>
                </div>
          </div>
      )
  }

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/siswa"
        items={[{ label: "Ujian CBT" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Ujian Sekolah</h1>
        <p className="text-sm text-muted-foreground">
          Daftar ujian yang tersedia dan riwayat nilai.
        </p>
      </div>

      <Card className="border-l-4 border-l-blue-500 bg-blue-50/50">
        <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
                <Timer className="w-4 h-4 text-blue-600" />
                Ujian Aktif
            </CardTitle>
            <CardDescription className="text-xs">
                Ujian yang sedang berlangsung saat ini.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="bg-white p-4 rounded-xl border shadow-sm">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold">Ulangan Harian 1</h3>
                    <Badge>Wajib</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">Matematika Wajib • Pak Budi</p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <span className="flex items-center gap-1"><Timer className="w-3 h-3"/> 60 Menit</span>
                    <span className="flex items-center gap-1"><AlertCircle className="w-3 h-3"/> 25 Soal</span>
                </div>
                
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="w-full">
                            <Play className="w-4 h-4 mr-2" /> Mulai Ujian
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Konfirmasi Mulai Ujian</DialogTitle>
                            <DialogDescription>
                                Masukkan token ujian yang diberikan oleh pengawas untuk memulai.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="token">Token Ujian</Label>
                                <Input 
                                    id="token" 
                                    placeholder="Contoh: 123456" 
                                    className="text-center text-lg tracking-widest font-mono uppercase"
                                    value={examToken}
                                    onChange={(e) => setExamToken(e.target.value)}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleStartExam}>Verifikasi Token</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </CardContent>
      </Card>

      <div>
        <h3 className="font-semibold mb-3">Akan Datang</h3>
        <Card>
            <CardContent className="p-4 flex items-center justify-between">
                <div>
                    <div className="font-semibold text-sm">Ujian Tengah Semester</div>
                    <div className="text-xs text-muted-foreground">Bahasa Inggris • 20 Feb 2024</div>
                </div>
                <Badge variant="outline">08:00</Badge>
            </CardContent>
        </Card>
      </div>

       <div>
        <h3 className="font-semibold mb-3">Selesai</h3>
        <Card className="opacity-75">
            <CardContent className="p-4 flex items-center justify-between">
                <div>
                    <div className="font-semibold text-sm">Kuis Aljabar Linear</div>
                    <div className="text-xs text-muted-foreground">Matematika • 10 Feb 2024</div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-emerald-600">85</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
            </CardContent>
        </Card>
      </div>

      <div className="h-10"></div>
    </div>
  );
}

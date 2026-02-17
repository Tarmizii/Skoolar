"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { TrendingUp, Award, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const GRADES = [
  { subject: "Matematika Wajib", kkm: 75, tugas: 85, uts: 80, uas: 88, final: 85, grade: "A" },
  { subject: "Bahasa Indonesia", kkm: 75, tugas: 90, uts: 88, uas: 92, final: 90, grade: "A" },
  { subject: "Bahasa Inggris", kkm: 75, tugas: 80, uts: 78, uas: 85, final: 82, grade: "B" },
  { subject: "Fisika", kkm: 70, tugas: 75, uts: 70, uas: 78, final: 75, grade: "B" },
  { subject: "Kimia", kkm: 70, tugas: 80, uts: 75, uas: 82, final: 79, grade: "B" },
  { subject: "Biologi", kkm: 70, tugas: 85, uts: 82, uas: 88, final: 85, grade: "A" },
];

export default function NilaiPage() {
  const gpa = 3.65;

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/siswa"
        items={[{ label: "Nilai & Rapor" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Nilai & Rapor</h1>
        <p className="text-sm text-muted-foreground">
          Pantau perkembangan akademikmu di sini.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                <div className="bg-white/20 p-2 rounded-full mb-2">
                    <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold">{gpa}</div>
                <div className="text-xs text-indigo-100">IPK Semester Ini</div>
            </CardContent>
        </Card>
         <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                <div className="bg-white/20 p-2 rounded-full mb-2">
                    <Award className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold">5</div>
                <div className="text-xs text-emerald-100">Peringkat Kelas</div>
            </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3 px-1">
             <h3 className="font-semibold text-gray-800">Transkrip Nilai</h3>
             <Badge variant="outline">Semester Ganjil 2023/2024</Badge>
        </div>

        <div className="space-y-3">
            {GRADES.map((item, index) => (
                <div key={index} className="bg-white p-4 rounded-xl border shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-900">{item.subject}</h4>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            item.grade === 'A' ? 'bg-emerald-100 text-emerald-600' :
                            item.grade === 'B' ? 'bg-blue-100 text-blue-600' :
                            'bg-yellow-100 text-yellow-600'
                        }`}>
                            {item.grade}
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded-lg">
                        <div>
                            <div className="font-medium text-gray-900">{item.tugas}</div>
                            <div>Tugas</div>
                        </div>
                         <div>
                            <div className="font-medium text-gray-900">{item.uts}</div>
                            <div>UTS</div>
                        </div>
                         <div>
                            <div className="font-medium text-gray-900">{item.uas}</div>
                            <div>UAS</div>
                        </div>
                         <div>
                            <div className="font-medium text-gray-900">{item.final}</div>
                            <div>Akhir</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                Unduh Laporan
            </CardTitle>
            <CardDescription className="text-xs">
                Unduh rapor hasil belajar dalam format PDF.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid gap-2">
                <Button variant="outline" className="justify-between">
                    <span className="text-xs">Rapor Semester Ganjil 2023/2024</span>
                    <Download className="w-4 h-4 text-muted-foreground" />
                </Button>
                <Button variant="outline" className="justify-between">
                    <span className="text-xs">Rapor Semester Genap 2022/2023</span>
                    <Download className="w-4 h-4 text-muted-foreground" />
                </Button>
            </div>
        </CardContent>
      </Card>

      <div className="h-10"></div>
    </div>
  );
}

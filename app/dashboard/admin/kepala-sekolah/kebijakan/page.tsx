"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { CheckCircle2, XCircle, Clock } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

// Mock Data
interface Policy {
  id: number;
  title: string;
  department: string;
  proposer: string;
  date: string;
  status: string;
  description: string;
}

const POLICIES: Policy[] = [
  { id: 1, title: "Revisi Kurikulum Muatan Lokal", department: "Kurikulum", proposer: "Budi Santoso", date: "2024-02-15", status: "Pending", description: "Penambahan jam pelajaran Bahasa Daerah di kelas X." },
  { id: 2, title: "Pengadaan 20 Unit Komputer Lab", department: "Sarpras", proposer: "Admin Sarpras", date: "2024-02-16", status: "Pending", description: "Upgrade fasilitas Lab Komputer 1." },
  { id: 3, title: "Jadwal Ujian Tengah Semester", department: "Kurikulum", proposer: "Wakasek Kurikulum", date: "2024-02-14", status: "Approved", description: "Jadwal fix untuk UTS Semester Genap." },
  { id: 4, title: "Proposal Lomba Futsal Antar Kelas", department: "Kesiswaan", proposer: "Ketua OSIS", date: "2024-02-12", status: "Rejected", description: "Anggaran terlalu besar, perlu revisi." },
];

export default function KebijakanPage() {
  const [policies, setPolicies] = useState<Policy[]>(POLICIES);
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [comment, setComment] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<"approve" | "reject">("approve");

  const openDialog = (policy: Policy, type: "approve" | "reject") => {
      setSelectedPolicy(policy);
      setActionType(type);
      setIsDialogOpen(true);
      setComment("");
  };

  const handleAction = () => {
    if (!selectedPolicy) return;

    const newStatus = actionType === "approve" ? "Approved" : "Rejected";
    setPolicies(policies.map(p => p.id === selectedPolicy.id ? { ...p, status: newStatus } : p));
    toast.success(`Kebijakan ${actionType === "approve" ? "disetujui" : "ditolak"}`);
    setIsDialogOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/kepala-sekolah"
        items={[{ label: "Persetujuan Kebijakan" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Persetujuan Kebijakan</h1>
        <p className="text-muted-foreground">
          Tinjau dan setujui usulan kebijakan operasional dan anggaran.
        </p>
      </div>

       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {actionType === 'approve' ? 'Setujui Pengajuan' : 'Tolak Pengajuan'}
                    </DialogTitle>
                    <DialogDescription>
                        Berikan catatan tambahan untuk keputusan ini.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <Textarea 
                        placeholder="Tulis catatan (opsional)..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                    <Button 
                        variant={actionType === 'reject' ? 'destructive' : 'default'}
                        className={actionType === 'approve' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
                        onClick={handleAction}
                    >
                        Konfirmasi
                    </Button>
                </DialogFooter>
            </DialogContent>
       </Dialog>

      <div className="grid gap-4">
        {policies.map((policy) => (
            <Card key={policy.id} className="relative overflow-hidden">
                <div className={`absolute left-0 top-0 w-1 h-full ${
                    policy.status === 'Approved' ? 'bg-emerald-500' :
                    policy.status === 'Rejected' ? 'bg-rose-500' : 'bg-amber-500'
                }`} />
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <Badge variant="outline">{policy.department}</Badge>
                                <span className="text-xs text-muted-foreground">{policy.date}</span>
                            </div>
                            <CardTitle className="text-lg">{policy.title}</CardTitle>
                            <CardDescription>Pengusul: {policy.proposer}</CardDescription>
                        </div>
                        <Badge variant={
                            policy.status === 'Approved' ? 'default' : 
                            policy.status === 'Rejected' ? 'destructive' : 'secondary'
                        } className={policy.status === 'Approved' ? 'bg-emerald-600' : ''}>
                            {policy.status}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-foreground mb-4 bg-muted/50 p-3 rounded-md">
                        &quot;{policy.description}&quot;
                    </p>
                    
                    {policy.status === 'Pending' && (
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" className="text-rose-600 hover:text-rose-700 hover:bg-rose-50" onClick={() => openDialog(policy, 'reject')}>
                                <XCircle className="w-4 h-4 mr-2" /> Tolak
                            </Button>
                            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => openDialog(policy, 'approve')}>
                                <CheckCircle2 className="w-4 h-4 mr-2" /> Setujui
                            </Button>
                        </div>
                    )}
                    {policy.status !== 'Pending' && (
                        <div className="flex justify-end items-center text-sm text-muted-foreground opacity-70">
                            <Clock className="w-4 h-4 mr-1" /> Keputusan diambil
                        </div>
                    )}
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}

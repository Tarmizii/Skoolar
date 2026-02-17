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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { Eye, CheckCircle2, XCircle, Image as ImageIcon } from "lucide-react";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { toast } from "sonner";

// Mock Data
const PAYMENTS = [
  { id: 1, student: "Dewi Sartika (XI-IPA-2)", bill: "SPP Februari 2024", amount: 500000, date: "2024-02-17 09:15", status: "Pending", proof: "bank_transfer_1.jpg" },
  { id: 2, student: "Andi Saputra (X-B)", bill: "Uang Gedung (Cicilan 1)", amount: 1500000, date: "2024-02-16 14:30", status: "Pending", proof: "atm_receipt.jpg" },
  { id: 3, student: "Budi Santoso (X-A)", bill: "SPP Januari 2024", amount: 500000, date: "2024-02-15 10:00", status: "Approved", proof: "mbanking.jpg" },
];

export default function VerifikasiPembayaranPage() {
  const [payments, setPayments] = useState(PAYMENTS);
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleVerify = (id: number, status: string) => {
    setPayments(payments.map(p => p.id === id ? { ...p, status } : p));
    toast.success(`Pembayaran ${status === 'Approved' ? 'diterima' : 'ditolak'}`);
    setIsDialogOpen(false);
  };

  const openVerificationDialog = (payment: any) => {
      setSelectedPayment(payment);
      setIsDialogOpen(true);
  }

  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/admin/bendahara"
        items={[{ label: "Verifikasi Pembayaran" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Verifikasi Pembayaran</h1>
        <p className="text-muted-foreground">
          Konfirmasi bukti transfer yang diunggah siswa/orang tua.
        </p>
      </div>

       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Verifikasi Bukti Bayar</DialogTitle>
                    <DialogDescription>
                        Pastikan nominal dan tujuan transfer sesuai.
                    </DialogDescription>
                </DialogHeader>
                {selectedPayment && (
                    <div className="space-y-4">
                        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border-2 border-dashed">
                            <div className="text-center text-muted-foreground">
                                <ImageIcon className="mx-auto h-8 w-8 mb-2 opacity-50" />
                                <span className="text-xs">[Preview Bukti Transfer: {selectedPayment.proof}]</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                            <span className="text-muted-foreground">Siswa:</span>
                            <span className="font-semibold text-right">{selectedPayment.student}</span>
                            
                            <span className="text-muted-foreground">Tagihan:</span>
                            <span className="font-semibold text-right">{selectedPayment.bill}</span>

                            <span className="text-muted-foreground">Nominal:</span>
                            <span className="font-semibold text-right">Rp {selectedPayment.amount.toLocaleString('id-ID')}</span>
                            
                            <span className="text-muted-foreground">Tanggal:</span>
                            <span className="font-semibold text-right">{selectedPayment.date}</span>
                        </div>
                    </div>
                )}
                <DialogFooter className="sm:justify-between gap-2">
                    <Button variant="destructive" onClick={() => handleVerify(selectedPayment.id, 'Rejected')}>
                        <XCircle className="w-4 h-4 mr-2" /> Tolak
                    </Button>
                    <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => handleVerify(selectedPayment.id, 'Approved')}>
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Terima
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

      <Card>
        <CardHeader>
            <CardTitle>Daftar Pembayaran Masuk</CardTitle>
            <CardDescription>Menampilkan transaksi yang perlu diverifikasi.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Tanggal</TableHead>
                        <TableHead>Siswa</TableHead>
                        <TableHead>Tagihan</TableHead>
                        <TableHead>Nominal</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {payments.map((payment) => (
                        <TableRow key={payment.id}>
                            <TableCell className="text-xs text-muted-foreground">{payment.date}</TableCell>
                            <TableCell className="font-medium">{payment.student}</TableCell>
                            <TableCell>{payment.bill}</TableCell>
                            <TableCell className="font-bold">Rp {payment.amount.toLocaleString('id-ID')}</TableCell>
                            <TableCell>
                                <Badge variant={
                                    payment.status === 'Approved' ? 'default' : 
                                    payment.status === 'Pending' ? 'secondary' : 'destructive'
                                } className={payment.status === 'Approved' ? 'bg-emerald-600' : ''}>
                                    {payment.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                {payment.status === 'Pending' ? (
                                    <Button size="sm" onClick={() => openVerificationDialog(payment)}>
                                        <Eye className="w-4 h-4 mr-1" /> Periksa
                                    </Button>
                                ) : (
                                    <span className="text-xs text-muted-foreground italic">Selesai</span>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}

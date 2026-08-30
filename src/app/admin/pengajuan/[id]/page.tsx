"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export default function AdminDetailPengajuanPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const id = decodeURIComponent(params.id)
  const [status, setStatus] = useState("Diajukan")
  const [isProcessing, setIsProcessing] = useState(false)
  
  // Mock data detail
  const detail = {
    id: id,
    kategori: "Surat Pengantar Penelitian",
    tanggal: "28 Agu 2026, 14:30 WIB",
    mahasiswa: {
      nim: "12345678",
      nama: "Budi Santoso",
      prodi: "Teknik Informatika"
    },
    keperluan: {
      instansi: "PT Telekomunikasi Indonesia",
      alamat: "Jl. Japati No.1, Bandung",
      keterangan: "Penelitian untuk Tugas Akhir"
    }
  }

  const handleUpdateStatus = (newStatus: string) => {
    setIsProcessing(true)
    setTimeout(() => {
      setStatus(newStatus)
      setIsProcessing(false)
    }, 1000)
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/pengajuan">
          <Button variant="outline" size="sm">
            Kembali
          </Button>
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Review Pengajuan</h2>
          <p className="text-muted-foreground">{id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Identitas Mahasiswa</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground text-xs">NIM</Label>
                  <p className="font-medium">{detail.mahasiswa.nim}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">Nama Lengkap</Label>
                  <p className="font-medium">{detail.mahasiswa.nama}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">Program Studi</Label>
                  <p className="font-medium">{detail.mahasiswa.prodi}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">Kategori Surat</Label>
                  <p className="font-medium">{detail.kategori}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Keperluan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 text-sm gap-2 border-b pb-2">
                <span className="text-muted-foreground">Instansi Tujuan:</span>
                <span className="col-span-2 font-medium">{detail.keperluan.instansi}</span>
              </div>
              <div className="grid grid-cols-3 text-sm gap-2 border-b pb-2">
                <span className="text-muted-foreground">Alamat:</span>
                <span className="col-span-2 font-medium">{detail.keperluan.alamat}</span>
              </div>
              <div className="grid grid-cols-3 text-sm gap-2 pb-2">
                <span className="text-muted-foreground">Keterangan:</span>
                <span className="col-span-2 font-medium">{detail.keperluan.keterangan}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dokumen Persyaratan</CardTitle>
              <CardDescription>Periksa kelengkapan dokumen yang diunggah mahasiswa.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">Proposal_Penelitian.pdf</span>
                  </div>
                  <Button variant="outline" size="sm">Lihat Dokumen</Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">Scan_KTM_Budi.pdf</span>
                  </div>
                  <Button variant="outline" size="sm">Lihat Dokumen</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tindakan Admin</CardTitle>
              <CardDescription>Status saat ini: <strong>{status}</strong></CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {status === "Diajukan" && (
                <>
                  <p className="text-sm">Apakah dokumen dan data mahasiswa sudah sesuai?</p>
                  <Button 
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" 
                    onClick={() => handleUpdateStatus("Diterima")}
                    disabled={isProcessing}
                  >
                    Terima & Verifikasi
                  </Button>
                  <Button 
                    variant="destructive" 
                    className="w-full"
                    onClick={() => handleUpdateStatus("Ditolak")}
                    disabled={isProcessing}
                  >
                    Tolak Pengajuan
                  </Button>
                </>
              )}
              
              {status === "Diterima" && (
                <>
                  <p className="text-sm">Mulai pembuatan surat?</p>
                  <Button 
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white" 
                    onClick={() => handleUpdateStatus("Diproses")}
                    disabled={isProcessing}
                  >
                    Proses Surat
                  </Button>
                </>
              )}

              {status === "Diproses" && (
                <>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Unggah Surat Final (PDF)</Label>
                    <Input type="file" accept=".pdf" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Nomor Surat Resmi (Opsional)</Label>
                    <Input placeholder="001/STMIK/VIII/2026" />
                  </div>
                  <Button 
                    className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white" 
                    onClick={() => handleUpdateStatus("Selesai")}
                    disabled={isProcessing}
                  >
                    Selesaikan Pengajuan
                  </Button>
                </>
              )}

              {status === "Selesai" && (
                <div className="p-4 border rounded bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  <p className="text-sm font-medium text-center">Pengajuan ini telah selesai.</p>
                </div>
              )}
              
              {status === "Ditolak" && (
                <div className="p-4 border rounded bg-destructive/10 text-destructive">
                  <p className="text-sm font-medium text-center">Pengajuan ini telah ditolak.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

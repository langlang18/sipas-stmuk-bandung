"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"

export default function DetailPengajuanPage({ params }: { params: { id: string } }) {
  const handleDownload = (id: string, filename: string) => {
    const dummyText = `Isi mock dokumen untuk \nPengajuan ID: `;
    const blob = new Blob([dummyText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Decode URL parameter untuk mendapatkan ID yang asli
  const id = decodeURIComponent(params.id)
  
  // Mock data detail
  const detail = {
    id: id,
    kategori: "Surat Pengantar Penelitian",
    tanggal: "28 Agu 2026, 14:30 WIB",
    status: "Diproses",
    statusColor: "text-amber-500 bg-amber-500/10",
    instansi: "PT Telekomunikasi Indonesia",
    alamat: "Jl. Japati No.1, Bandung",
    keterangan: "Penelitian untuk Tugas Akhir",
    timeline: [
      { status: "Diajukan", waktu: "28 Agu 2026, 09:00 WIB", keterangan: "Pengajuan dikirim oleh sistem." },
      { status: "Diterima", waktu: "28 Agu 2026, 11:15 WIB", keterangan: "Berkas lengkap dan sesuai." },
      { status: "Diproses", waktu: "28 Agu 2026, 14:30 WIB", keterangan: "Surat sedang dalam proses penandatanganan Pimpinan." }
    ]
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/mahasiswa/pengajuan">
          <Button variant="outline" size="sm">
            Kembali
          </Button>
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Detail Pengajuan</h2>
          <p className="text-muted-foreground">{id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informasi Pengajuan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Kategori Surat</Label>
                  <p className="font-medium">{detail.kategori}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Tanggal Pengajuan</Label>
                  <p className="font-medium">{detail.tanggal}</p>
                </div>
              </div>
              
              <div className="pt-4 border-t space-y-4">
                <h4 className="font-semibold text-sm">Data Keperluan</h4>
                <div className="grid gap-2">
                  <div className="grid grid-cols-3 text-sm">
                    <span className="text-muted-foreground">Instansi Tujuan:</span>
                    <span className="col-span-2 font-medium">{detail.instansi}</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm">
                    <span className="text-muted-foreground">Alamat:</span>
                    <span className="col-span-2 font-medium">{detail.alamat}</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm">
                    <span className="text-muted-foreground">Keterangan:</span>
                    <span className="col-span-2 font-medium">{detail.keterangan}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t space-y-4">
                <h4 className="font-semibold text-sm">Dokumen Terlampir</h4>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between p-3 border rounded-md">
                    <div className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-destructive"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                      <span className="text-sm font-medium">Proposal_Penelitian.pdf</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">Unduh</Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-md">
                    <div className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-destructive"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                      <span className="text-sm font-medium">Scan_KTM_Budi.pdf</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">Unduh</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Status Saat Ini</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-muted/20">
                <span className={`inline-flex items-center rounded-full px-3 py-1 font-semibold ${detail.statusColor} text-lg`}>
                  {detail.status}
                </span>
                {detail.status === "Selesai" && (
                  <Button className="w-full mt-4 bg-green-600 hover:bg-green-700" onClick={() => handleDownload(detail.id, `Surat_Hasil_${detail.id.replace(/\//g, "_")}.txt`)}>Unduh Surat Hasil</Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Riwayat (Timeline)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative border-l border-muted ml-3 space-y-6">
                {detail.timeline.map((item, index) => (
                  <div key={index} className="relative pl-6">
                    <div className="absolute w-3 h-3 bg-primary rounded-full -left-[1.5px] top-1.5 ring-4 ring-background"></div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold">{item.status}</span>
                      <span className="text-xs text-muted-foreground">{item.waktu}</span>
                      <p className="text-sm mt-1">{item.keterangan}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}


"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function PengajuanBaruPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [kategori, setKategori] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulasi request kirim pengajuan
    setTimeout(() => {
      setIsLoading(false)
      router.push("/mahasiswa/pengajuan/REQ%2F2026%2F08%2F0002")
    }, 1500)
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/mahasiswa/pengajuan">
          <Button variant="outline" size="sm">
            Kembali
          </Button>
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Ajukan Surat Baru</h2>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pilih Kategori Surat</CardTitle>
          <CardDescription>Pilih jenis surat yang ingin Anda ajukan untuk melihat persyaratannya.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="kategori">Kategori</Label>
              <select 
                id="kategori"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                required
              >
                <option value="" disabled>Pilih kategori surat...</option>
                <option value="penelitian">Surat Pengantar Penelitian</option>
                <option value="aktif">Surat Keterangan Mahasiswa Aktif</option>
                <option value="magang">Surat Pengantar Magang / Kerja Praktek</option>
                <option value="cuti">Surat Izin Cuti Akademik</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {kategori && (
        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Data Keperluan & Persyaratan</CardTitle>
              <CardDescription>Lengkapi data yang diminta dan unggah dokumen pendukung.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium border-b pb-2">Informasi Instansi Tujuan</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="instansi">Nama Instansi / Perusahaan <span className="text-destructive">*</span></Label>
                  <Input id="instansi" placeholder="Misal: PT Telekomunikasi Indonesia" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="alamat">Alamat Instansi <span className="text-destructive">*</span></Label>
                  <Input id="alamat" placeholder="Alamat lengkap instansi yang dituju" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keterangan">Keterangan Tambahan / Topik (Opsional)</Label>
                  <textarea 
                    id="keterangan" 
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Informasi tambahan untuk admin"
                  ></textarea>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <h3 className="text-lg font-medium border-b pb-2">Dokumen Persyaratan</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="file_proposal">Proposal / Kerangka Acuan (PDF) <span className="text-destructive">*</span></Label>
                  <Input id="file_proposal" type="file" accept=".pdf" required className="cursor-pointer" />
                  <p className="text-xs text-muted-foreground">Maksimal ukuran file: 5 MB</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="file_ktm">Scan KTM / Bukti Registrasi (PDF/JPG) <span className="text-destructive">*</span></Label>
                  <Input id="file_ktm" type="file" accept=".pdf,.jpg,.jpeg,.png" required className="cursor-pointer" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-4 border-t p-6">
              <Button type="button" variant="outline" onClick={() => router.push('/mahasiswa/pengajuan')}>
                Batal
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Mengirim..." : "Kirim Pengajuan"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      )}
    </div>
  )
}

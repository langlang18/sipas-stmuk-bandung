"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function TambahKategoriPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [persyaratan, setPersyaratan] = useState(["Proposal", "KTM"])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulasi simpan data
    setTimeout(() => {
      setIsLoading(false)
      router.push("/admin/kategori")
    }, 1000)
  }

  const handleAddSyarat = () => {
    setPersyaratan([...persyaratan, ""])
  }

  const handleRemoveSyarat = (index: number) => {
    const newSyarat = [...persyaratan]
    newSyarat.splice(index, 1)
    setPersyaratan(newSyarat)
  }

  const handleSyaratChange = (index: number, value: string) => {
    const newSyarat = [...persyaratan]
    newSyarat[index] = value
    setPersyaratan(newSyarat)
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/kategori">
          <Button variant="outline" size="sm">
            Kembali
          </Button>
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Tambah Kategori Surat</h2>
          <p className="text-muted-foreground">Buat jenis surat baru beserta persyaratannya.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Informasi Kategori</CardTitle>
            <CardDescription>Rincian dasar jenis surat yang akan diajukan mahasiswa.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="kode">Kode Kategori <span className="text-destructive">*</span></Label>
                <Input id="kode" placeholder="Contoh: SRT-06" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nama">Nama Kategori Surat <span className="text-destructive">*</span></Label>
                <Input id="nama" placeholder="Contoh: Surat Rekomendasi Beasiswa" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="estimasi">Estimasi Waktu Proses (Hari Kerja) <span className="text-destructive">*</span></Label>
                <Input id="estimasi" type="number" min="1" placeholder="Contoh: 3" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status Aktif <span className="text-destructive">*</span></Label>
                <select
                  id="status"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  required
                >
                  <option value="Aktif">Aktif (Dapat dipilih mahasiswa)</option>
                  <option value="Nonaktif">Nonaktif (Disembunyikan)</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="deskripsi">Deskripsi Singkat (Opsional)</Label>
              <textarea 
                id="deskripsi"
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                placeholder="Penjelasan singkat mengenai kegunaan surat ini..."
              />
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Persyaratan Dokumen</CardTitle>
            <CardDescription>Tentukan dokumen apa saja yang harus diunggah mahasiswa.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {persyaratan.map((syarat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="flex-1">
                    <Input 
                      placeholder="Nama dokumen (misal: Scan KTM Asli)" 
                      value={syarat}
                      onChange={(e) => handleSyaratChange(idx, e.target.value)}
                      required
                    />
                  </div>
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="text-destructive hover:bg-destructive/10"
                    onClick={() => handleRemoveSyarat(idx)}
                    disabled={persyaratan.length === 1}
                  >
                    Hapus
                  </Button>
                </div>
              ))}
            </div>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={handleAddSyarat}
              className="mt-2"
            >
              + Tambah Syarat Baru
            </Button>
          </CardContent>
          <CardFooter className="flex justify-end gap-4 border-t p-6">
            <Button type="button" variant="outline" onClick={() => router.push("/admin/kategori")}>
              Batal
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Menyimpan..." : "Simpan Kategori"}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  )
}

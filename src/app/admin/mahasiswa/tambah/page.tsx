"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function TambahMahasiswaPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulasi proses simpan akun mahasiswa
    setTimeout(() => {
      setIsLoading(false)
      setShowSuccess(true)
    }, 1500)
  }

  if (showSuccess) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <Card>
          <CardContent className="pt-10 pb-10 flex flex-col items-center text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <h3 className="text-xl font-bold">Akun Mahasiswa Berhasil Dibuat!</h3>
            <p className="text-muted-foreground max-w-sm">
              Mahasiswa dapat langsung login menggunakan NIM dan kata sandi yang telah ditentukan.
            </p>
            <div className="flex gap-3 pt-4">
              <Button onClick={() => { setShowSuccess(false) }}>
                Tambah Mahasiswa Lain
              </Button>
              <Link href="/admin/mahasiswa">
                <Button variant="outline">
                  Kembali ke Daftar
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/mahasiswa">
          <Button variant="outline" size="sm">
            Kembali
          </Button>
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Tambah Mahasiswa Baru</h2>
          <p className="text-muted-foreground">Buat akun mahasiswa agar dapat mengakses sistem SIPAS.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Data Akademik</CardTitle>
            <CardDescription>Informasi identitas mahasiswa untuk keperluan administrasi.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nim">NIM <span className="text-destructive">*</span></Label>
                <Input id="nim" placeholder="Contoh: 12345678" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nama">Nama Lengkap <span className="text-destructive">*</span></Label>
                <Input id="nama" placeholder="Nama sesuai dokumen resmi" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="prodi">Program Studi <span className="text-destructive">*</span></Label>
                <select
                  id="prodi"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  required
                >
                  <option value="" disabled selected>Pilih program studi...</option>
                  <option value="TI">Teknik Informatika</option>
                  <option value="SI">Sistem Informasi</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="angkatan">Tahun Angkatan <span className="text-destructive">*</span></Label>
                <Input id="angkatan" type="number" placeholder="Contoh: 2024" min="2000" max="2030" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status Akademik</Label>
              <select
                id="status"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="Aktif">Aktif</option>
                <option value="Cuti">Cuti</option>
                <option value="Lulus">Lulus</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Data Kontak</CardTitle>
            <CardDescription>Informasi kontak untuk keperluan komunikasi dan notifikasi.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email <span className="text-destructive">*</span></Label>
              <Input id="email" type="email" placeholder="mahasiswa@email.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="telepon">Nomor Telepon / WhatsApp</Label>
              <Input id="telepon" type="tel" placeholder="08xxxxxxxxxx" />
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Akun Login</CardTitle>
            <CardDescription>Kredensial akun untuk akses ke sistem SIPAS.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 rounded-md bg-muted/50 border text-sm text-muted-foreground">
              <strong>Username</strong> otomatis menggunakan <strong>NIM</strong> yang diisi di atas.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password">Kata Sandi <span className="text-destructive">*</span></Label>
                <Input id="password" type="password" placeholder="Minimal 8 karakter" required minLength={8} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm_password">Konfirmasi Kata Sandi <span className="text-destructive">*</span></Label>
                <Input id="confirm_password" type="password" placeholder="Ketik ulang kata sandi" required minLength={8} />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-4 border-t p-6">
            <Button type="button" variant="outline" onClick={() => router.push("/admin/mahasiswa")}>
              Batal
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Menyimpan..." : "Buat Akun Mahasiswa"}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  )
}

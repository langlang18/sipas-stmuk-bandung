import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ProfilMahasiswaPage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Profil Mahasiswa</h2>
        <p className="text-muted-foreground">
          Kelola informasi pribadi dan data kontak Anda.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Data Akademik</CardTitle>
          <CardDescription>
            Informasi akademik yang diisi oleh admin kampus.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nomor Induk Mahasiswa (NIM)</Label>
              <Input value="12345678" disabled className="bg-muted/50" />
            </div>
            <div className="space-y-2">
              <Label>Nama Lengkap</Label>
              <Input value="Budi Santoso" disabled className="bg-muted/50" />
            </div>
            <div className="space-y-2">
              <Label>Program Studi</Label>
              <Input value="Teknik Informatika" disabled className="bg-muted/50" />
            </div>
            <div className="space-y-2">
              <Label>Angkatan</Label>
              <Input value="2024" disabled className="bg-muted/50" />
            </div>
            <div className="space-y-2">
              <Label>Status Akademik</Label>
              <div className="flex h-10 w-full items-center rounded-md border border-input bg-muted/50 px-3 py-2 text-sm text-green-700 font-medium">
                Aktif
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Kontak</CardTitle>
          <CardDescription>
            Perbarui informasi kontak agar mudah dihubungi saat diperlukan.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="budi@mahasiswa.stmik-bandung.ac.id" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Nomor Telepon / WhatsApp</Label>
              <Input id="phone" type="tel" defaultValue="081234567890" />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end border-t p-6">
          <Button>Simpan Perubahan</Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Keamanan Akun</CardTitle>
          <CardDescription>
            Perbarui kata sandi Anda secara berkala.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current_password">Kata Sandi Saat Ini</Label>
            <Input id="current_password" type="password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new_password">Kata Sandi Baru</Label>
            <Input id="new_password" type="password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm_password">Konfirmasi Kata Sandi Baru</Label>
            <Input id="confirm_password" type="password" />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end border-t p-6">
          <Button variant="outline">Perbarui Kata Sandi</Button>
        </CardFooter>
      </Card>
    </div>
  )
}

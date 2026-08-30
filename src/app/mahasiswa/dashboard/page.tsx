import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function MahasiswaDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Halo, Budi!</h2>
        <p className="text-muted-foreground">
          Selamat datang di dashboard SIPAS STMIK Bandung.
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pengajuan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sedang Diproses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selesai</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ditolak</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">0</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Pengajuan Terakhir</CardTitle>
            <CardDescription>
              Status terbaru permohonan surat Anda.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">Surat Pengantar Penelitian</p>
                  <p className="text-sm text-muted-foreground">
                    REQ/2026/08/0001
                  </p>
                </div>
                <div className="ml-auto font-medium text-amber-500">Diproses</div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">Surat Keterangan Mahasiswa Aktif</p>
                  <p className="text-sm text-muted-foreground">
                    REQ/2026/07/0014
                  </p>
                </div>
                <div className="ml-auto font-medium text-green-600">Selesai</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Aksi Cepat</CardTitle>
            <CardDescription>Buat pengajuan baru sekarang</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Link href="/mahasiswa/pengajuan/baru" passHref>
              <Button className="w-full">Ajukan Surat Baru</Button>
            </Link>
            <Link href="/mahasiswa/pengajuan" passHref>
              <Button variant="outline" className="w-full">Lihat Semua Riwayat</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

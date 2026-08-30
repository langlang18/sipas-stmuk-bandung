import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard Admin</h2>
        <p className="text-muted-foreground">
          Ringkasan operasional pelayanan administrasi surat.
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pengajuan Baru (Menunggu)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">12</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sedang Diproses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-500">5</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selesai Bulan Ini</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">84</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Mahasiswa Aktif</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,250</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Pengajuan Menunggu Tindakan</CardTitle>
            <CardDescription>
              Segera periksa dan proses pengajuan terbaru.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">Budi Santoso - 12345678</p>
                  <p className="text-sm text-muted-foreground">Surat Pengantar Penelitian</p>
                  <p className="text-xs text-muted-foreground">Diajukan 2 jam yang lalu</p>
                </div>
                <Link href="/admin/pengajuan/REQ%2F2026%2F08%2F0001" passHref>
                  <Button size="sm">Periksa</Button>
                </Link>
              </div>
              <div className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">Siti Aminah - 87654321</p>
                  <p className="text-sm text-muted-foreground">Surat Izin Cuti Akademik</p>
                  <p className="text-xs text-muted-foreground">Diajukan 3 jam yang lalu</p>
                </div>
                <Link href="/admin/pengajuan/REQ%2F2026%2F08%2F0002" passHref>
                  <Button size="sm">Periksa</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Akses Cepat</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Link href="/admin/pengajuan" passHref>
              <Button variant="outline" className="w-full justify-start text-left">Kelola Semua Pengajuan</Button>
            </Link>
            <Link href="/admin/kategori" passHref>
              <Button variant="outline" className="w-full justify-start text-left">Ubah Persyaratan Surat</Button>
            </Link>
            <Link href="/admin/mahasiswa/import" passHref>
              <Button variant="outline" className="w-full justify-start text-left">Import Data Mahasiswa</Button>
            </Link>
            <Link href="/admin/laporan" passHref>
              <Button variant="outline" className="w-full justify-start text-left">Unduh Laporan Bulanan</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

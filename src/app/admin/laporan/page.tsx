import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export default function LaporanPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Laporan & Statistik</h2>
        <p className="text-muted-foreground">
          Ekspor data pengajuan surat dan lihat metrik pelayanan.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ekspor Data Pengajuan</CardTitle>
            <CardDescription>Unduh data pengajuan surat ke format Excel atau CSV.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label>Periode</Label>
              <div className="flex gap-2">
                <Input type="date" className="flex-1" />
                <span className="flex items-center text-muted-foreground">s.d</span>
                <Input type="date" className="flex-1" />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label>Kategori Surat</Label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                <option value="">Semua Kategori</option>
                <option value="1">Surat Pengantar Penelitian</option>
                <option value="2">Surat Keterangan Aktif</option>
              </select>
            </div>

            <div className="grid gap-2">
              <Label>Status Akhir</Label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                <option value="">Semua Status</option>
                <option value="Selesai">Selesai</option>
                <option value="Ditolak">Ditolak</option>
              </select>
            </div>
            
            <div className="pt-2 flex gap-2">
              <Button className="flex-1">Unduh Excel</Button>
              <Button variant="outline" className="flex-1">Unduh CSV</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Statistik Pelayanan (Bulan Ini)</CardTitle>
            <CardDescription>Ringkasan performa proses administrasi.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Tingkat Penyelesaian</span>
                <span className="font-medium">92%</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-[92%]"></div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">84 dari 91 pengajuan telah selesai atau ditolak.</p>
            </div>
            
            <div className="space-y-2 pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Rata-rata Waktu Proses</span>
                <span className="font-bold text-lg">1.5 Hari</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Kategori Terbanyak</span>
                <span className="text-sm text-muted-foreground">Keterangan Aktif</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Tingkat Penolakan</span>
                <span className="text-sm text-destructive">4%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

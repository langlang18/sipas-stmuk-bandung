import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function KategoriPage() {
  const kategori = [
    { kode: "SRT-01", nama: "Surat Pengantar Penelitian", estimasi: "3 Hari", status: "Aktif" },
    { kode: "SRT-02", nama: "Surat Keterangan Mahasiswa Aktif", estimasi: "1 Hari", status: "Aktif" },
    { kode: "SRT-03", nama: "Surat Izin Cuti Akademik", estimasi: "5 Hari", status: "Aktif" },
    { kode: "SRT-04", nama: "Surat Pengantar Magang", estimasi: "3 Hari", status: "Aktif" },
    { kode: "SRT-05", nama: "Surat Keterangan Lulus", estimasi: "2 Hari", status: "Nonaktif" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Kategori Surat</h2>
          <p className="text-muted-foreground">
            Kelola jenis surat yang dapat diajukan oleh mahasiswa beserta persyaratannya.
          </p>
        </div>
        <Link href="/admin/kategori/tambah">
          <Button>Tambah Kategori</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Kategori Surat</CardTitle>
          <div className="mt-4 flex max-w-sm items-center space-x-2">
            <Input type="text" placeholder="Cari kategori..." />
            <Button variant="secondary">Cari</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="relative w-full overflow-auto">
              <table className="w-full caption-bottom text-sm">
                <thead className="[&_tr]:border-b bg-muted/50">
                  <tr className="border-b transition-colors hover:bg-muted/50">
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-24">Kode</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Nama Kategori</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Estimasi Waktu</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-28">Status</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground w-32">Aksi</th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {kategori.map((item) => (
                    <tr key={item.kode} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle font-medium">{item.kode}</td>
                      <td className="p-4 align-middle font-semibold">{item.nama}</td>
                      <td className="p-4 align-middle">{item.estimasi}</td>
                      <td className="p-4 align-middle">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.status === 'Aktif' ? 'text-green-700 bg-green-50 dark:bg-green-900/30 dark:text-green-400' : 'text-muted-foreground bg-muted'}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4 align-middle text-right flex gap-2 justify-end">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10">Hapus</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

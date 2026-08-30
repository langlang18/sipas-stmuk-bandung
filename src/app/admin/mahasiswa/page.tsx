import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function MahasiswaPage() {
  const mahasiswa = [
    { nim: "12345678", nama: "Budi Santoso", prodi: "Teknik Informatika", angkatan: "2024", status: "Aktif" },
    { nim: "87654321", nama: "Siti Aminah", prodi: "Sistem Informasi", angkatan: "2023", status: "Aktif" },
    { nim: "11223344", nama: "Andi Saputra", prodi: "Teknik Informatika", angkatan: "2024", status: "Cuti" },
    { nim: "44332211", nama: "Rina Wati", prodi: "Sistem Informasi", angkatan: "2022", status: "Lulus" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Data Mahasiswa</h2>
          <p className="text-muted-foreground">
            Kelola data induk mahasiswa untuk keperluan pengajuan surat.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/mahasiswa/tambah">
            <Button>Tambah Mahasiswa</Button>
          </Link>
          <Link href="/admin/mahasiswa/import">
            <Button variant="outline">Import Data (CSV/Excel)</Button>
          </Link>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Mahasiswa</CardTitle>
          <div className="mt-4 flex flex-col sm:flex-row gap-2 max-w-xl">
            <Input type="text" placeholder="Cari berdasarkan NIM atau Nama..." className="flex-1" />
            <select className="flex h-10 w-full sm:w-48 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="">Semua Program Studi</option>
              <option value="TI">Teknik Informatika</option>
              <option value="SI">Sistem Informasi</option>
            </select>
            <Button variant="secondary">Filter</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="relative w-full overflow-auto">
              <table className="w-full caption-bottom text-sm">
                <thead className="[&_tr]:border-b bg-muted/50">
                  <tr className="border-b transition-colors hover:bg-muted/50">
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-32">NIM</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Nama Lengkap</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Program Studi</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Angkatan</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-28">Status</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground w-24">Aksi</th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {mahasiswa.map((item) => (
                    <tr key={item.nim} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle font-medium">{item.nim}</td>
                      <td className="p-4 align-middle font-semibold">{item.nama}</td>
                      <td className="p-4 align-middle">{item.prodi}</td>
                      <td className="p-4 align-middle">{item.angkatan}</td>
                      <td className="p-4 align-middle">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.status === 'Aktif' ? 'text-green-700 bg-green-50 dark:bg-green-900/30 dark:text-green-400' : 'text-muted-foreground bg-muted'}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4 align-middle text-right flex gap-2 justify-end">
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">Edit</Button>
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

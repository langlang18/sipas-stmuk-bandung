import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function AdminDaftarPengajuanPage() {
  const pengajuan = [
    { id: "REQ/2026/08/0001", nim: "12345678", nama: "Budi Santoso", kategori: "Penelitian", tanggal: "28 Agu 2026", status: "Diajukan", statusColor: "text-blue-500 bg-blue-500/10" },
    { id: "REQ/2026/08/0002", nim: "87654321", nama: "Siti Aminah", kategori: "Cuti", tanggal: "28 Agu 2026", status: "Diajukan", statusColor: "text-blue-500 bg-blue-500/10" },
    { id: "REQ/2026/08/0003", nim: "11223344", nama: "Andi Saputra", kategori: "Magang", tanggal: "27 Agu 2026", status: "Diterima", statusColor: "text-indigo-500 bg-indigo-500/10" },
    { id: "REQ/2026/08/0004", nim: "44332211", nama: "Rina Wati", kategori: "Aktif", tanggal: "26 Agu 2026", status: "Diproses", statusColor: "text-amber-500 bg-amber-500/10" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Daftar Pengajuan</h2>
        <p className="text-muted-foreground">
          Kelola semua permohonan surat dari mahasiswa.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Semua Pengajuan</CardTitle>
          <div className="mt-4 flex flex-col sm:flex-row gap-2 max-w-2xl">
            <Input type="text" placeholder="Cari berdasarkan NIM, Nama, atau No. Pengajuan..." className="flex-1" />
            <select className="flex h-10 w-full sm:w-48 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="">Semua Status</option>
              <option value="Diajukan">Diajukan</option>
              <option value="Diterima">Diterima</option>
              <option value="Diproses">Diproses</option>
              <option value="Selesai">Selesai</option>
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
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">No. Pengajuan</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Mahasiswa</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Kategori</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Tanggal</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Aksi</th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {pengajuan.map((item) => (
                    <tr key={item.id} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle font-medium text-xs">{item.id}</td>
                      <td className="p-4 align-middle">
                        <div className="flex flex-col">
                          <span className="font-semibold">{item.nama}</span>
                          <span className="text-xs text-muted-foreground">{item.nim}</span>
                        </div>
                      </td>
                      <td className="p-4 align-middle">{item.kategori}</td>
                      <td className="p-4 align-middle">{item.tanggal}</td>
                      <td className="p-4 align-middle">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.statusColor}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4 align-middle text-right">
                        <Link href={`/admin/pengajuan/${encodeURIComponent(item.id)}`} passHref>
                          <Button variant="outline" size="sm">Periksa</Button>
                        </Link>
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

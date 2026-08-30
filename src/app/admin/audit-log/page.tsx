import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function AuditLogPage() {
  const logs = [
    { id: 104, waktu: "28 Agu 2026, 14:35 WIB", aktor: "Admin (admin01)", aksi: "Ubah Status", target: "Pengajuan REQ/2026/08/0001", detail: "Status diubah dari Diterima menjadi Diproses" },
    { id: 103, waktu: "28 Agu 2026, 11:15 WIB", aktor: "Admin (admin01)", aksi: "Ubah Status", target: "Pengajuan REQ/2026/08/0001", detail: "Status diubah dari Diajukan menjadi Diterima" },
    { id: 102, waktu: "28 Agu 2026, 09:15 WIB", aktor: "Admin (admin02)", aksi: "Login", target: "Sistem", detail: "Login berhasil dari IP 192.168.1.5" },
    { id: 101, waktu: "27 Agu 2026, 16:20 WIB", aktor: "Admin (admin01)", aksi: "Import Mahasiswa", target: "Data Mahasiswa", detail: "Berhasil mengimpor 45 data baru, 12 diperbarui" },
    { id: 100, waktu: "27 Agu 2026, 10:00 WIB", aktor: "Admin (admin01)", aksi: "Ubah Kategori", target: "Kategori SRT-05", detail: "Status diubah menjadi Nonaktif" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Audit Log</h2>
        <p className="text-muted-foreground">
          Catatan aktivitas penting dalam sistem (Append-only).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Jejak Aktivitas</CardTitle>
          <CardDescription>Semua perubahan status, data master, dan aksi administratif terekam di sini.</CardDescription>
          <div className="mt-4 flex flex-col sm:flex-row gap-2 max-w-2xl">
            <Input type="text" placeholder="Cari berdasarkan Aktor atau Target..." className="flex-1" />
            <select className="flex h-10 w-full sm:w-48 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
              <option value="">Semua Aksi</option>
              <option value="login">Login</option>
              <option value="status">Ubah Status</option>
              <option value="kategori">Kategori</option>
              <option value="import">Import Data</option>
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
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-48">Waktu</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Pelaku (Aktor)</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Aksi</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Target</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {logs.map((log) => (
                    <tr key={log.id} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle text-muted-foreground">{log.waktu}</td>
                      <td className="p-4 align-middle font-medium">{log.aktor}</td>
                      <td className="p-4 align-middle">
                        <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-secondary text-secondary-foreground">
                          {log.aksi}
                        </span>
                      </td>
                      <td className="p-4 align-middle">{log.target}</td>
                      <td className="p-4 align-middle text-muted-foreground">{log.detail}</td>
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

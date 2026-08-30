"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function DaftarPengajuanPage() {
  const pengajuan = [
    { id: "REQ/2026/08/0001", kategori: "Surat Pengantar Penelitian", tanggal: "28 Agu 2026", status: "Diproses", statusColor: "text-amber-500 bg-amber-500/10" },
    { id: "REQ/2026/07/0014", kategori: "Surat Keterangan Mahasiswa Aktif", tanggal: "15 Jul 2026", status: "Selesai", statusColor: "text-green-600 bg-green-600/10" },
    { id: "REQ/2026/07/0010", kategori: "Surat Izin Cuti", tanggal: "02 Jul 2026", status: "Ditolak", statusColor: "text-destructive bg-destructive/10" },
    { id: "REQ/2026/06/0005", kategori: "Surat Pengantar Magang", tanggal: "20 Jun 2026", status: "Selesai", statusColor: "text-green-600 bg-green-600/10" },
  ]

  const handleDownload = (id: string) => {
    const dummyText = `Surat Hasil Pengajuan ${id}\n\nSTMIK Bandung\n\nIni adalah contoh surat hasil pengajuan yang telah selesai diproses.`;
    const blob = new Blob([dummyText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Surat_Hasil_${id.replace(/\//g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Daftar Pengajuan</h2>
          <p className="text-muted-foreground">
            Kelola dan pantau seluruh permohonan surat Anda.
          </p>
        </div>
        <Link href="/mahasiswa/pengajuan/baru" passHref>
          <Button>Ajukan Surat Baru</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Riwayat Pengajuan</CardTitle>
          <CardDescription>Menampilkan daftar surat yang pernah diajukan.</CardDescription>
          <div className="mt-4 flex max-w-sm items-center space-x-2">
            <Input type="text" placeholder="Cari nomor pengajuan atau kategori..." />
            <Button variant="secondary">Cari</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="relative w-full overflow-auto">
              <table className="w-full caption-bottom text-sm">
                <thead className="[&_tr]:border-b">
                  <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">No. Pengajuan</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Kategori Surat</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Tanggal</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Aksi</th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {pengajuan.map((item) => (
                    <tr key={item.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                      <td className="p-4 align-middle font-medium">{item.id}</td>
                      <td className="p-4 align-middle">{item.kategori}</td>
                      <td className="p-4 align-middle">{item.tanggal}</td>
                      <td className="p-4 align-middle">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.statusColor}`}>
                          {item.status}
                        </span>
                      </td>
                                            <td className="p-4 align-middle text-right space-x-2 whitespace-nowrap">
                        {item.status === "Selesai" && (
                          <Button variant="default" size="sm" onClick={() => handleDownload(item.id)} className="bg-green-600 hover:bg-green-700 text-white">Unduh Surat</Button>
                        )}
                        <Link href={`/mahasiswa/pengajuan/${encodeURIComponent(item.id)}`} passHref>
                          <Button variant="outline" size="sm">Detail</Button>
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




"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ImportMahasiswaPage() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const handleProcessFile = (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return

    setIsUploading(true)
    setTimeout(() => {
      setIsUploading(false)
      setShowPreview(true)
    }, 1500)
  }

  const handleCommit = () => {
    setIsUploading(true)
    setTimeout(() => {
      router.push("/admin/mahasiswa")
    }, 1000)
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/mahasiswa">
          <Button variant="outline" size="sm">
            Kembali
          </Button>
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Import Data Mahasiswa</h2>
          <p className="text-muted-foreground">Unggah file Excel (XLSX) atau CSV untuk menambah atau memperbarui data massal.</p>
        </div>
      </div>

      {!showPreview ? (
        <Card>
          <form onSubmit={handleProcessFile}>
            <CardHeader>
              <CardTitle>Unggah File Data</CardTitle>
              <CardDescription>
                Pastikan kolom pada file Anda sesuai dengan format template yang disediakan. 
                <a href="#" className="text-primary hover:underline ml-1">Unduh Template CSV</a>.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed rounded-lg p-10 flex flex-col items-center justify-center text-center space-y-4 bg-muted/20">
                <div className="p-4 bg-primary/10 text-primary rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="12" x2="12" y2="18"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">Pilih file untuk diunggah</h3>
                  <p className="text-sm text-muted-foreground">Mendukung format .csv dan .xlsx hingga 10MB.</p>
                </div>
                <div className="pt-2 w-full max-w-xs">
                  <Input 
                    type="file" 
                    accept=".csv, .xlsx" 
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    required
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-4 border-t p-6">
              <Button type="button" variant="outline" onClick={() => router.push('/admin/mahasiswa')}>
                Batal
              </Button>
              <Button type="submit" disabled={!file || isUploading}>
                {isUploading ? "Memproses..." : "Unggah & Proses Preview"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader className="bg-amber-50 dark:bg-amber-950/20 border-b">
              <CardTitle className="text-amber-800 dark:text-amber-500">Preview Data</CardTitle>
              <CardDescription className="text-amber-700/80 dark:text-amber-400/80">
                Tinjau ringkasan hasil pembacaan file sebelum menyimpan data secara permanen.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="border rounded-md p-4 bg-green-50/50">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Data Baru</p>
                  <p className="text-2xl font-bold text-green-600">45</p>
                </div>
                <div className="border rounded-md p-4 bg-blue-50/50">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Data Diperbarui</p>
                  <p className="text-2xl font-bold text-blue-600">12</p>
                </div>
                <div className="border rounded-md p-4 bg-destructive/10">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Data Error</p>
                  <p className="text-2xl font-bold text-destructive">2</p>
                </div>
              </div>

              <div className="rounded-md border overflow-hidden">
                <table className="w-full caption-bottom text-sm">
                  <thead className="[&_tr]:border-b bg-muted/50">
                    <tr className="border-b">
                      <th className="h-10 px-4 text-left align-middle font-medium">Baris</th>
                      <th className="h-10 px-4 text-left align-middle font-medium">NIM</th>
                      <th className="h-10 px-4 text-left align-middle font-medium">Nama</th>
                      <th className="h-10 px-4 text-left align-middle font-medium">Status Import</th>
                      <th className="h-10 px-4 text-left align-middle font-medium">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b bg-green-50/30">
                      <td className="p-4 align-middle text-muted-foreground">2</td>
                      <td className="p-4 align-middle">12345001</td>
                      <td className="p-4 align-middle">Fajar Hidayat</td>
                      <td className="p-4 align-middle"><span className="text-green-600 font-medium">Baru</span></td>
                      <td className="p-4 align-middle">-</td>
                    </tr>
                    <tr className="border-b bg-blue-50/30">
                      <td className="p-4 align-middle text-muted-foreground">3</td>
                      <td className="p-4 align-middle">12345678</td>
                      <td className="p-4 align-middle">Budi Santoso</td>
                      <td className="p-4 align-middle"><span className="text-blue-600 font-medium">Diperbarui</span></td>
                      <td className="p-4 align-middle">Status Akademik diperbarui</td>
                    </tr>
                    <tr className="border-b bg-destructive/10">
                      <td className="p-4 align-middle text-muted-foreground">4</td>
                      <td className="p-4 align-middle">-</td>
                      <td className="p-4 align-middle">Ayu Lestari</td>
                      <td className="p-4 align-middle"><span className="text-destructive font-medium">Error</span></td>
                      <td className="p-4 align-middle text-destructive">Kolom NIM wajib diisi</td>
                    </tr>
                    <tr className="border-b bg-destructive/10">
                      <td className="p-4 align-middle text-muted-foreground">5</td>
                      <td className="p-4 align-middle">12345001</td>
                      <td className="p-4 align-middle">Agus Setiawan</td>
                      <td className="p-4 align-middle"><span className="text-destructive font-medium">Error</span></td>
                      <td className="p-4 align-middle text-destructive">NIM duplikat pada baris 2</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-4 border-t p-6">
              <Button type="button" variant="outline" onClick={() => setShowPreview(false)}>
                Batal & Unggah Ulang
              </Button>
              <Button type="button" onClick={handleCommit} disabled={isUploading}>
                {isUploading ? "Menyimpan..." : "Simpan Data Valid"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  )
}

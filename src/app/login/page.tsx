"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulasi request login
    setTimeout(() => {
      setIsLoading(false)
      // Mock logic: Jika username mengandung "admin", masuk ke dashboard admin
      if (username.toLowerCase().includes("admin")) {
        router.push("/admin/dashboard")
      } else {
        router.push("/mahasiswa/dashboard")
      }
    }, 1000)
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Left side: Branding / Professional Banner */}
      <div className="hidden w-1/2 flex-col justify-center bg-blue-900 p-12 text-white lg:flex relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 space-y-6 max-w-lg">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white text-blue-900 shadow-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-8 w-8"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            SIPAS
          </h1>
          <p className="text-xl text-blue-100 font-medium">
            Sistem Informasi Pelayanan Administrasi Surat<br/>STMIK Bandung
          </p>
          <div className="h-1 w-20 bg-blue-400 rounded-full mt-4"></div>
          <p className="text-sm text-blue-200 mt-8">
            Portal terpadu untuk kemudahan layanan administrasi akademik mahasiswa secara digital, cepat, dan transparan.
          </p>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="flex w-full flex-col justify-center px-4 py-12 lg:w-1/2 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile Logo */}
          <div className="mb-8 flex flex-col items-center justify-center space-y-3 lg:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-900 text-white shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-blue-900">SIPAS STMIK</h2>
          </div>

          <Card className="border-0 shadow-2xl shadow-blue-900/5">
            <CardHeader className="space-y-1 pb-8">
              <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">Selamat Datang</CardTitle>
              <CardDescription className="text-slate-500">
                Silakan masuk dengan akun sistem akademik Anda.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleLogin}>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-slate-700 font-medium">NIM / ID Pengguna</Label>
                  <Input 
                    id="username" 
                    placeholder="Masukkan NIM atau ID" 
                    className="h-11 focus-visible:ring-blue-600"
                    required 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-slate-700 font-medium">Kata Sandi</Label>
                    <Link 
                      href="/lupa-password" 
                      className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      Lupa kata sandi?
                    </Link>
                  </div>
                  <Input 
                    id="password" 
                    type="password" 
                    className="h-11 focus-visible:ring-blue-600"
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter className="pt-4">
                <Button type="submit" className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium text-md transition-colors" disabled={isLoading}>
                  {isLoading ? "Memverifikasi..." : "Masuk ke Sistem"}
                </Button>
              </CardFooter>
            </form>
          </Card>
          
          <p className="mt-8 text-center text-sm text-slate-500">
            © {new Date().getFullYear()} STMIK Bandung. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </div>
  )
}

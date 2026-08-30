"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/mahasiswa/dashboard", icon: "LayoutDashboard" },
  { name: "Pengajuan", href: "/mahasiswa/pengajuan", icon: "FileText" },
  { name: "Profil", href: "/mahasiswa/profil", icon: "User" },
]

export default function MahasiswaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="hidden w-64 flex-col bg-blue-900 text-white sm:flex shadow-xl z-20">
        <div className="flex h-16 items-center justify-center border-b border-blue-800 px-4 mb-4 bg-blue-950/50">
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-white text-blue-900">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-wider">SIPAS STMIK</span>
          </div>
        </div>
        
        <nav className="grid items-start gap-1 px-3">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all",
                  isActive 
                    ? "bg-blue-700 text-white shadow-sm" 
                    : "text-blue-100 hover:bg-blue-800 hover:text-white"
                )}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>
        
        <div className="mt-auto p-4 border-t border-blue-800">
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-blue-100 transition-all hover:bg-red-600 hover:text-white"
          >
            Keluar Sistem
          </Link>
        </div>
      </aside>
      
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <div className="mx-auto max-w-5xl">
          {children}
        </div>
      </main>
    </div>
  )
}

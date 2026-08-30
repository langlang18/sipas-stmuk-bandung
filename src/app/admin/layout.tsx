"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard" },
  { name: "Pengajuan", href: "/admin/pengajuan", icon: "FileText" },
  { name: "Kategori Surat", href: "/admin/kategori", icon: "Settings" },
  { name: "Mahasiswa", href: "/admin/mahasiswa", icon: "Users" },
  { name: "Laporan", href: "/admin/laporan", icon: "BarChart" },
  { name: "Audit Log", href: "/admin/audit-log", icon: "Activity" },
]

export default function AdminLayout({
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
            <div className="flex h-8 w-8 items-center justify-center rounded bg-white text-blue-900 font-bold text-xl">
              S
            </div>
            <span className="text-xl font-bold tracking-wider">SIPAS Admin</span>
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
        <div className="mx-auto max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  )
}

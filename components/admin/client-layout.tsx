"use client"

import { usePathname } from "next/navigation"
import { AdminSidebar } from "@/components/admin/sidebar"
import { AdminHeader } from "@/components/admin/header"
import { AdminFooter } from "@/components/admin/footer"

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // Check if we are on login page
  const isLoginPage = pathname === "/admin/login"

  // If login, return only the children (NO sidebar/header/footer)
  if (isLoginPage) {
    return <>{children}</>
  }

  // Otherwise render full admin layout
  return (
    <div className="min-h-screen flex flex-col">
      <AdminHeader />
      <div className="flex flex-1">
        <AdminSidebar />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
      <AdminFooter />
    </div>
  )
}

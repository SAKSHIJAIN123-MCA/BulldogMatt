import { AdminSidebar } from "@/components/admin/sidebar"
import { AdminHeader } from "@/components/admin/header"
import { AdminFooter } from "@/components/admin/footer"

import type React from "react"
import { AdminAuthProvider } from "@/contexts/admin-auth-context"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AdminAuthProvider>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <AdminSidebar />

        <div className="flex flex-col flex-1">
          {/* Header */}
          <AdminHeader />

          {/* Page Content */}
          <main className="flex-1 p-4 bg-white">
            {children}
          </main>

          {/* Footer */}
          <AdminFooter />
        </div>
      </div>
    </AdminAuthProvider>
  )
}

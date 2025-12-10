import type React from "react"
import { ProtectedRoute } from "@/components/admin/protected-route"




export default function AddCourseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-gray-50">
      
        <div className="flex-1 flex flex-col">
         
          <main className="flex-1 p-6">{children}</main>
         
        </div>
      </div>
    </ProtectedRoute>
  )
}

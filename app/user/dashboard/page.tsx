"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import DashboardSidebar from "@/components/userdashboard-sidebar"

export default function UserDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<{ id: string; email: string } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      const response = await fetch("/api/auth/user", {
        credentials: "include",
      })

      if (!response.ok) {
        router.push("/login")
        return
      }

      const data = await response.json()
      setUser(data)
    } catch (error) {
      router.push("/login")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <p className="text-white">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      <DashboardSidebar />

      <main className="flex-1 p-8">
        <div className="max-w-4xl">
          <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>

          <div className="bg-gray-800 rounded-lg border border-blue-400/20 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Welcome, {user.email}</h2>
            <p className="text-gray-400">Select an option from the sidebar to manage your account.</p>
          </div>
        </div>
      </main>
    </div>
  )
}

"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useState } from "react"

export default function DashboardSidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      })
      router.push("/")
    } catch (error) {
      console.error("Logout error:", error)
      setIsLoggingOut(false)
    }
  }

  const isActive = (href: string) => pathname === href

  return (
    <aside className="w-64 bg-gray-800 border-r border-blue-400/20 p-6">
      <h2 className="text-xl font-bold text-white mb-8">Menu</h2>

      <nav className="space-y-3 mb-8">
        <Link
          href="/user/dashboard"
          className={`block px-4 py-3 rounded-lg transition ${
            isActive("/user/dashboard")
              ? "bg-blue-400 text-gray-900 font-semibold"
              : "text-gray-400 hover:text-white hover:bg-gray-700"
          }`}
        >
          Dashboard
        </Link>
        <Link
          href="/user/profile"
          className={`block px-4 py-3 rounded-lg transition ${
            isActive("/user/profile")
              ? "bg-blue-400 text-gray-900 font-semibold"
              : "text-gray-400 hover:text-white hover:bg-gray-700"
          }`}
        >
          Profile
        </Link>
      </nav>

      <button
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition disabled:opacity-50"
      >
        {isLoggingOut ? "Logging out..." : "Logout"}
      </button>
    </aside>
  )
}

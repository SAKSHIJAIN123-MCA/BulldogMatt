"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAdminAuth } from "@/contexts/admin-auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import Image from "next/image"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [setupLoading, setSetupLoading] = useState(false)
  const [setupMessage, setSetupMessage] = useState("")

  const { login } = useAdminAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const success = await login(email, password)

    if (success) {
      router.push("/admin/dashboard")
    } else {
      setError("Invalid email or password")
    }

    setLoading(false)
  }

  const handleSetupAdmin = async () => {
    setSetupLoading(true)
    setSetupMessage("")
    setError("")

    try {
      const response = await fetch("/api/admin/setup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })

      const data = await response.json()

      if (response.ok) {
        setSetupMessage("Admin user created successfully! You can now login.")
        setEmail("admin@bulldogmatt.com")
        setPassword("admin123")
      } else {
        setError(data.error || "Failed to setup admin user")
      }
    } catch (error) {
      setError("Failed to setup admin user")
    }

    setSetupLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
       {/* Header */}
      <header className="bg-gray-800 text-white py-3">
        <div className="flex items-center gap-2 justify-center flex-col">
          <Image src="/images/bull-logo.jpg" alt="BulldogMatt Logo" width={70} height={50} className="rounded-sm" />
          <span className="text-xl font-semibold">BullDogMatt</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <h1 className="text-2xl font-semibold text-gray-800 text-center mb-8">Admin Login</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@bulldogmatt.com"
                className="w-full"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full"
                required
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              />
              <label htmlFor="remember" className="text-sm text-gray-600">
                Remember me
              </label>
            </div>

            {error && <div className="text-red-600 text-sm text-center">{error}</div>}
            {setupMessage && <div className="text-green-600 text-sm text-center">{setupMessage}</div>}

            <Button type="submit" disabled={loading} className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white hover:from-bluedarklogocolor hover:to-redlogocolor transition-all">
              {loading ? "Logging in..." : "Log In"}
            </Button>
          </form>

        

        </div>
      </main>

     {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 text-center py-4">
        <p>© BulldogMatt 2025</p>
      </footer>
    </div>
  )
}

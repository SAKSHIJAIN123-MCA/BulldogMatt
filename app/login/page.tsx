"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"login" | "register">("login")
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const endpoint = activeTab === "login" ? "/api/auth/login" : "/api/auth/register"
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include",
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || `${activeTab === "login" ? "Login" : "Registration"} failed`)
        return
      }

      setFormData({ email: "", password: "", confirmPassword: "" })

      // Redirect to user dashboard
      setTimeout(() => {
        router.push("/user/dashboard")
      }, 500)
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <section className="min-h-screen bg-[#0a0a0a] py-20 flex items-center justify-center">
        <div className="max-w-md w-full px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border border-blue-400/20">
            {/* Tabs */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setActiveTab("login")}
                className={`flex-1 py-3 font-semibold rounded-lg transition duration-300 ${
                  activeTab === "login" ? "bg-blue-400 text-gray-900" : "bg-gray-900 text-gray-400 hover:text-white"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab("register")}
                className={`flex-1 py-3 font-semibold rounded-lg transition duration-300 ${
                  activeTab === "register" ? "bg-blue-400 text-gray-900" : "bg-gray-900 text-gray-400 hover:text-white"
                }`}
              >
                Register
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-blue-400/30 focus:border-blue-400 focus:outline-none transition"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-blue-400/30 focus:border-blue-400 focus:outline-none transition"
                  placeholder="••••••••"
                />
              </div>

              {activeTab === "register" && (
                <div>
                  <label className="block text-white font-semibold mb-2">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-blue-400/30 focus:border-blue-400 focus:outline-none transition"
                    placeholder="••••••••"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full px-8 py-4 text-lg font-semibold text-gray-900 bg-blue-400 hover:bg-cyan-500 rounded-lg transition duration-300 disabled:opacity-50"
              >
                {loading ? "Loading..." : activeTab === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-700 text-center text-gray-400 text-sm">
              {activeTab === "login" ? (
                <p>
                  Don't have an account?{" "}
                  <button onClick={() => setActiveTab("register")} className="text-blue-400 hover:text-cyan-500">
                    Register here
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{" "}
                  <button onClick={() => setActiveTab("login")} className="text-blue-400 hover:text-cyan-500">
                    Login here
                  </button>
                </p>
              )}
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-8 text-center">
            <Link href="/" className="text-blue-400 hover:text-cyan-500">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

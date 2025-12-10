"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import DashboardSidebar from "@/components/userdashboard-sidebar"

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<{ id: string; email: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [newEmail, setNewEmail] = useState("")
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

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
      setNewEmail(data.email)
    } catch (error) {
      router.push("/login")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateEmail = async () => {
    setError("")
    setMessage("")

    try {
      const response = await fetch("/api/auth/user", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newEmail }),
        credentials: "include",
      })

      if (!response.ok) {
        const data = await response.json()
        setError(data.error || "Failed to update email")
        return
      }

      const data = await response.json()
      setUser(data)
      setEditing(false)
      setMessage("Email updated successfully")
      setTimeout(() => setMessage(""), 3000)
    } catch (err) {
      setError("An error occurred")
    }
  }

  const handleChangePassword = async () => {
    setError("")
    setMessage("")

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("New passwords don't match")
      return
    }

    try {
      const response = await fetch("/api/auth/change-password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(passwordData),
        credentials: "include",
      })

      if (!response.ok) {
        const data = await response.json()
        setError(data.error || "Failed to change password")
        return
      }

      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" })
      setShowPasswordForm(false)
      setMessage("Password changed successfully")
      setTimeout(() => setMessage(""), 3000)
    } catch (err) {
      setError("An error occurred")
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#0a0a0a]">
        <DashboardSidebar />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-white">Loading...</p>
        </main>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      <DashboardSidebar />

      <main className="flex-1 p-8">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-white mb-8">Profile</h1>

          {message && (
            <div className="mb-4 p-3 bg-green-500/20 border border-green-500 rounded-lg text-green-400">{message}</div>
          )}

          {error && <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400">{error}</div>}

          {/* Email Section */}
          <div className="bg-gray-800 rounded-lg border border-blue-400/20 p-6 mb-6">
            <h2 className="text-xl font-semibold text-white mb-4">Email</h2>

            {!editing ? (
              <div className="flex justify-between items-center">
                <p className="text-gray-400">{user.email}</p>
                <button
                  onClick={() => setEditing(true)}
                  className="px-4 py-2 bg-blue-400 hover:bg-cyan-500 text-gray-900 font-semibold rounded-lg transition"
                >
                  Edit
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-blue-400/30 focus:border-blue-400 focus:outline-none"
                  placeholder="New email"
                />
                <div className="flex gap-3">
                  <button
                    onClick={handleUpdateEmail}
                    className="px-4 py-2 bg-gradient-to-r from-[#FF416C] to-[#0072FF] hover:bg-green-600 text-white font-semibold rounded-lg transition"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditing(false)
                      setNewEmail(user.email)
                    }}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Password Section */}
          <div className="bg-gray-800 rounded-lg border border-blue-400/20 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Password</h2>

            {!showPasswordForm ? (
              <button
                onClick={() => setShowPasswordForm(true)}
                className="px-4 py-2 bg-blue-400 hover:bg-cyan-500 text-gray-900 font-semibold rounded-lg transition"
              >
                Change Password
              </button>
            ) : (
              <div className="space-y-4">
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-blue-400/30 focus:border-blue-400 focus:outline-none"
                  placeholder="Current Password"
                />
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-blue-400/30 focus:border-blue-400 focus:outline-none"
                  placeholder="New Password"
                />
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-blue-400/30 focus:border-blue-400 focus:outline-none"
                  placeholder="Confirm Password"
                />
                <div className="flex gap-3">
                  <button
                    onClick={handleChangePassword}
                    className="px-4 py-2 bg-gradient-to-r from-[#FF416C] to-[#0072FF] hover:bg-green-600 text-white font-semibold rounded-lg transition"
                  >
                    Update Password
                  </button>
                  <button
                    onClick={() => {
                      setShowPasswordForm(false)
                      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" })
                    }}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

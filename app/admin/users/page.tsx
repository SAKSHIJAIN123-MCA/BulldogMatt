"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function UsersManagement() {
  const router = useRouter()
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch("/api/admin/users")
      if (!response.ok) throw new Error("Failed to fetch users")
      const data = await response.json()
      setUsers(data)
    } catch (err) {
      setError("Failed to load users")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return

    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete user")
      setUsers(users.filter((u) => u._id !== id))
    } catch (err) {
      setError("Failed to delete user")
    }
  }

  if (loading) return <div className="p-8 text-white">Loading...</div>

  return (
    <main className="p-8 min-h-screen ml-0 mt-0">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Users Management</h1>

        {error && <div className="mb-4 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400">{error}</div>}

        <div className="bg-white rounded-lg border border-blue-400/20 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-white border-b border-blue-400/20">
                <th className="px-6 py-4 text-left text-black font-semibold">Email</th>
                <th className="px-6 py-4 text-left text-black font-semibold">Joined</th>
                <th className="px-6 py-4 text-right text-black font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className=" hover:bg-gray-700/50 transition">
                  <td className="px-6 py-4 text-black">{user.email}</td>
                  <td className="px-6 py-4 text-black text-sm">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && <div className="p-8 text-center text-gray-400">No users found</div>}
        </div>
      </div>
    </main>
  )
}

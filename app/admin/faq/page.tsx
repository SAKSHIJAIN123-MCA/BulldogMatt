"use client"

import { useEffect, useState } from "react"
import { Trash2, Edit2, Plus } from "lucide-react"
import Link from "next/link"

interface FAQ {
  _id: string
  question: string
  answer: string
}

export default function AdminFaqPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFaqs()
  }, [])

  const fetchFaqs = async () => {
    try {
      const response = await fetch("/api/faq")
      if (response.ok) {
        const data = await response.json()
        setFaqs(data)
      }
    } catch (error) {
      console.error("Failed to fetch FAQs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this FAQ?")) return

    try {
      const response = await fetch(`/api/faq/${id}`, { method: "DELETE" })
      if (response.ok) {
        setFaqs(faqs.filter((faq) => faq._id !== id))
      }
    } catch (error) {
      console.error("Failed to delete FAQ:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">FAQ Management</h1>
          <Link
            href="/admin/faq/create"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white rounded-lg hover:bg-blue-700 transition"
          >
            <Plus size={20} />
            Add FAQ
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : faqs.length === 0 ? (
          <p className="text-gray-600">No FAQs yet. Create your first one!</p>
        ) : (
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Question</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Answer</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {faqs.map((faq) => (
                  <tr key={faq._id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{faq.question}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{faq.answer}</td>
                    <td className="px-6 py-4 flex gap-4">
                      <Link href={`/admin/faq/${faq._id}/edit`} className="text-blue-500 hover:text-blue-700">
                        <Edit2 size={18} />
                      </Link>
                      <button onClick={() => handleDelete(faq._id)} className="text-red-500 hover:text-red-700">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

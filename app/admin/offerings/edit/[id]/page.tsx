"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function EditOfferingPage() {
  const router = useRouter()
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    badge: "",
    title: "",
    description: "",
    videoUrl: "",
  })

  const id = Array.isArray(params.id) ? params.id[0] : params.id

  useEffect(() => {
    const fetchOffering = async () => {
      try {
        const response = await fetch(`/api/offerings/${id}`)
        if (response.ok) {
          const data = await response.json()
          setFormData({
            badge: data.badge,
            title: data.title,
            description: data.description,
            videoUrl: data.videoUrl,
          })
        }
      } catch (error) {
        console.error("Failed to fetch offering:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOffering()
  }, [id])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const response = await fetch(`/api/offerings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push("/admin/offerings")
      }
    } catch (error) {
      console.error("Failed to update offering:", error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Edit Offering</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Badge</label>
              <Input
                type="text"
                name="badge"
                value={formData.badge}
                onChange={handleChange}
                placeholder="e.g., Client Story, Success Journey..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <Input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter offering title..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter offering description..."
                required
                className="min-h-24"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">YouTube Video URL</label>
              <Input
                type="url"
                name="videoUrl"
                value={formData.videoUrl}
                onChange={handleChange}
                placeholder="e.g., https://www.youtube.com/embed/VIDEO_ID"
                required
              />
            </div>

            <div className="flex gap-4">
              <Button  className = "bg-gradient-to-r from-[#FF416C] to-[#0072FF]" type="submit" disabled={submitting}>
                {submitting ? "Saving..." : "Save Changes"}
              </Button>
              <Button className="bg-gradient-to-r from-[#FF416C] to-[#0072FF]" type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

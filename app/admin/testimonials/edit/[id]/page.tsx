"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function EditTestimonialPage() {
  const router = useRouter()
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    quote: "",
    name: "",
    title: "",
    age: "",
  })

  const id = Array.isArray(params.id) ? params.id[0] : params.id

  useEffect(() => {
    const fetchTestimonial = async () => {
      try {
        const response = await fetch(`/api/testimonials/${id}`)
        if (response.ok) {
          const data = await response.json()
          setFormData({
            quote: data.quote,
            name: data.name,
            title: data.title,
            age: data.age.toString(),
          })
        }
      } catch (error) {
        console.error("Failed to fetch testimonial:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTestimonial()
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
      const response = await fetch(`/api/testimonials/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          age: Number.parseInt(formData.age),
        }),
      })

      if (response.ok) {
        router.push("/admin/testimonials")
      }
    } catch (error) {
      console.error("Failed to update testimonial:", error)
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
          <CardTitle>Edit Testimonial</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Quote</label>
              <Textarea
                name="quote"
                value={formData.quote}
                onChange={handleChange}
                placeholder="Enter the testimonial quote..."
                required
                className="min-h-32"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter person's name..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Title/Role</label>
              <Input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Entrepreneur, Executive..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Age</label>
              <Input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter age..."
                required
              />
            </div>

            <div className="flex gap-4">
              <Button className="bg-gradient-to-r from-[#FF416C] to-[#0072FF]" type="submit" disabled={submitting}>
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

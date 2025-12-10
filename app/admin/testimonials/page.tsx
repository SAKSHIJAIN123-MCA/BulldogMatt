"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface Testimonial {
  _id: string
  quote: string
  name: string
  title: string
  age: number
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    try {
      const response = await fetch("/api/testimonials")
      if (response.ok) {
        const data = await response.json()
        setTestimonials(data)
      }
    } catch (error) {
      console.error("Failed to fetch testimonials:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return

    try {
      const response = await fetch(`/api/testimonials/${id}`, {
        method: "DELETE",
      })
      if (response.ok) {
        setTestimonials((prev) => prev.filter((t) => t._id !== id))
      }
    } catch (error) {
      console.error("Failed to delete testimonial:", error)
    }
  }

  if (loading) {
    return <div className="p-8 bg-gray-50">Loading...</div>
  }

  return (
    <div className="p-8 bg-gray-50">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Testimonials</h1>
        <Link href="/admin/testimonials/add">
          <Button className="bg-gradient-to-r from-[#FF416C] to-[#0072FF]">Add Testimonial</Button>
        </Link>
      </div>

      {testimonials.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No testimonials found.</p>
        </div>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Quote</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {testimonials.map((testimonial) => (
                <TableRow key={testimonial._id}>
                  <TableCell>{testimonial.name}</TableCell>
                  <TableCell>{testimonial.title}</TableCell>
                  <TableCell>{testimonial.age}</TableCell>
                  <TableCell className="max-w-xs truncate">{testimonial.quote}</TableCell>
                  <TableCell className="flex gap-2">
                    <Link href={`/admin/testimonials/edit/${testimonial._id}`}>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </Link>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(testimonial._id)}>
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}

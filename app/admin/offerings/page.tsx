"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface Offering {
  _id: string
  badge: string
  title: string
  description: string
  videoUrl: string
}

export default function OfferingsPage() {
  const [offerings, setOfferings] = useState<Offering[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOfferings()
  }, [])

  const fetchOfferings = async () => {
    try {
      const response = await fetch("/api/offerings")
      if (response.ok) {
        const data = await response.json()
        setOfferings(data)
      }
    } catch (error) {
      console.error("Failed to fetch offerings:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this offering?")) return

    try {
      const response = await fetch(`/api/offerings/${id}`, {
        method: "DELETE",
      })
      if (response.ok) {
        setOfferings((prev) => prev.filter((o) => o._id !== id))
      }
    } catch (error) {
      console.error("Failed to delete offering:", error)
    }
  }

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold ">Offerings</h1>
        <Link href="/admin/offerings/add">
          <Button className="bg-gradient-to-r from-[#FF416C] to-[#0072FF]">Add Offering</Button>
        </Link>
      </div>

      {offerings.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No offerings found.</p>
        </div>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Badge</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Video URL</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {offerings.map((offering) => (
                <TableRow key={offering._id}>
                  <TableCell>{offering.badge}</TableCell>
                  <TableCell>{offering.title}</TableCell>
                  <TableCell className="max-w-xs truncate">{offering.description}</TableCell>
                  <TableCell className="max-w-xs truncate text-sm text-blue-500">
                    <a href={offering.videoUrl} target="_blank" rel="noopener noreferrer">
                      {offering.videoUrl}
                    </a>
                  </TableCell>
                  <TableCell className="flex gap-2">
                    <Link href={`/admin/offerings/edit/${offering._id}`}>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </Link>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(offering._id)}>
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

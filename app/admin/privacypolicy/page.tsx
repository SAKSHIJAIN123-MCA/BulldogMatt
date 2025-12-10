"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash2, Edit, Plus } from "lucide-react"

interface Policy {
  _id: string
  title: string
  description: string
}

export default function PrivacyPolicyList() {
  const [policies, setPolicies] = useState<Policy[]>([])

  // ⭐ HTML ko normal text me convert karne wala function (yahi file me)
  const stripHtml = (html: string) => {
    const div = document.createElement("div")
    div.innerHTML = html
    return div.textContent || div.innerText || ""
  }

  const fetchPolicies = () => {
    fetch("/api/admin/privacypolicy")
      .then((res) => res.json())
      .then(setPolicies)
  }

  useEffect(() => {
    fetchPolicies()
  }, [])

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this policy?")) {
      await fetch(`/api/admin/privacypolicy/${id}`, {
        method: "DELETE",
      })
      fetchPolicies()
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-50">

      <div className="flex-1 flex flex-col">

        <main className="flex-1 p-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-2xl font-bold">Privacy Policies</CardTitle>
              <Link href="/admin/privacypolicy/new">
                <Button className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Policy
                </Button>
              </Link>
            </CardHeader>

            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {policies.map((p) => (
                    <TableRow key={p._id}>
                      <TableCell className="font-medium">{p.title}</TableCell>

                      {/* ⭐ HTML removed + first 100 chars */}
                      <TableCell>{stripHtml(p.description).slice(0, 100)}...</TableCell>

                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Link href={`/admin/privacypolicy/${p._id}`}>
                            <Button className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>

                          <Button
                            className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white"
                            size="icon"
                            onClick={() => handleDelete(p._id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>

              </Table>
            </CardContent>

          </Card>
        </main>

      </div>
    </div>
  )
}

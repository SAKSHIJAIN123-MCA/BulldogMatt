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

// 🔥 HTML ko normal text me convert karne ka function
const stripHtml = (html: string) => {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
};

export default function TermsAndConditionsList() {
  const [policies, setPolicies] = useState<Policy[]>([])

  const fetchPolicies = () => {
    fetch("/api/admin/termsandconditions")
      .then((res) => res.json())
      .then(setPolicies)
  }

  useEffect(() => {
    fetchPolicies()
  }, [])

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this terms and conditions entry?")) {
      await fetch(`/api/admin/termsandconditions/${id}`, {
        method: "DELETE",
      })
      fetchPolicies()
    }
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="flex flex-col flex-1">
        <main className="flex-1 p-6 overflow-auto">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-2xl font-bold">Terms and Conditions</CardTitle>
              <Link href="/admin/termsandconditions/new">
                <Button className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white hover:from-bluedarklogocolor hover:to-redlogocolor transition-all">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Entry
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

                      {/* 🔥 HTML → Plain Text */}
                      <TableCell>
                        {stripHtml(p.description).slice(0, 100)}...
                      </TableCell>

                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Link href={`/admin/termsandconditions/${p._id}`}>
                            <Button
                              className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white hover:from-bluedarklogocolor hover:to-redlogocolor transition-all"
                              size="icon"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>

                          <Button
                            className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white hover:from-bluedarklogocolor hover:to-redlogocolor transition-all"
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

"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Eye, Trash2 } from "lucide-react"
import Image from "next/image"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface Course {
  id: string
  title: string
  description: string
  difficulty_level: string
  visibility: string
  featured_image_url: string
  pricing_model: string
  category_title: string
  created_at: string
  slug: string
}

export default function CoursesPage() {
  const router = useRouter()
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("admin_token")
      const response = await fetch("/api/admin/courses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setCourses(data)
      }
    } catch (error) {
      console.error("Failed to fetch courses:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (courseId: string) => {
    router.push(`/admin/offering/add?id=${courseId}`)
  }

  const handleView = (slug: string) => {
    window.open(`/offerings/${slug}`, "_blank")
  }

  const handleDelete = async () => {
    if (!deleteId) return

    setDeleting(true)
    try {
      const token = localStorage.getItem("admin_token")
      const response = await fetch(`/api/admin/courses/${deleteId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        setCourses(courses.filter((course) => course.id !== deleteId))
        setDeleteId(null)
      }
    } catch (error) {
      console.error("Failed to delete course:", error)
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6 ml-5 mt-2">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Offerings</h1>
          <p className="text-gray-600 mt-2">Manage your offering content</p>
        </div>
        <Link href="/admin/offering/add">
          <Button className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white hover:from-bluedarklogocolor hover:to-redlogocolor transition-all">
            <Plus className="w-4 h-4" />
            Add Offerings
          </Button>
        </Link>
      </div>

      {courses.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Offering yet</h3>
            <p className="text-gray-600 text-center mb-4">Get started by creating your first course</p>
            <Link href="/admin/offering/add">
              <Button className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white hover:from-bluedarklogocolor hover:to-redlogocolor transition-all">
                Create Your First Course
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="overflow-hidden">
              <div className="aspect-video relative bg-gray-200">
                {course.featured_image_url ? (
                  <Image
                    src={course.featured_image_url || "/placeholder.svg"}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                )}
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                  <div className="flex gap-1">
                    <Badge
                      variant={course.visibility === "public" ? "default" : "secondary"}
                      className={course.visibility === "public" ? "bg-green-100 text-[#5B1D21]" : ""}
                    >
                      {course.visibility}
                    </Badge>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Badge variant="outline">{course.difficulty_level}</Badge>
                  <Badge variant="outline">{course.pricing_model}</Badge>
                  {course.category_title && <Badge variant="outline">{course.category_title}</Badge>}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                  {course.description || "No description available"}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{new Date(course.created_at).toLocaleDateString()}</span>

                  <div className="flex items-center gap-1">
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 cursor-pointer" onClick={() => handleView(course.slug)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 cursor-pointer" onClick={() => handleEdit(course.id)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 text-red-600 hover:text-red-700 cursor-pointer"
                      onClick={() => setDeleteId(course.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Offerings</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this offering? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={deleting} className="bg-red-600 hover:bg-red-700">
              {deleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

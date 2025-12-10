"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { Heart } from "lucide-react"
import { useState, useEffect } from "react"

interface Category {
  _id: string
  name: string
  slug: string
}

interface Blog {
  _id: string
  title: string
  slug: string
  description: string
  image: string
  category: Category | null
  createdAt: string
}

export default function BlogDetailsPage() {
  const params = useParams()
  const slug = params.slug as string
  const [blog, setBlog] = useState<Blog | null>(null)
  const [loading, setLoading] = useState(true)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`/api/blogs/${slug}`)
        const data = await response.json()
        if (response.ok) {
          setBlog(data.blog)
        } else {
          setBlog(null)
        }
      } catch (error) {
        console.error("Error fetching blog:", error)
        setBlog(null)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchBlog()
    }
  }, [slug])

  if (loading) {
    return (
      <main className="bg-white min-h-screen py-20">
        <div className="max-w-3xl mx-auto px-4">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-12 bg-gray-200 rounded w-3/4"></div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </main>
    )
  }

  if (!blog) {
    return (
      <main className="bg-white min-h-screen py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog Post Not Found</h1>
          <Link href="/blogs" className="text-cyan-500 hover:text-cyan-600 font-semibold">
            ← Back to Blogs
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-200 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blogs"
            className="text-cyan-500 hover:text-cyan-600 font-semibold mb-6 inline-flex items-center gap-2"
          >
            ← Back to Blogs
          </Link>
          <div className="mt-8">
            {blog.category && (
              <span className="inline-block px-4 py-2 text-sm font-bold bg-red-500 text-white rounded mb-4">
                {blog.category.name}
              </span>
            )}
            <h1 className="text-5xl font-extrabold text-gray-900 mb-4 leading-tight">{blog.title}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-600 flex-wrap">
              <span>📅 {new Date(blog.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {blog.image && (
        <section className="py-8 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <img
              src={blog.image || "/placeholder.svg"}
              alt={blog.title}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </section>
      )}

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap font-light">{blog.description}</p>
          </div>
        </div>
      </section>

      {/* Engagement Section */}
      <section className="border-t border-gray-200 py-8 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6 text-gray-600">
              <div
                className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition"
                onClick={() => setLiked(!liked)}
              >
                <Heart size={20} fill={liked ? "currentColor" : "none"} />
                <span className="font-semibold">{liked ? "Liked" : "Like"}</span>
              </div>
            </div>
            <Link
              href="/blogs"
              className="px-6 py-2 bg-gradient-to-r from-[#FF416C] to-[#0072FF] rounded-full text-white font-semibold hover:opacity-90 transition"
            >
              Read More Blogs
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

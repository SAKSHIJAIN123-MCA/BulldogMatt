"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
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

function BlogCard({ blog }: { blog: Blog }) {
  const [liked, setLiked] = useState(false)

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    setLiked(!liked)
  }

  return (
    <Link href={`/blogs/${blog.slug}`}>
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition duration-300 cursor-pointer h-full flex flex-col">
        {/* Image Header */}
        <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
          {blog.image ? (
            <Image
              src={blog.image || "/placeholder.svg"}
              alt={blog.title}
              fill
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <span className="text-gray-400">No image</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-grow flex flex-col">
          <h3 className="text-2xl font-medium text-white mb-2 line-clamp-2">{blog.title}</h3>
          <p className="text-gray-200 text-sm mb-4 flex-grow line-clamp-3">{blog.description}</p>

          {/* Category Badge */}
          {blog.category && (
            <div className="inline-block mb-3">
              <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded">{blog.category.name}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch("/api/blogs")
        const data = await response.json()
        if (response.ok) {
          setBlogs(data.blogs)
        }
      } catch (error) {
        console.error("Error fetching blogs:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchBlogs()
  }, [])

  return (
    <main className="bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FF416C] to-[#0072FF] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-black text-white mb-2">BLOG</h1>
          <p className="text-white text-lg">Discover insights and knowledge</p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 px-4 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-800 rounded-lg h-96 animate-pulse"></div>
              ))}
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-xl">No blogs found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

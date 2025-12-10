"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"

interface Course {
  id: string
  title: string
  slug: string
  description: string
  featured_image_url: string
  icon?: string
  offering_section?: boolean
}

export default function OfferingsSection() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch("/api/courses")
        if (response.ok) {
          const data = await response.json()
          const offeringCourses = data.filter((course: Course) => course.offering_section)
          setCourses(offeringCourses)
        }
      } catch (error) {
        console.error("Failed to fetch courses:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (courses.length === 0) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      <main id="framework" className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-lg font-medium text-blue-400 uppercase">Redefine Your Wellness Journey</span>
            <h2 className="text-4xl font-extrabold text-white mt-2 mb-4">  Where nutrition, fitness, and mindfulness unite</h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Experience a complete lifestyle transformation with our
              evidence-based health programs. Whether you seek longevity,
              emotional balance, or peak physical performance, we guide you
              toward lasting results.
            </p>
          </div>

          <div className="grid grid-cols-1 place-items-center justify-items-center md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <Link key={course.id} href={`/offerings/${course.slug}`}>
                <article className="bg-gray-800 p-6 rounded-2xl shadow-xl border-t-4 border-blue-400 hover:shadow-2xl hover:shadow-blue-400/20 transition duration-300 ease-in-out w-full max-w-sm cursor-pointer">
                  <div className="flex items-start space-x-3">
                    {course.icon ? (
                      <div className="w-[80px] h-[80px] relative">
                        <Image
                          src={course.icon || "/placeholder.svg"}
                          alt={course.title}
                          width={50}
                          height={50}
                          className="object-cover rounded-full"
                        />
                      </div>
                    ) : (
                      <div className="w-9 h-9 text-blue-400 bg-white rounded-full px-2 py-1 shadow-2xl flex items-center justify-center text-xl">
                        📚
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-white">{course.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm">{course.description}</p>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

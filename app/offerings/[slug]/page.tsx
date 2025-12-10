"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import Image from "next/image"
import { Card } from "@/components/ui/card"

interface Course {
  id: string
  title: string
  slug: string
  description: string
  difficulty_level?: string
  featured_image_url?: string
  icon?: string
  intro_video?: {
    url: string
    videoType: string
  }
  pricing_model?: string
  topics?: Array<{
    title: string
    summary: string
    lessons: Array<{
      name: string
      content: string
      featuredImage?: string
      videoUrl?: string
      videoType?: string
      videoDuration?: {
        hours: number
        minutes: number
        seconds: number
      }
      exerciseFiles?: string[]
    }>
  }>
  additional?: {
    whatWillLearn?: string[]
    totalDuration?: string
    materialsIncluded?: string[]
    requirements?: string
  }
}

export default function CourseDetailsPage() {
  const params = useParams()
  const slug = params.slug as string
  const [course, setCourse] = useState<Course | null>(null)
  const [loading, setLoading] = useState(true)
  const [expandedTopics, setExpandedTopics] = useState<Set<number>>(new Set())

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`/api/courses/${slug}`)
        if (response.ok) {
          const data = await response.json()
          setCourse(data)
        }
      } catch (error) {
        console.error("Failed to fetch offering:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCourse()
  }, [slug])

  const toggleTopic = (index: number) => {
    const newExpanded = new Set(expandedTopics)
    if (newExpanded.has(index)) {
      newExpanded.delete(index)
    } else {
      newExpanded.add(index)
    }
    setExpandedTopics(newExpanded)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!course) {
    return (
      <main className="bg-gray-50 min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Offerings Not Found</h1>
          <Link href="/offerings" className="text-blue-400 hover:text-cyan-500">
            Back to Offerings
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/offerings" className="text-cyan-600 hover:text-cyan-700 mb-6 inline-block font-medium">
            ← Back to Offerings
          </Link>

          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {/* Left Column - Main Content */}
            <div className="md:col-span-2">
              {/* Course Image */}
              {course.featured_image_url && (
                <div className="relative w-full h-96 rounded-2xl overflow-hidden mb-8">
                  <Image
                    src={course.featured_image_url || "/placeholder.svg"}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* Course Title and Description */}
              <h1 className="text-4xl font-black text-gray-900 mb-4 leading-tight">{course.title}</h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">{course.description}</p>

              {/* Info Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                {course.difficulty_level && (
                  <span className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full text-sm">
                    {course.difficulty_level}
                  </span>
                )}
                {course.pricing_model && (
                  <span className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full text-sm">
                    {course.pricing_model}
                  </span>
                )}
                {course.additional?.totalDuration && (
                  <span className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full text-sm">
                    {course.additional.totalDuration}
                  </span>
                )}
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="md:col-span-1">
              <Card className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-2xl p-8 mb-8 text-white border-0">
                <h3 className="text-2xl font-bold mb-3">Subscribe for watching.</h3>
                <p className="text-blue-200 mb-6">Watch our comprehensive Offerings content.</p>
                {course.intro_video?.url ? (
                  <a
                    href={course.intro_video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-white text-blue-900 font-bold py-3 px-4 rounded-xl hover:bg-gray-100 transition flex items-center justify-center gap-2 block text-center"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"></path>
                    </svg>
                    Subscribe For watching
                  </a>
                ) : (
                  <button className="w-full bg-white text-blue-900 font-bold py-3 px-4 rounded-xl hover:bg-gray-100 transition flex items-center justify-center gap-2 cursor-not-allowed opacity-50">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"></path>
                    </svg>
                    No Video Available
                  </button>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Course Curriculum Section */}
      {course.topics && course.topics.length > 0 && (
        <section className="py-10 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-black text-gray-900 mb-12">Offerings Curriculum</h2>
            <div className="space-y-4">
              {course.topics.map((topic, topicIndex) => (
                <div key={topicIndex}>
                  <button
                    onClick={() => toggleTopic(topicIndex)}
                    className="w-full bg-white p-6 rounded-xl border border-gray-200 hover:border-cyan-300 transition cursor-pointer flex items-start justify-between"
                  >
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {topicIndex + 1}. {topic.title}
                      </h3>
                      <p className="text-gray-500 font-medium">{topic.lessons.length} lessons</p>
                    </div>
                    <svg
                      className={`w-6 h-6 text-cyan-500 flex-shrink-0 transition-transform ${
                        expandedTopics.has(topicIndex) ? "rotate-90" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {/* Expanded Lessons */}
                  {expandedTopics.has(topicIndex) && topic.lessons.length > 0 && (
                    <div className="mt-2 space-y-2 bg-gray-50 p-4 rounded-lg">
                      {topic.lessons.map((lesson, lessonIndex) => (
                        <div key={lessonIndex} className="bg-white p-4 rounded border border-gray-200">
                          <h4 className="font-semibold text-gray-900 mb-2">{lesson.name}</h4>
                          <p className="text-sm text-gray-600 mb-3">{lesson.content}</p>

                          {/* Featured Image */}
                          {lesson.featuredImage && (
                            <div className="relative w-full h-32 rounded-lg overflow-hidden mb-3">
                              <Image
                                src={lesson.featuredImage || "/placeholder.svg"}
                                alt={lesson.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}

                          {/* Video Duration */}
                          {lesson.videoDuration && (
                            <p className="text-xs text-gray-500 mb-2">
                              Duration: {lesson.videoDuration.hours}h {lesson.videoDuration.minutes}m{" "}
                              {lesson.videoDuration.seconds}s
                            </p>
                          )}

                          {/* Video Link */}
                          {lesson.videoUrl && (
                            <a
                              href={lesson.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-cyan-600 hover:text-cyan-700 font-medium mb-2 inline-block"
                            >
                              Watch Video →
                            </a>
                          )}

                          {/* Exercise Files */}
                          {lesson.exerciseFiles && lesson.exerciseFiles.length > 0 && (
                            <div className="mt-3">
                              <p className="text-xs font-semibold text-gray-700 mb-1">Exercise Files:</p>
                              <ul className="space-y-1">
                                {lesson.exerciseFiles.map((file, fileIdx) => (
                                  <li key={fileIdx}>
                                    <a
                                      href={file}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-xs text-cyan-600 hover:text-cyan-700 font-medium"
                                    >
                                      📎 {file.split("/").pop()}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Additional Information */}
      {course.additional && (
        <section className="py-10 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              {course.additional.whatWillLearn && course.additional.whatWillLearn.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">What You'll Learn</h3>
                  <ul className="space-y-2">
                    {course.additional.whatWillLearn.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-cyan-500 font-bold mt-1">✓</span>
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {course.additional.materialsIncluded && course.additional.materialsIncluded.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Materials Included</h3>
                  <ul className="space-y-2">
                    {course.additional.materialsIncluded.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-cyan-500 font-bold mt-1">•</span>
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

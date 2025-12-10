"use client"

import { useEffect, useState } from "react"

interface TestimonialData {
  _id: string
  quote: string
  name: string
  title: string
  age: number
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<TestimonialData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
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

    fetchTestimonials()
  }, [])

  if (loading) {
    return (
      <section className="py-20 sm:py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-400">Loading testimonials...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="testimonials" className="py-20 sm:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-lg font-medium text-blue-400 uppercase">Client Transformations</span>
          <h2 className="text-4xl font-extrabold text-white mt-2 mb-4">Real People. Real Progress. Real Results.</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Discover how our personalized coaching and lifestyle programs have empowered individuals to take control of
            their health, boost confidence.
          </p>
        </div>

        {testimonials.length === 0 ? (
          <div className="text-center text-gray-400">
            <p>No testimonials available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial._id}
                className="bg-gray-800 p-6 rounded-2xl shadow-lg border-l-4 border-blue-400 hover:shadow-blue-400/20 transition duration-300 ease-in-out"
              >
                <p className="text-gray-300 italic text-lg mb-4">"{testimonial.quote}"</p>
                <div className="font-bold text-white">
                  - {testimonial.name} — ({testimonial.title}, {testimonial.age})
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

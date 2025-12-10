"use client"

import { useEffect, useState } from "react"

interface Offering {
  _id: string
  badge: string
  title: string
  description: string
  videoUrl: string
}

export default function OfferingsSection() {
  const [offerings, setOfferings] = useState<Offering[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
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

    fetchOfferings()
  }, [])

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <section id="offerings" className="py-20 sm:py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-white mb-4">Real Stories. Real Transformations.</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            See how our clients turned discipline into lifestyle and goals into lasting change. These real experiences
            reflect the power of guided wellness and mindful living.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {offerings.map((offering) => (
            <div
              key={offering._id}
              className="bg-gray-800 p-8 rounded-2xl shadow-2xl shadow-blue-400/30 transition duration-300 hover:scale-[1.02] border border-blue-400/20"
            >
              <span className="text-sm font-semibold text-gray-900 uppercase bg-blue-400 px-3 py-1 rounded-full shadow-md">
                {offering.badge}
              </span>
              <h3 className="text-2xl font-bold mt-4 mb-2 text-white">{offering.title}</h3>
              <p className="text-gray-400 mb-6">{offering.description}</p>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <iframe
                  width="100%"
                  height="215"
                  src={offering.videoUrl}
                  title={offering.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import Link from "next/link"
import Image from "next/image"

const COURSES = [
  {
    id: 1,
    name: "Life as a Project",
    level: "A1-A2",
    slug: "life-as-a-project",
    description: "Master foundations of project planning.",
    fullDescription: "Comprehensive course covering everything you need to master life as a project.",
    image: "/Course1.jpg",
    color: "from-green-400 to-blue-500",
    accentColor: "bg-green-400",
    levelColor: "text-green-600",
    teacher: "Coach Alex",
  },
  {
    id: 2,
    name: "Body Optimization",
    level: "A2-B1",
    slug: "body-optimization",
    description: "Build and optimize your physical health.",
    fullDescription: "Comprehensive course covering everything you need to master body optimization.",
    image: "/Course2.jpg",
    color: "from-red-400 to-pink-500",
    accentColor: "bg-red-400",
    levelColor: "text-red-600",
    teacher: "Coach Alex",
  },
  {
    id: 3,
    name: "Strategic Nutrition",
    level: "B1-B2",
    slug: "strategic-nutrition",
    description: "Optimize nutrition for peak performance.",
    fullDescription: "Comprehensive course covering everything you need to master strategic nutrition.",
    image: "/Course3.jpg",
    color: "from-green-400 to-emerald-500",
    accentColor: "bg-green-500",
    levelColor: "text-green-700",
    teacher: "Coach Alex",
  },
  {
    id: 4,
    name: "Psychological Mastery",
    level: "B2-C1",
    slug: "psychological-mastery",
    description: "Develop mental strength and resilience.",
    fullDescription: "Comprehensive course covering everything you need to master psychological mastery.",
    image: "/Course4.jpg",
    color: "from-purple-400 to-indigo-500",
    accentColor: "bg-purple-400",
    levelColor: "text-purple-600",
    teacher: "Coach Alex",
  },
  {
    id: 5,
    name: "Sleep Management",
    level: "C1-C2",
    slug: "sleep-management",
    description: "Achieve quality sleep and recovery.",
    fullDescription: "Comprehensive course covering everything you need to master sleep management.",
    image: "/Course5.jpg",
    color: "from-blue-400 to-cyan-500",
    accentColor: "bg-blue-400",
    levelColor: "text-blue-600",
    teacher: "Coach Alex",
  },
  {
    id: 6,
    name: "Motivation & Goals",
    level: "Expert",
    slug: "motivation-and-goals",
    description: "Achieve ambitious goals with motivation.",
    fullDescription: "Comprehensive course covering everything you need to master motivation & goals.",
    image: "/Course6.jpg",
    color: "from-orange-400 to-red-500",
    accentColor: "bg-orange-400",
    levelColor: "text-orange-600",
    teacher: "Coach Alex",
  },
]

export default function CoursesPage() {
  return (
    <main> 
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FF416C] to-[#0072FF] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center  ">
          <h1 className="text-5xl font-extrabold text-white mb-6">Courses</h1>
          <p className="text-xl text-gray-100 max-w-3xl mx-auto">
            Master each pillar of the Life Framework with comprehensive, self-paced courses designed for lasting
            transformation.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course) => (
              <Link key={course.id} href={`/courses/${course.slug}`}>
                <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 cursor-pointer h-full flex flex-col hover:scale-105 transform">
                  {/* Level Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <div className="bg-white border-2 border-gray-800 rounded-full px-4 py-1 inline-block">
                      <span className="text-xs font-bold text-gray-800">{course.level}</span>
                    </div>
                  </div>

                  {/* Card Header with Image and Geometric Shapes */}
                  <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    {/* Geometric shape accent */}
                    <div
                      className={`absolute top-0 right-0 w-32 h-32 ${course.accentColor} rounded-bl-3xl opacity-90`}
                    ></div>
                    <div
                      className={`absolute bottom-0 left-0 w-40 h-40 ${course.accentColor} rounded-tr-3xl opacity-20`}
                    ></div>

                    {/* Course Image */}
                    <Image
                      src={course.image || "/placeholder.svg"}
                      alt={course.name}
                      fill
                      className="object-cover w-full h-full"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    {/* Course Title */}
                    <h3 className="text-xl font-bold text-white mb-2">{course.name}</h3>

                    {/* Short Description (5-7 words) */}
                    <p className="text-sm text-white font-medium mb-4">{course.description}</p>

                    {/* Full Description */}
                    {/* <p className="text-gray-600 text-sm mb-6 flex-1">{course.fullDescription}</p> */}

                    {/* Teacher Info */}
                    {/* <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">
                          {course.teacher
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-gray-800">{course.teacher}</span>
                    </div> */}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
       
       <section className="flex flex-col items-center">
        <button className="mb-20 ml-8 px-6 py-2 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white font-light rounded-full text-center hover:from-[#FF4E7A] hover:to-[#005FCC] transition duration-300">
        <Link href="/courses">Explore All Courses</Link>
      </button>
      </section>

       
    </main>
  )
}

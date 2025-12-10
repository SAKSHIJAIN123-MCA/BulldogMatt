import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Course } from "@/models/Course"

export const GET = async (req: NextRequest) => {
  try {
    await connectDB()

    // Get only public courses
    const courses = await Course.find({ visibility: "public" }).populate("categories", "title").sort({ createdAt: -1 })

    const transformedCourses = courses.map((course) => ({
      id: course._id,
      title: course.title,
      slug: course.slug,
      description: course.description,
      difficulty_level: course.difficultyLevel,
      featured_image_url: course.featuredImage,
      icon: course.icon,
      pricing_model: course.pricingModel,
      category_title: course.categories?.[0]?.title || "",
      offering_section: course.offeringSection,
      created_at: course.createdAt,
    }))

    return NextResponse.json(transformedCourses)
  } catch (error) {
    console.error("Get public courses error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

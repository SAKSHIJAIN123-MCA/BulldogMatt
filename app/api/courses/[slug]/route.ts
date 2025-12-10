import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Course } from "@/models/Course"

export const GET = async (req: NextRequest) => {
  try {
    await connectDB()
    const pathname = new URL(req.url).pathname
    const slug = pathname.split("/").pop()

    if (!slug) {
      return NextResponse.json({ error: "Slug required" }, { status: 400 })
    }

    const course = await Course.findOne({ slug, visibility: "public" }).populate("categories", "title")

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    return NextResponse.json({
      id: course._id,
      title: course.title,
      slug: course.slug,
      description: course.description,
      difficulty_level: course.difficultyLevel,
      featured_image_url: course.featuredImage,
      icon: course.icon,
      intro_video: course.introVideo,
      pricing_model: course.pricingModel,
      topics: course.topics,
      offering_section: course.offeringSection,
      additional: course.additional,
      category_title: course.categories?.[0]?.title || "",
    })
  } catch (error) {
    console.error("Get course by slug error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

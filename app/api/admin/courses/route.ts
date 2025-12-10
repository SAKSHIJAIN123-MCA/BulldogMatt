import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Course } from "@/models/Course"
import { withAuth } from "@/lib/middleware"
import { writeFile, mkdir } from "fs/promises"
import path from "path"

// Generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export const GET = withAuth(async (req: NextRequest) => {
  try {
    await connectDB()
    const courses = await Course.find().populate("categories", "title").sort({ createdAt: -1 })

    const transformedCourses = courses.map((course) => ({
      id: course._id,
      title: course.title,
      slug: course.slug,
      description: course.description,
      difficulty_level: course.difficultyLevel,
      visibility: course.visibility,
      featured_image_url: course.featuredImage,
      pricing_model: course.pricingModel,
      category_title: course.categories?.[0]?.title || "",
      created_at: course.createdAt,
    }))

    return NextResponse.json(transformedCourses)
  } catch (error) {
    console.error("Get courses error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
})

export const POST = withAuth(async (req: NextRequest) => {
  try {
    await connectDB()

    const formData = await req.formData()

    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const difficultyLevel = formData.get("difficulty_level") as string
    const visibility = formData.get("visibility") as string
    const pricingModel = formData.get("pricing_model") as string
    const categoryId = formData.get("category_id") as string
    const whatWillLearn = formData.get("what_will_learn") as string
    const totalDuration = formData.get("total_duration") as string
    const materialsIncluded = formData.get("materials_included") as string
    const requirements = formData.get("requirements") as string
    const introVideoUrl = formData.get("intro_video_url") as string
    const offeringSection = formData.get("offering_section") === "true"
    const topicsData = formData.get("topics") as string
    const imageFile = formData.get("featured_image") as File | null
    const iconFile = formData.get("icon") as File | null

    let featuredImage = ""
    let icon = ""

    if (imageFile && imageFile.size > 0) {
      const buffer = Buffer.from(await imageFile.arrayBuffer())
      const filename = `${Date.now()}-${imageFile.name}`
      const uploadsDir = path.join(process.cwd(), "public", "uploads")
      await mkdir(uploadsDir, { recursive: true })
      const filePath = path.join(uploadsDir, filename)
      await writeFile(filePath, buffer)
      featuredImage = `/uploads/${filename}`
    }

    if (iconFile && iconFile.size > 0) {
      const buffer = Buffer.from(await iconFile.arrayBuffer())
      const filename = `icon-${Date.now()}-${iconFile.name}`
      const uploadsDir = path.join(process.cwd(), "public", "uploads")
      await mkdir(uploadsDir, { recursive: true })
      const filePath = path.join(uploadsDir, filename)
      await writeFile(filePath, buffer)
      icon = `/uploads/${filename}`
    }

    // Generate slug from title
    const slug = generateSlug(title)

    const courseData: any = {
      title,
      slug,
      description,
      difficultyLevel,
      visibility,
      featuredImage,
      icon,
      pricingModel,
      offeringSection,
      categories: categoryId ? [categoryId] : [],
      topics: topicsData ? JSON.parse(topicsData) : [],
      additional: {
        whatWillLearn: whatWillLearn ? whatWillLearn.split("\n").filter((item) => item.trim()) : [],
        totalDuration: totalDuration || "",
        materialsIncluded: materialsIncluded ? materialsIncluded.split("\n").filter((item) => item.trim()) : [],
        requirements: requirements || "",
      },
    }

    if (introVideoUrl && introVideoUrl.trim()) {
      courseData.introVideo = {
        url: introVideoUrl.trim(),
        videoType: "url",
      }
    }

    const course = new Course(courseData)
    await course.save()
    await course.populate("categories", "title")

    return NextResponse.json(course)
  } catch (error) {
    console.error("Create course error:", error)
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
})

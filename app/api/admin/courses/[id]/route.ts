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
    const pathname = new URL(req.url).pathname
    const id = pathname.split("/").pop()

    if (!id) {
      return NextResponse.json({ error: "Course ID required" }, { status: 400 })
    }

    const course = await Course.findById(id).populate("categories", "title")

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    return NextResponse.json(course)
  } catch (error) {
    console.error("Get course error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
})

export const PUT = withAuth(async (req: NextRequest) => {
  try {
    await connectDB()
    const pathname = new URL(req.url).pathname
    const id = pathname.split("/").pop()

    if (!id) {
      return NextResponse.json({ error: "Course ID required" }, { status: 400 })
    }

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
    const imageFile = formData.get("featured_image") as File | null
    const iconFile = formData.get("icon") as File | null
    const topicsData = formData.get("topics") as string

    const course = await Course.findById(id)
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    // Handle new featured image upload
    if (imageFile && imageFile.size > 0) {
      const buffer = Buffer.from(await imageFile.arrayBuffer())
      const filename = `${Date.now()}-${imageFile.name}`
      const uploadsDir = path.join(process.cwd(), "public", "uploads")
      await mkdir(uploadsDir, { recursive: true })
      const filePath = path.join(uploadsDir, filename)
      await writeFile(filePath, buffer)
      course.featuredImage = `/uploads/${filename}`
    }

    // Handle new icon upload
    if (iconFile && iconFile.size > 0) {
      const buffer = Buffer.from(await iconFile.arrayBuffer())
      const filename = `icon-${Date.now()}-${iconFile.name}`
      const uploadsDir = path.join(process.cwd(), "public", "uploads")
      await mkdir(uploadsDir, { recursive: true })
      const filePath = path.join(uploadsDir, filename)
      await writeFile(filePath, buffer)
      course.icon = `/uploads/${filename}`
    }

    // Update fields
    course.title = title || course.title
    course.slug = generateSlug(title) || course.slug
    course.description = description || course.description
    course.difficultyLevel = difficultyLevel || course.difficultyLevel
    course.visibility = visibility || course.visibility
    course.pricingModel = pricingModel || course.pricingModel
    course.offeringSection = offeringSection
    course.categories = categoryId ? [categoryId] : course.categories

    if (introVideoUrl && introVideoUrl.trim()) {
      course.introVideo = {
        url: introVideoUrl.trim(),
        videoType: "url",
      }
    }

    if (topicsData) {
      course.topics = JSON.parse(topicsData)
    }

    course.additional = {
      whatWillLearn: whatWillLearn
        ? whatWillLearn.split("\n").filter((item) => item.trim())
        : course.additional?.whatWillLearn || [],
      totalDuration: totalDuration || course.additional?.totalDuration || "",
      materialsIncluded: materialsIncluded
        ? materialsIncluded.split("\n").filter((item) => item.trim())
        : course.additional?.materialsIncluded || [],
      requirements: requirements || course.additional?.requirements || "",
    }

    await course.save()
    await course.populate("categories", "title")

    return NextResponse.json(course)
  } catch (error) {
    console.error("Update course error:", error)
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
})

export const DELETE = withAuth(async (req: NextRequest) => {
  try {
    await connectDB()
    const pathname = new URL(req.url).pathname
    const id = pathname.split("/").pop()

    if (!id) {
      return NextResponse.json({ error: "Course ID required" }, { status: 400 })
    }

    const course = await Course.findByIdAndDelete(id)

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Course deleted successfully" })
  } catch (error) {
    console.error("Delete course error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
})

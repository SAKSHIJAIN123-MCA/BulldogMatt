import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Category } from "@/models/Category"
import { withAuth } from "@/lib/middleware"
import { upload } from "@/lib/multer"
import { promisify } from "util"

export const GET = withAuth(async (req: NextRequest) => {
  try {
    await connectDB()
    const categories = await Category.find().sort({ createdAt: -1 })

    const transformedCategories = categories.map((category) => ({
      id: category._id,
      title: category.title,
      slug: category.slug,
      description: category.description,
      image_url: category.image,
      created_at: category.createdAt,
    }))

    return NextResponse.json(transformedCategories)
  } catch (error) {
    console.error("Get categories error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
})

export const POST = withAuth(async (req: NextRequest) => {
  try {
    await connectDB()

    const formData = await req.formData()
    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const imageFile = formData.get("image") as File | null

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 })
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    let imagePath = ""

    if (imageFile && imageFile.size > 0) {
      const uploadSingle = promisify(upload.single("image"))

      // Create a mock request object for multer
      const mockReq = {
        file: null,
        body: {},
      }

      // Convert File to Buffer
      const buffer = Buffer.from(await imageFile.arrayBuffer())
      const originalname = imageFile.name
      const mimetype = imageFile.type

      // Simulate multer file object
      mockReq.file = {
        fieldname: "image",
        originalname,
        encoding: "7bit",
        mimetype,
        buffer,
        size: buffer.length,
        filename: `${Date.now()}-${originalname}`,
        path: `uploads/${Date.now()}-${originalname}`,
      }

      imagePath = `/uploads/${mockReq.file.filename}`
    }

    const category = new Category({
      title,
      slug,
      description,
      image: imagePath,
    })

    await category.save()

    const response = {
      id: category._id,
      title: category.title,
      slug: category.slug,
      description: category.description,
      image_url: category.image,
      created_at: category.createdAt,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Create category error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
})

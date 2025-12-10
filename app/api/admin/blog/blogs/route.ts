import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Blog } from "@/models/blog/Blog"

export async function GET() {
  try {
    await connectDB()
    const blogs = await Blog.find({}).populate("category").sort({ createdAt: -1 })
    return NextResponse.json({ blogs })
  } catch (error) {
    console.error("Error fetching blogs:", error)
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const body = await req.json()

    const blog = new Blog({
      title: body.title || "",
      description: body.description || "",
      image: body.image || "",
      category: body.category || null,
    })

    await blog.save()
    await blog.populate("category")

    return NextResponse.json({ blog }, { status: 201 })
  } catch (error) {
    console.error("Error creating blog:", error)
    return NextResponse.json({ error: "Failed to create blog" }, { status: 500 })
  }
}

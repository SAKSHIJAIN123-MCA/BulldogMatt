import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Blog } from "@/models/blog/Blog"

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    await connectDB()

    const blog = await Blog.findOne({ slug }).populate("category").lean()

    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 })
    }

    return NextResponse.json({ blog })
  } catch (error) {
    console.error("Error fetching blog:", error)
    return NextResponse.json({ error: "Failed to fetch blog" }, { status: 500 })
  }
}

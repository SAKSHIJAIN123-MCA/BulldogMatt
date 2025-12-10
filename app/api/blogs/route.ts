import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Blog } from "@/models/blog/Blog"

export async function GET(req: NextRequest) {
  try {
    await connectDB()
    const blogs = await Blog.find({}).populate("category").sort({ createdAt: -1 }).lean()

    return NextResponse.json({ blogs })
  } catch (error) {
    console.error("Error fetching blogs:", error)
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 })
  }
}

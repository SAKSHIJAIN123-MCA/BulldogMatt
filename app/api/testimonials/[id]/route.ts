import { connectDB } from "@/lib/db"
import Testimonial from "@/models/Testimonial"
import { type NextRequest, NextResponse } from "next/server"

// GET single testimonial
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    const { id } = await params
    const testimonial = await Testimonial.findById(id)
    if (!testimonial) {
      return NextResponse.json({ error: "Testimonial not found" }, { status: 404 })
    }
    return NextResponse.json(testimonial)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch testimonial" }, { status: 500 })
  }
}

// PUT update testimonial
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    const { id } = await params
    const body = await request.json()
    const testimonial = await Testimonial.findByIdAndUpdate(id, body, {
      new: true,
    })
    if (!testimonial) {
      return NextResponse.json({ error: "Testimonial not found" }, { status: 404 })
    }
    return NextResponse.json(testimonial)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update testimonial" }, { status: 500 })
  }
}

// DELETE testimonial
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    const { id } = await params
    const testimonial = await Testimonial.findByIdAndDelete(id)
    if (!testimonial) {
      return NextResponse.json({ error: "Testimonial not found" }, { status: 404 })
    }
    return NextResponse.json({ message: "Testimonial deleted" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete testimonial" }, { status: 500 })
  }
}

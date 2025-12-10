import { connectDB } from "@/lib/db"
import { FAQ } from "@/models/faq"
import { type NextRequest, NextResponse } from "next/server"

// GET - Fetch single FAQ
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params

    const faq = await FAQ.findById(id)
    if (!faq) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }
    return NextResponse.json(faq)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

// PUT - Update FAQ
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params
    const body = await request.json()

    const faq = await FAQ.findByIdAndUpdate(id, body, { new: true, runValidators: true })
    if (!faq) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }
    return NextResponse.json(faq)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

// DELETE - Remove FAQ
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params

    const result = await FAQ.findByIdAndDelete(id)
    if (!result) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }
    return NextResponse.json({ message: "Deleted successfully" })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

import { connectDB } from "@/lib/db"
import { FAQ } from "@/models/faq"
import { type NextRequest, NextResponse } from "next/server"

// GET - Fetch all FAQs
export async function GET() {
  try {
    await connectDB()
    const faqs = await FAQ.find().sort({ createdAt: -1 })
    return NextResponse.json(faqs)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

// POST - Create new FAQ
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()

    const faq = await FAQ.create(body)
    return NextResponse.json(faq, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

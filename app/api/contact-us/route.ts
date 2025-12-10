import { connectDB } from "@/lib/db"
import { ContactUs } from "@/models/contactUs"
import { type NextRequest, NextResponse } from "next/server"

// POST - Create new contact form submission
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()

    const contactUs = await ContactUs.create(body)
    return NextResponse.json(contactUs, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

// GET - Fetch all contact submissions (for admin)
export async function GET() {
  try {
    await connectDB()
    const submissions = await ContactUs.find().sort({ createdAt: -1 })
    return NextResponse.json(submissions)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

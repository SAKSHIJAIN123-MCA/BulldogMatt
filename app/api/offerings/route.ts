import { connectDB } from "@/lib/db"
import Offering from "@/models/Offering"
import { type NextRequest, NextResponse } from "next/server"

// GET all offerings
export async function GET() {
  try {
    await connectDB()
    const offerings = await Offering.find().sort({ createdAt: -1 })
    return NextResponse.json(offerings)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch offerings" }, { status: 500 })
  }
}

// POST create offering
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()
    const offering = new Offering(body)
    await offering.save()
    return NextResponse.json(offering, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create offering" }, { status: 500 })
  }
}

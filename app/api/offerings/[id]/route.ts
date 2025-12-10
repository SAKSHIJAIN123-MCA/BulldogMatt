import { connectDB } from "@/lib/db"
import Offering from "@/models/Offering"
import { type NextRequest, NextResponse } from "next/server"

// GET single offering
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    const { id } = await params
    const offering = await Offering.findById(id)
    if (!offering) {
      return NextResponse.json({ error: "Offering not found" }, { status: 404 })
    }
    return NextResponse.json(offering)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch offering" }, { status: 500 })
  }
}

// PUT update offering
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    const { id } = await params
    const body = await request.json()
    const offering = await Offering.findByIdAndUpdate(id, body, {
      new: true,
    })
    if (!offering) {
      return NextResponse.json({ error: "Offering not found" }, { status: 404 })
    }
    return NextResponse.json(offering)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update offering" }, { status: 500 })
  }
}

// DELETE offering
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    const { id } = await params
    const offering = await Offering.findByIdAndDelete(id)
    if (!offering) {
      return NextResponse.json({ error: "Offering not found" }, { status: 404 })
    }
    return NextResponse.json({ message: "Offering deleted" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete offering" }, { status: 500 })
  }
}

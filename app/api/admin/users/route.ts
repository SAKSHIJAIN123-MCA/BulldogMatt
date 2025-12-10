import { connectDB } from "@/lib/db"
import User from "@/models/User"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    await connectDB()
    const users = await User.find().sort({ createdAt: -1 }).select("-password")
    return NextResponse.json(users)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
  }
}

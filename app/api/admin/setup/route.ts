import { type NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { connectDB } from "@/lib/db"
import { Admin } from "@/models/Admin"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Setting up admin user...")

    await connectDB()
    console.log("[v0] Database connected")

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: "admin@bulldogmatt.com" })
    if (existingAdmin) {
      console.log("[v0] Admin user already exists")
      return NextResponse.json({ message: "Admin user already exists" })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash("admin123", 12)
    console.log("[v0] Password hashed")

    // Create admin user
    const admin = new Admin({
      email: "admin@bulldogmatt.com",
      password: hashedPassword,
      name: "BulldogMatt Admin",
      role: "admin",
    })

    await admin.save()
    console.log("[v0] Admin user created successfully")

    return NextResponse.json({
      message: "Admin user created successfully",
      email: "admin@bulldogmatt.com",
      password: "admin123",
    })
  } catch (error) {
    console.error("[v0] Setup error:", error)
    return NextResponse.json({ error: "Failed to setup admin user", details: error.message }, { status: 500 })
  }
}

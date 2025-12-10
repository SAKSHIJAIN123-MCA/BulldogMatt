import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Admin } from "@/models/Admin"

export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const adminCount = await Admin.countDocuments()
    const adminUser = await Admin.findOne({ email: "admin@bulldogmatt.com" })

    console.log("[v0] Total admin users:", adminCount)
    console.log("[v0] Admin user exists:", adminUser ? "Yes" : "No")

    return NextResponse.json({
      totalAdmins: adminCount,
      adminExists: !!adminUser,
      adminDetails: adminUser
        ? {
            email: adminUser.email,
            name: adminUser.name,
            createdAt: adminUser.createdAt,
          }
        : null,
    })
  } catch (error) {
    console.error("Check user error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

import { connectDB } from "@/lib/db"
import User from "@/models/User"
import { verifyToken, comparePassword, hashPassword } from "@/lib/auth/auth"
import { type NextRequest, NextResponse } from "next/server"

export async function PUT(request: NextRequest) {
  try {
    const token = request.cookies.get("auth_token")?.value
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { currentPassword, newPassword, confirmPassword } = await request.json()

    if (!currentPassword || !newPassword || !confirmPassword) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 })
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json({ error: "New passwords don't match" }, { status: 400 })
    }

    await connectDB()
    const user = await User.findById(decoded.userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const isPasswordValid = await comparePassword(currentPassword, user.password)
    if (!isPasswordValid) {
      return NextResponse.json({ error: "Current password incorrect" }, { status: 401 })
    }

    const hashedPassword = await hashPassword(newPassword)
    await User.findByIdAndUpdate(decoded.userId, { password: hashedPassword })

    return NextResponse.json({ message: "Password changed successfully" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to change password" }, { status: 500 })
  }
}

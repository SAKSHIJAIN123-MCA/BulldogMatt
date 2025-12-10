import { connectDB } from "@/lib/db"
import User from "@/models/User"
import { hashPassword, generateToken, setAuthCookie } from "@/lib/auth/auth"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const { email, password, confirmPassword } = await request.json()

    if (!email || !password || !confirmPassword) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 })
    }

    if (password !== confirmPassword) {
      return NextResponse.json({ error: "Passwords don't match" }, { status: 400 })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 })
    }

    const hashedPassword = await hashPassword(password)
    const user = new User({ email, password: hashedPassword })
    await user.save()

    const token = generateToken(user._id.toString())

    const response = NextResponse.json(
      { message: "Registration successful", user: { id: user._id, email: user.email } },
      { status: 201 },
    )

    response.headers.set("Set-Cookie", setAuthCookie(token))
    return response
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ error: "Registration failed" }, { status: 500 })
  }
}

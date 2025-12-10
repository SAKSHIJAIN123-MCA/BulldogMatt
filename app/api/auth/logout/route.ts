import { NextResponse } from "next/server"

export async function POST() {
  const response = NextResponse.json({ message: "Logout successful" })
  response.headers.set("Set-Cookie", "auth_token=; Path=/; HttpOnly; Max-Age=0")
  return response
}

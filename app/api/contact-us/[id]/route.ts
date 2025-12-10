import { connectDB } from "@/lib/db"
import { ContactUs } from "@/models/contactUs"
import { type NextRequest, NextResponse } from "next/server"

// DELETE - Remove a contact submission
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params

    const result = await ContactUs.findByIdAndDelete(id)
    if (!result) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }
    return NextResponse.json({ message: "Deleted successfully" })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

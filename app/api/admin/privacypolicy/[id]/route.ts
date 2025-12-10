import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { PrivacyPolicy } from "@/models/privacypolicy";

export async function GET(req: Request, context: any) {
  const { id } = await context.params; // ⭐ FIXED

  await connectDB();
  const policy = await PrivacyPolicy.findById(id);
  return NextResponse.json(policy);
}

export async function PUT(req: Request, context: any) {
  const { id } = await context.params; // ⭐ FIXED

  await connectDB();
  const body = await req.json();

  const policy = await PrivacyPolicy.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(policy);
}

export async function DELETE(req: Request, context: any) {
  const { id } = await context.params; // ⭐ FIXED

  await connectDB();
  await PrivacyPolicy.findByIdAndDelete(id);

  return NextResponse.json({ message: "Deleted" });
}

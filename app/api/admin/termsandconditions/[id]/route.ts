import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { TermsAndConditions } from "@/models/terms-and-conditions";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params; // unwrap the promise
  await connectDB();
  const policy = await TermsAndConditions.findById(id);
  return NextResponse.json(policy);
}

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params; // unwrap the promise
  await connectDB();
  const body = await req.json();
  const policy = await TermsAndConditions.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(policy);
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params; // unwrap the promise
  await connectDB();
  await TermsAndConditions.findByIdAndDelete(id);
  return NextResponse.json({ message: "Deleted" });
}

import mongoose, { Schema, type Document } from "mongoose"

export interface IFAQ extends Document {
  question: string
  answer: string
  createdAt: Date
  updatedAt: Date
}

const FAQSchema = new Schema({
  question: {
    type: String,
    required: [true, "Please provide a question"],
    trim: true,
  },
  answer: {
    type: String,
    required: [true, "Please provide an answer"],
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

export const FAQ = mongoose.models.FAQ || mongoose.model<IFAQ>("FAQ", FAQSchema)

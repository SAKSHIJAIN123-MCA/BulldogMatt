import mongoose, { Schema, type Document } from "mongoose"

export interface IContactUs extends Document {
  name: string
  email: string
  subject: string
  message: string
  createdAt: Date
}

const ContactUsSchema = new Schema({
  name: {
    type: String,
    required: [true, "Please provide a name"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Please provide an email"],
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please provide a valid email"],
  },
  subject: {
    type: String,
    required: [true, "Please provide a subject"],
    trim: true,
  },
  message: {
    type: String,
    required: [true, "Please provide a message"],
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export const ContactUs = mongoose.models.ContactUs || mongoose.model<IContactUs>("ContactUs", ContactUsSchema)

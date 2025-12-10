import mongoose from "mongoose"

const testimonialSchema = new mongoose.Schema(
  {
    quote: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
)

export default mongoose.models.Testimonial || mongoose.model("Testimonial", testimonialSchema)

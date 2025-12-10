import mongoose from "mongoose"

const offeringSchema = new mongoose.Schema(
  {
    badge: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    videoUrl: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
)

export default mongoose.models.Offering || mongoose.model("Offering", offeringSchema)

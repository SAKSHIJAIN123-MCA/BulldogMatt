import mongoose from "mongoose"

const categorySchema = new mongoose.Schema({
  title: {
    type: String,
    default: "",
  },
  name: {
    type: String,
    default: "",
  },
  slug: {
    type: String,
    unique: true,
    sparse: true,
  },
  image: {
    type: String,
    default: "",
  },
  description: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

// Generate slug from name before saving
categorySchema.pre("save", function (next) {
  const nameToUse = this.name || this.title
  if (nameToUse && (!this.slug || this.isModified("name") || this.isModified("title"))) {
    this.slug = nameToUse
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }
  next()
})

export const Category = mongoose.models.Category || mongoose.model("Category", categorySchema)

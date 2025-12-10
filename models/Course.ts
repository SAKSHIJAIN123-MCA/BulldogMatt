import mongoose from "mongoose"

const lessonSchema = new mongoose.Schema({
  name: String,
  content: String,
  featuredImage: String,
  videoUrl: String,
  videoType: String, // 'url' or 'embed'
  videoDuration: {
    hours: Number,
    minutes: Number,
    seconds: Number,
  },
  exerciseFiles: [String],
})

const topicSchema = new mongoose.Schema({
  title: String,
  summary: String,
  lessons: [lessonSchema],
})

const introVideoSchema = new mongoose.Schema(
  {
    url: String,
    videoType: String, // 'url' or 'embed'
  },
  { _id: false },
)

const courseSchema = new mongoose.Schema(
  {
    title: String,
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: String,
    difficultyLevel: {
      type: String,
      enum: ["All Levels", "Beginner", "Intermediate", "Expert"],
    },
    visibility: {
      type: String,
      enum: ["draft", "public"],
      default: "draft",
    },
    featuredImage: String,
    icon: String,
    introVideo: introVideoSchema,
    pricingModel: {
      type: String,
      enum: ["free", "paid"],
      default: "free",
    },
    price: Number,
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],
    topics: [topicSchema],
    offeringSection: {
      type: Boolean,
      default: false,
    },
    additional: {
      whatWillLearn: [String],
      totalDuration: String,
      materialsIncluded: [String],
      requirements: String,
    },
  },
  {
    timestamps: true,
  },
)

export const Course = mongoose.models.Course || mongoose.model("Course", courseSchema)

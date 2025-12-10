"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const COURSES_DATA: Record<string, any> = {
  "life-as-a-project": {
    name: "Life as a Project",
    description: "Master Your Time, Master Your Life",
    fullDescription:
      "Learn how to treat your life as a strategic project. Implement powerful systems for scheduling, time management, advanced goal setting, and productivity techniques to execute your vision with precision.",
    price: "$297",
    duration: "8 weeks",
    lessons: 24,
    image: "📅",
    modules: [
      { title: "Introduction to Life Project Management", lessons: 3 },
      { title: "Time Blocking & Scheduling Systems", lessons: 4 },
      { title: "Advanced Goal Setting Framework", lessons: 4 },
      { title: "Productivity & Execution", lessons: 5 },
      { title: "Tracking & Optimization", lessons: 3 },
      { title: "Case Studies & Real-World Application", lessons: 5 },
    ],
  },
  "body-optimization": {
    name: "Body Optimization",
    description: "Optimize Your Biology, Extend Your Prime",
    fullDescription:
      "Science-backed protocols for longevity, peak fitness, and the strategic use of high-impact supplements and peptides. Transform your physical health with evidence-based strategies.",
    price: "$297",
    duration: "10 weeks",
    lessons: 28,
    image: "💪",
    modules: [
      { title: "Fitness Fundamentals", lessons: 4 },
      { title: "Nutrition & Supplementation", lessons: 5 },
      { title: "Advanced Training Protocols", lessons: 4 },
      { title: "Recovery & Longevity", lessons: 4 },
      { title: "Peptides & Biomarkers", lessons: 4 },
      { title: "Implementation Plan", lessons: 3 },
    ],
  },
  "strategic-nutrition": {
    name: "Strategic Nutrition",
    description: "Fuel Your Brain, Balance Your Body",
    fullDescription:
      "Targeted nutrition plans focusing on neurotransmitter optimization, cognitive function, and meticulous blood sugar/cortisol management. Unlock your brain's full potential through nutrition.",
    price: "$247",
    duration: "8 weeks",
    lessons: 20,
    image: "🥗",
    modules: [
      { title: "Nutrition Fundamentals", lessons: 3 },
      { title: "Brain-Fuel Protocols", lessons: 4 },
      { title: "Blood Sugar Management", lessons: 4 },
      { title: "Ketogenic & Advanced Diets", lessons: 4 },
      { title: "Supplements for Cognition", lessons: 3 },
      { title: "Meal Planning & Recipes", lessons: 2 },
    ],
  },
  "psychological-mastery": {
    name: "Psychological Mastery",
    description: "Rewire Your Mind, Unleash Your Inner Power",
    fullDescription:
      "Deep techniques like inner child work, shadow work, trigger identification, CBT, and daily journaling/mindfulness practices. Master your psychology for unlimited potential.",
    price: "$297",
    duration: "12 weeks",
    lessons: 32,
    image: "🧠",
    modules: [
      { title: "Foundations of Psychology", lessons: 3 },
      { title: "Inner Child Work", lessons: 4 },
      { title: "Shadow Work & Integration", lessons: 4 },
      { title: "Trigger Identification", lessons: 4 },
      { title: "CBT Techniques", lessons: 4 },
      { title: "Daily Mindfulness Practices", lessons: 4 },
      { title: "Integration & Mastery", lessons: 5 },
    ],
  },
  "sleep-management": {
    name: "Sleep Management",
    description: "Restore & Recharge: The Foundation of Performance",
    fullDescription:
      "Establish perfect sleep routines, optimize your circadian rhythm, and utilize targeted supplements for deep, restorative rest. Transform your sleep for better health.",
    price: "$197",
    duration: "6 weeks",
    lessons: 16,
    image: "🌙",
    modules: [
      { title: "Sleep Science Basics", lessons: 3 },
      { title: "Circadian Rhythm Optimization", lessons: 4 },
      { title: "Sleep Environment Setup", lessons: 3 },
      { title: "Sleep Supplements", lessons: 3 },
      { title: "Advanced Sleep Hacks", lessons: 2 },
      { title: "Troubleshooting Sleep Issues", lessons: 1 },
    ],
  },
  "motivation-and-goals": {
    name: "Motivation & Goals",
    description: "Ignite Your Drive, Achieve Your Dreams",
    fullDescription:
      "Leverage cognitive techniques and controlled dopamine utilization to build sustainable self-motivation and accelerate goal achievement. Unlock your true potential.",
    price: "$247",
    duration: "8 weeks",
    lessons: 22,
    image: "🚀",
    modules: [
      { title: "Understanding Motivation", lessons: 3 },
      { title: "Dopamine Optimization", lessons: 4 },
      { title: "Goal Setting Framework", lessons: 4 },
      { title: "Sustaining Motivation", lessons: 4 },
      { title: "Overcoming Obstacles", lessons: 4 },
      { title: "Habit Formation", lessons: 3 },
    ],
  },
  "neuro-conditioning": {
    name: "Neuro-Conditioning",
    description: "Sharpen Your Focus, Strengthen Your Resolve",
    fullDescription:
      "Understand how Martial Arts principles can be applied to life to dramatically improve focus, discipline, and emotional regulation. Master your mind through proven techniques.",
    price: "$297",
    duration: "10 weeks",
    lessons: 26,
    image: "🎯",
    modules: [
      { title: "Introduction to Neuro-Conditioning", lessons: 2 },
      { title: "Martial Arts Philosophy", lessons: 3 },
      { title: "Focus Training", lessons: 4 },
      { title: "Discipline Development", lessons: 4 },
      { title: "Emotional Regulation", lessons: 4 },
      { title: "Advanced Techniques", lessons: 4 },
      { title: "Integration & Mastery", lessons: 3 },
    ],
  },
};

export default function CourseDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const course = COURSES_DATA[slug];

  if (!course) {
    return (
      <main className="bg-[#0a0a0a] min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Course Not Found
          </h1>
          <Link href="/courses" className="text-blue-400 hover:text-cyan-500">
            Back to Courses
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero Section with Sidebar Layout */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/courses"
            className="text-cyan-600 hover:text-cyan-700 mb-6 inline-block font-medium"
          >
            ← Back to Courses
          </Link>

          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {/* Left Column - Hero Banner */}
            <div className="md:col-span-2">
              {/* Course Banner */}
              <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl p-8 mb-8 relative overflow-hidden h-64 flex items-center justify-center">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-4 right-8 text-6xl opacity-30">
                    🎨
                  </div>
                  <div className="absolute bottom-4 left-8 text-6xl opacity-30">
                    ⚙️
                  </div>
                </div>
                <div className="relative z-10 text-center">
                  <div className="text-5xl font-black text-white leading-tight">
                    {course.name.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Chapter Badge */}
              <div className="flex items-center gap-2 text-cyan-600 font-semibold mb-4">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z"></path>
                  <path
                    fillRule="evenodd"
                    d="M3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zm11-3a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                {course.modules.length} Chapters
              </div>

              {/* Course Title and Description */}
              <h1 className="text-4xl font-black text-gray-900 mb-4 leading-tight">
                {course.name}
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {course.fullDescription}
              </p>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full text-sm">
                  Tailwind
                </span>
                <span className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full text-sm">
                  React.js
                </span>
                <span className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full text-sm">
                  Next.js
                </span>
                <span className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full text-sm">
                  Prisma
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mb-12">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-500 rounded-full"
                    style={{ width: "0%" }}
                  ></div>
                </div>
                <p className="text-cyan-600 font-semibold mt-3">0% Complete</p>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="md:col-span-1">
              {/* Continue Watching Card */}
              <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-2xl p-8 mb-8 text-white">
                <h3 className="text-2xl font-bold mb-3">
                  Continue where you left off.
                </h3>
                <p className="text-blue-200 mb-6">
                  Watch from the last completed chapter.
                </p>
                <button className="w-full bg-white text-blue-900 font-bold py-3 px-4 rounded-xl hover:bg-gray-100 transition flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"></path>
                  </svg>
                  Subscribe For watching
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Modules Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-gray-900 mb-12">
            Course Curriculum
          </h2>
          <div className="space-y-4">
            {course.modules.map((module: any, idx: number) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:border-cyan-300 transition cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {idx + 1}. {module.title}
                    </h3>
                    <p className="text-gray-500 font-medium">
                      {module.lessons} lessons
                    </p>
                  </div>
                  <svg
                    className="w-6 h-6 text-cyan-500 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

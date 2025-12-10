"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Upload, Plus, Edit, Trash2 } from "lucide-react"
import Image from "next/image"
import { Checkbox } from "@/components/ui/checkbox"

interface Category {
  id: number
  title: string
}

interface Topic {
  id?: number
  title: string
  summary: string
  lessons: Lesson[]
}

interface Lesson {
  id?: number
  name: string
  content: string
  featuredImage: string
  videoUrl: string
  videoType: string
  videoDuration: {
    hours: number
    minutes: number
    seconds: number
  }
  exerciseFiles: string[]
}

export default function AddCoursePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const editId = searchParams.get("id")

  const [step, setStep] = useState(1)
  const [categories, setCategories] = useState<Category[]>([])
  const [topics, setTopics] = useState<Topic[]>([])
  const [uploading, setUploading] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Course basic info
  const [courseData, setCourseData] = useState({
    title: "",
    description: "",
    difficulty_level: "All Levels",
    visibility: "draft",
    intro_video_url: "",
    intro_video_type: "url",
    pricing_model: "free",
    category_id: "",
    what_will_learn: "",
    total_duration: "",
    materials_included: "",
    requirements: "",
    offering_section: false,
  })

  const [selectedCourseImage, setSelectedCourseImage] = useState<File | null>(null)
  const [selectedLessonImage, setSelectedLessonImage] = useState<File | null>(null)
  const [selectedExerciseFiles, setSelectedExerciseFiles] = useState<File[]>([])
  const [selectedIcon, setSelectedIcon] = useState<File | null>(null)
  const [currentIconUrl, setCurrentIconUrl] = useState<string>("")

  // Dialog states
  const [showTopicDialog, setShowTopicDialog] = useState(false)
  const [showLessonDialog, setShowLessonDialog] = useState(false)
  const [showVideoDialog, setShowVideoDialog] = useState(false)
  const [currentTopicIndex, setCurrentTopicIndex] = useState(-1)
  const [editingLessonIndex, setEditingLessonIndex] = useState(-1)

  // Form states
  const [topicForm, setTopicForm] = useState({ title: "", summary: "" })
  const [lessonForm, setLessonForm] = useState({
    name: "",
    content: "",
    featuredImage: "",
    videoUrl: "",
    videoType: "url",
    videoDuration: { hours: 0, minutes: 0, seconds: 0 },
    exerciseFiles: [] as string[],
  })
  const [videoForm, setVideoForm] = useState({ url: "", embedded_url: "" })

  useEffect(() => {
    fetchCategories()
    if (editId) {
      setIsEditMode(true)
      fetchCourseData(editId)
    }
  }, [editId])

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem("admin_token")
      const response = await fetch("/api/admin/categories", {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (response.ok) {
        const data = await response.json()
        setCategories(data)
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error)
    }
  }

  const fetchCourseData = async (id: string) => {
    try {
      setIsLoading(true)
      const token = localStorage.getItem("admin_token")
      const response = await fetch(`/api/admin/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const course = await response.json()
        setCourseData({
          title: course.title || "",
          description: course.description || "",
          difficulty_level: course.difficultyLevel || "All Levels",
          visibility: course.visibility || "draft",
          intro_video_url: course.introVideo?.url || "",
          intro_video_type: course.introVideo?.type || "url",
          pricing_model: course.pricingModel || "free",
          category_id: course.categories?.[0]?._id || "",
          what_will_learn: course.additional?.whatWillLearn?.join("\n") || "",
          total_duration: course.additional?.totalDuration || "",
          materials_included: course.additional?.materialsIncluded?.join("\n") || "",
          requirements: course.additional?.requirements || "",
          offering_section: course.offeringSection || false,
        })
        setCurrentIconUrl(course.icon || "")
        setTopics(course.topics || [])
      }
    } catch (error) {
      console.error("Failed to fetch course:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCourseImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedCourseImage(file)
    }
  }

  const handleLessonImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedLessonImage(file)
    }
  }

  const handleExerciseFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setSelectedExerciseFiles(files)
  }

  const handleIconSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedIcon(file)
    }
  }

  const addTopic = () => {
    if (!topicForm.title) return

    const newTopic: Topic = {
      title: topicForm.title,
      summary: topicForm.summary,
      lessons: [],
    }

    setTopics([...topics, newTopic])
    setTopicForm({ title: "", summary: "" })
    setShowTopicDialog(false)
  }

  const addLesson = async () => {
    if (currentTopicIndex === -1 || !lessonForm.name) {
      alert("Please enter lesson name")
      return
    }

    const topic = topics[currentTopicIndex]
    if (!topic) return

    try {
      // Upload featured image if selected
      let featuredImageUrl = lessonForm.featuredImage
      if (selectedLessonImage) {
        const imageFormData = new FormData()
        imageFormData.append("file", selectedLessonImage)
        // In a real app, upload to a file service
        featuredImageUrl = URL.createObjectURL(selectedLessonImage)
      }

      // Handle exercise files
      let exerciseFileUrls: string[] = []
      if (selectedExerciseFiles.length > 0) {
        exerciseFileUrls = selectedExerciseFiles.map(() => {
          // In a real app, upload to a file service
          return "uploaded-file-url"
        })
      }

      const newLesson = {
        name: lessonForm.name,
        content: lessonForm.content,
        featuredImage: featuredImageUrl,
        videoUrl: lessonForm.videoUrl,
        videoType: lessonForm.videoType,
        videoDuration: lessonForm.videoDuration,
        exerciseFiles: exerciseFileUrls,
      }

      if (editingLessonIndex >= 0) {
        // Edit existing lesson
        topic.lessons[editingLessonIndex] = newLesson
        setEditingLessonIndex(-1)
      } else {
        // Add new lesson
        if (!topic.lessons) {
          topic.lessons = []
        }
        topic.lessons.push(newLesson)
      }

      // Reset form
      setLessonForm({
        name: "",
        content: "",
        featuredImage: "",
        videoUrl: "",
        videoType: "url",
        videoDuration: { hours: 0, minutes: 0, seconds: 0 },
        exerciseFiles: [],
      })
      setSelectedLessonImage(null)
      setSelectedExerciseFiles([])
      setShowLessonDialog(false)
    } catch (error) {
      console.error("Error adding lesson:", error)
      alert("Failed to add lesson")
    }
  }

  const editLesson = (topicIndex: number, lessonIndex: number) => {
    const topic = topics[topicIndex]
    if (topic && topic.lessons && topic.lessons[lessonIndex]) {
      const lesson = topic.lessons[lessonIndex]
      setLessonForm(lesson)
      setCurrentTopicIndex(topicIndex)
      setEditingLessonIndex(lessonIndex)
      setShowLessonDialog(true)
    }
  }

  const deleteLesson = (topicIndex: number, lessonIndex: number) => {
    const topic = topics[topicIndex]
    if (topic && topic.lessons) {
      topic.lessons.splice(lessonIndex, 1)
      setTopics([...topics])
    }
  }

  const handleVideoAdd = () => {
    if (videoForm.url) {
      setCourseData((prev) => ({
        ...prev,
        intro_video_url: videoForm.url,
        intro_video_type: "url",
      }))
    } else if (videoForm.embedded_url) {
      setCourseData((prev) => ({
        ...prev,
        intro_video_url: videoForm.embedded_url,
        intro_video_type: "iframe",
      }))
    }
    setVideoForm({ url: "", embedded_url: "" })
    setShowVideoDialog(false)
  }

  const submitCourse = async () => {
    setUploading(true)
    try {
      const token = localStorage.getItem("admin_token")

      const formData = new FormData()
      formData.append("title", courseData.title)
      formData.append("description", courseData.description)
      formData.append("difficulty_level", courseData.difficulty_level)
      formData.append("visibility", courseData.visibility)
      formData.append("pricing_model", courseData.pricing_model)
      formData.append("category_id", courseData.category_id)
      formData.append("what_will_learn", courseData.what_will_learn)
      formData.append("total_duration", courseData.total_duration)
      formData.append("materials_included", courseData.materials_included)
      formData.append("requirements", courseData.requirements)
      formData.append("intro_video_url", courseData.intro_video_url)
      formData.append("offering_section", courseData.offering_section.toString())
      formData.append("topics", JSON.stringify(topics))

      if (selectedCourseImage) {
        formData.append("featured_image", selectedCourseImage)
      }

      if (selectedIcon) {
        formData.append("icon", selectedIcon)
      }

      const url = isEditMode ? `/api/admin/courses/${editId}` : "/api/admin/courses"
      const method = isEditMode ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      if (response.ok) {
        router.push("/admin/offering")
      }
    } catch (error) {
      console.error("Failed to save course:", error)
    } finally {
      setUploading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{isEditMode ? "Edit Offering" : "Add New Offering"}</h1>
          <p className="text-gray-600 mt-2">
            {isEditMode ? "Update Offering information" : "Create a comprehensive Offering for your students"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Offering Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <Input
                    value={courseData.title}
                    onChange={(e) =>
                      setCourseData((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                    placeholder="Enter Offering title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <Textarea
                    value={courseData.description}
                    onChange={(e) =>
                      setCourseData((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Enter Offering description"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
                    <Select
                      value={courseData.difficulty_level}
                      onValueChange={(value) =>
                        setCourseData((prev) => ({
                          ...prev,
                          difficulty_level: value,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="All Levels">All Levels</SelectItem>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Expert">Expert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Visibility</label>
                    <Select
                      value={courseData.visibility}
                      onValueChange={(value) =>
                        setCourseData((prev) => ({
                          ...prev,
                          visibility: value,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="public">Public</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Featured Image</label>
                  <div className="space-y-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCourseImageSelect}
                      className="hidden"
                      id="course-image-upload"
                    />
                    <label
                      htmlFor="course-image-upload"
                      className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 w-fit"
                    >
                      <Upload className="w-4 h-4" />
                      {selectedCourseImage ? selectedCourseImage.name : "Select Image"}
                    </label>

                    {selectedCourseImage && (
                      <div className="relative w-32 h-20 rounded-lg overflow-hidden">
                        <Image
                          src={URL.createObjectURL(selectedCourseImage) || "/placeholder.svg"}
                          alt="Course preview"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                  <div className="space-y-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleIconSelect}
                      className="hidden"
                      id="icon-upload"
                    />
                    <label
                      htmlFor="icon-upload"
                      className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 w-fit"
                    >
                      <Upload className="w-4 h-4" />
                      {selectedIcon ? selectedIcon.name : "Select Icon"}
                    </label>

                    {(selectedIcon || currentIconUrl) && (
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200">
                        <Image
                          src={selectedIcon ? URL.createObjectURL(selectedIcon) : currentIconUrl}
                          alt="Icon preview"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Intro Video</label>
                  <div className="flex gap-2">
                    <Input
                      value={courseData.intro_video_url}
                      readOnly
                      placeholder="Click on 'Add URL' to upload video"
                      className="flex-1 bg-gray-100 cursor-not-allowed"
                    />
                    <Button type="button" variant="outline" onClick={() => setShowVideoDialog(true)}>
                      Add URL
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pricing Model</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          value="free"
                          checked={courseData.pricing_model === "free"}
                          onChange={(e) =>
                            setCourseData((prev) => ({
                              ...prev,
                              pricing_model: e.target.value,
                            }))
                          }
                        />
                        Free
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          value="paid"
                          checked={courseData.pricing_model === "paid"}
                          onChange={(e) =>
                            setCourseData((prev) => ({
                              ...prev,
                              pricing_model: e.target.value,
                            }))
                          }
                        />
                        Paid
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => setStep(2)} className="bg-[#101828] text-white hover:bg-bluedarklogocolor">
                    Next
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Offering Content
                  <Button
                    onClick={() => setShowTopicDialog(true)}
                    className="bg-[#101828] text-white hover:bg-bluedarklogocolor"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Topic
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                {topics.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No topics added yet. Click "Add Topic" to get started.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {topics.map((topic, index) => (
                      <div key={index} className="border border-gray-300 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-medium">{topic.title}</h3>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setCurrentTopicIndex(index)
                                setShowLessonDialog(true)
                              }}
                            >
                              Add Lesson
                            </Button>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 mb-3">{topic.summary}</p>

                        <div className="space-y-2">
                          {topic.lessons.map((lesson, lessonIndex) => (
                            <div key={lessonIndex} className="flex items-center justify-between bg-blue-50 p-2 rounded">
                              <span className="text-sm">📖 {lesson.name}</span>
                              <div className="flex gap-1">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-6 w-6 p-0"
                                  onClick={() => editLesson(index, lessonIndex)}
                                >
                                  <Edit className="w-3 h-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-6 w-6 p-0 text-red-600"
                                  onClick={() => deleteLesson(index, lessonIndex)}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex justify-between mt-6">
                  <Button onClick={() => setStep(1)} variant="outline">
                    Back
                  </Button>
                  <Button onClick={() => setStep(3)} className="bg-[#101828] text-white hover:bg-bluedarklogocolor">
                    Next
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Additional Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">What Will You Learn</label>
                  <Textarea
                    value={courseData.what_will_learn}
                    onChange={(e) =>
                      setCourseData((prev) => ({
                        ...prev,
                        what_will_learn: e.target.value,
                      }))
                    }
                    placeholder="Enter one point per line"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Total Duration</label>
                  <Input
                    value={courseData.total_duration}
                    onChange={(e) =>
                      setCourseData((prev) => ({
                        ...prev,
                        total_duration: e.target.value,
                      }))
                    }
                    placeholder="e.g., 8 weeks"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Materials Included</label>
                  <Textarea
                    value={courseData.materials_included}
                    onChange={(e) =>
                      setCourseData((prev) => ({
                        ...prev,
                        materials_included: e.target.value,
                      }))
                    }
                    placeholder="Enter one material per line"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
                  <Textarea
                    value={courseData.requirements}
                    onChange={(e) =>
                      setCourseData((prev) => ({
                        ...prev,
                        requirements: e.target.value,
                      }))
                    }
                    placeholder="Enter requirements"
                    rows={3}
                  />
                </div>

                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                  <Checkbox
                    id="offering_section"
                    checked={courseData.offering_section}
                    onCheckedChange={(checked) =>
                      setCourseData((prev) => ({
                        ...prev,
                        offering_section: checked as boolean,
                      }))
                    }
                  />
                  <label htmlFor="offering_section" className="flex flex-col gap-1 cursor-pointer flex-1">
                    <span className="font-medium text-gray-900">Show on Offerings Section</span>
                    <span className="text-sm text-gray-600">
                      When enabled, this Offering will be displayed on the home page offerings section
                    </span>
                  </label>
                </div>

                <div className="flex justify-between mt-6">
                  <Button onClick={() => setStep(2)} variant="outline">
                    Back
                  </Button>
                  <Button
                    onClick={submitCourse}
                    disabled={uploading}
                    className="bg-[#101828] text-white hover:bg-bluedarklogocolor"
                  >
                    {uploading ? "Saving..." : isEditMode ? "Update Offering" : "Create Offering"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Progress Bar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        step >= s ? "bg-bluedarklogocolor text-white" : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {s}
                    </div>
                    <span className="text-sm text-gray-600">
                      {s === 1 ? "Basic Info" : s === 2 ? "Content" : "Additional"}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Topic Dialog */}
      <Dialog open={showTopicDialog} onOpenChange={setShowTopicDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Topic</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Topic title"
              value={topicForm.title}
              onChange={(e) => setTopicForm({ ...topicForm, title: e.target.value })}
            />
            <Textarea
              placeholder="Topic summary"
              value={topicForm.summary}
              onChange={(e) => setTopicForm({ ...topicForm, summary: e.target.value })}
              rows={3}
            />
            <Button onClick={addTopic} className="w-full">
              Add Topic
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Lesson Dialog */}
      <Dialog open={showLessonDialog} onOpenChange={setShowLessonDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle>{editingLessonIndex >= 0 ? "Edit Lesson" : "Add Lesson"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Lesson Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Lesson Name *</label>
              <Input
                value={lessonForm.name}
                onChange={(e) => setLessonForm({ ...lessonForm, name: e.target.value })}
                placeholder="Enter lesson name"
              />
            </div>

            {/* Lesson Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Lesson Content</label>
              <Textarea
                value={lessonForm.content}
                onChange={(e) => setLessonForm({ ...lessonForm, content: e.target.value })}
                placeholder="Enter lesson content"
                rows={4}
              />
            </div>

            {/* Featured Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Featured Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleLessonImageSelect}
                className="hidden"
                id="lesson-featured-image"
              />
              <label
                htmlFor="lesson-featured-image"
                className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 w-fit"
              >
                <Upload className="w-4 h-4" />
                {selectedLessonImage ? selectedLessonImage.name : "Select Image"}
              </label>
              {selectedLessonImage && (
                <div className="relative w-24 h-24 rounded-lg overflow-hidden mt-2">
                  <Image
                    src={URL.createObjectURL(selectedLessonImage) || "/placeholder.svg"}
                    alt="Lesson preview"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>

            {/* Video URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Video URL</label>
              <Input
                value={lessonForm.videoUrl}
                onChange={(e) => setLessonForm({ ...lessonForm, videoUrl: e.target.value })}
                placeholder="Enter YouTube or video URL"
              />
            </div>

            {/* Video Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Video Type</label>
              <select
                value={lessonForm.videoType}
                onChange={(e) => setLessonForm({ ...lessonForm, videoType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="url">URL</option>
                <option value="embed">Embed</option>
              </select>
            </div>

            {/* Video Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Video Duration</label>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Hours</label>
                  <Input
                    type="number"
                    value={lessonForm.videoDuration.hours}
                    onChange={(e) =>
                      setLessonForm({
                        ...lessonForm,
                        videoDuration: { ...lessonForm.videoDuration, hours: Number.parseInt(e.target.value) || 0 },
                      })
                    }
                    min="0"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Minutes</label>
                  <Input
                    type="number"
                    value={lessonForm.videoDuration.minutes}
                    onChange={(e) =>
                      setLessonForm({
                        ...lessonForm,
                        videoDuration: { ...lessonForm.videoDuration, minutes: Number.parseInt(e.target.value) || 0 },
                      })
                    }
                    min="0"
                    max="59"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Seconds</label>
                  <Input
                    type="number"
                    value={lessonForm.videoDuration.seconds}
                    onChange={(e) =>
                      setLessonForm({
                        ...lessonForm,
                        videoDuration: { ...lessonForm.videoDuration, seconds: Number.parseInt(e.target.value) || 0 },
                      })
                    }
                    min="0"
                    max="59"
                  />
                </div>
              </div>
            </div>

            {/* Exercise Files Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exercise Files (PDF, DOC)</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                multiple
                onChange={handleExerciseFileSelect}
                className="hidden"
                id="lesson-exercise-files"
              />
              <label
                htmlFor="lesson-exercise-files"
                className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 w-fit"
              >
                <Upload className="w-4 h-4" />
                {selectedExerciseFiles.length > 0 ? `${selectedExerciseFiles.length} file(s) selected` : "Select Files"}
              </label>
              {selectedExerciseFiles.length > 0 && (
                <div className="mt-2 space-y-1">
                  {selectedExerciseFiles.map((file, idx) => (
                    <p key={idx} className="text-sm text-green-600">
                      ✓ {file.name}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowLessonDialog(false)}>
                Cancel
              </Button>
              <Button onClick={addLesson} className="bg-[#5B1D21] text-white hover:bg-[#4a1619]">
                {editingLessonIndex >= 0 ? "Update Lesson" : "Add Lesson"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Video Dialog */}
      <Dialog open={showVideoDialog} onOpenChange={setShowVideoDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Intro Video</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Video URL"
              value={videoForm.url}
              onChange={(e) => setVideoForm({ ...videoForm, url: e.target.value })}
            />
            <Button onClick={handleVideoAdd} className="w-full">
              Add Video
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

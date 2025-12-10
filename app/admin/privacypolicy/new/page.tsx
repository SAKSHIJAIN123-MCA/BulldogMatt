"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// React Quill (SSR safe)
import dynamic from "next/dynamic"
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false })
import "react-quill-new/dist/quill.snow.css"


export default function NewPrivacyPolicy() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
    ],
  }

  const handleCreate = async () => {
    await fetch("/api/admin/privacypolicy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    })
    router.push("/admin/privacypolicy")
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      <div className="flex-1 flex flex-col">
        <main className="flex-1 p-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Create New Privacy Policy</CardTitle>
              <CardDescription>Fill in the details for the new privacy policy.</CardDescription>
            </CardHeader>

            <CardContent className="grid gap-4">
              
              {/* Title Input */}
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter policy title"
                />
              </div>

              {/* Description (React Quill) */}
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <ReactQuill
                  theme="snow"
                  value={description}
                  onChange={setDescription}
                  modules={modules}
                  placeholder="Enter policy description..."
                />
              </div>

            </CardContent>

            <CardFooter>
              <Button
                className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white transition-all mt-8"
                onClick={handleCreate}
              >
                Create Policy
              </Button>
            </CardFooter>

          </Card>
        </main>
      </div>
    </div>
  )
}

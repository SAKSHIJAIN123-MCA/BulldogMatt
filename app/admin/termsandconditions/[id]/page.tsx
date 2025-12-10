"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import dynamic from "next/dynamic";
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "react-quill-new/dist/quill.snow.css";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function EditTermsAndConditions() {
  const { id } = useParams();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState(""); // HTML stored here

  useEffect(() => {
    if (id) {
      fetch(`/api/admin/termsandconditions/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setTitle(data.title);
          setDescription(data.description); // Loads HTML into Quill
        });
    }
  }, [id]);

  const handleUpdate = async () => {
    await fetch(`/api/admin/termsandconditions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });

    router.push("/admin/termsandconditions");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="flex flex-col flex-1">
        <main className="flex-1 p-6 overflow-auto">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Edit Terms and Conditions</CardTitle>
              <CardDescription>
                Update the details for this terms and conditions entry.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-4">

              {/* Title */}
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter title"
                />
              </div>

              {/* Description */}
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <ReactQuill
                  theme="snow"
                  value={description}
                  onChange={setDescription}
                  className="bg-white"
                />
              </div>

            </CardContent>

            <CardFooter>
              <Button
                className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white transition-all mt-8"
                onClick={handleUpdate}
              >
                Update Entry
              </Button>
            </CardFooter>

          </Card>
        </main>
      </div>
    </div>
  );
}

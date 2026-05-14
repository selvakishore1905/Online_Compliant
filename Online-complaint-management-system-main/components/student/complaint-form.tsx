"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, X } from "lucide-react"

interface ComplaintFormProps {
  onSubmit: (complaint: any) => void
  onCancel: () => void
}

function calculatePriority(title: string, description: string): "Low" | "Medium" | "High" {
  const text = (title + " " + description).toLowerCase()

  const highPriorityKeywords = [
    "urgent",
    "emergency",
    "critical",
    "dangerous",
    "safety",
    "injury",
    "broken",
    "fire",
    "accident",
    "severe",
  ]
  const mediumPriorityKeywords = ["issue", "problem", "broken", "not working", "damaged", "missing", "delay"]

  if (highPriorityKeywords.some((keyword) => text.includes(keyword))) {
    return "High"
  }
  if (mediumPriorityKeywords.some((keyword) => text.includes(keyword))) {
    return "Medium"
  }
  return "Low"
}

export default function ComplaintForm({ onSubmit, onCancel }: ComplaintFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    category: "Academic",
    description: "",
    location: "",
    incidentDate: "",
    incidentTime: "",
    photos: [] as string[],
    isPrivate: false,
    isAnonymous: false,
  })

  const [photoPreview, setPhotoPreview] = useState<string | null>(null)

  const categories = ["Academic", "Infrastructure", "Hostel", "Library", "Administration", "Other"]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader()
        reader.onload = (event) => {
          const base64 = event.target?.result as string
          setFormData((prev) => ({
            ...prev,
            photos: [...prev.photos, base64],
          }))
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const removePhoto = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.title && formData.description && formData.location && formData.incidentDate) {
      const priority = calculatePriority(formData.title, formData.description)

      onSubmit({ ...formData, priority })
      setFormData({
        title: "",
        category: "Academic",
        description: "",
        location: "",
        incidentDate: "",
        incidentTime: "",
        photos: [],
        isPrivate: false,
        isAnonymous: false,
      })
    }
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Submit New Complaint</CardTitle>
        <CardDescription>Describe your issue in detail with location and photos</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Input
                name="title"
                placeholder="Brief title of complaint"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Location (Where did it happen?)</label>
              <Input
                name="location"
                placeholder="e.g., Classroom A-101, Hostel Block B"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Incident Date</label>
              <Input name="incidentDate" type="date" value={formData.incidentDate} onChange={handleChange} required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Incident Time (Optional)</label>
            <Input name="incidentTime" type="time" value={formData.incidentTime} onChange={handleChange} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              name="description"
              placeholder="Provide detailed description of your complaint"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              required
            />
          </div>

          <div className="flex flex-col gap-3 p-4">
            <div className="flex items-center gap-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <input
                type="checkbox"
                id="isPrivate"
                name="isPrivate"
                checked={formData.isPrivate}
                onChange={(e) => setFormData((prev) => ({ ...prev, isPrivate: e.target.checked }))}
                className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
              />
              <div className="flex-1">
                <label htmlFor="isPrivate" className="text-sm font-medium text-gray-900">
                  Private Complaint
                </label>
                <p className="text-xs text-gray-600">Only assigned staff and admin can view this complaint</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <input
                type="checkbox"
                id="isAnonymous"
                name="isAnonymous"
                checked={formData.isAnonymous}
                onChange={(e) => setFormData((prev) => ({ ...prev, isAnonymous: e.target.checked }))}
                className="w-4 h-4 text-yellow-600 rounded focus:ring-2 focus:ring-yellow-500"
              />
              <div className="flex-1">
                <label htmlFor="isAnonymous" className="text-sm font-medium text-gray-900">
                  Submit Anonymously
                </label>
                <p className="text-xs text-gray-600">
                  Your identity remains completely confidential. Other students can still upvote if they have the same
                  issue.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Upload Photos (Optional)</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-yellow-500 transition">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="photo-upload"
              />
              <label htmlFor="photo-upload" className="cursor-pointer flex flex-col items-center gap-2">
                <Upload className="w-6 h-6 text-gray-400" />
                <span className="text-sm text-gray-600">Click to upload photos or drag and drop</span>
                <span className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</span>
              </label>
            </div>

            {formData.photos.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                {formData.photos.map((photo, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={photo || "/placeholder.svg"}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" className="bg-yellow-500 hover:bg-yellow-600">
              Submit Complaint
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

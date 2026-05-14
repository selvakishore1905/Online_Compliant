"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search, AlertCircle } from 'lucide-react'

interface Complaint {
  id: string
  title: string
  category: string
  description: string
  priority: string
  status: string
  submittedDate: string
  location?: string
  trackingToken?: string
  upvotes?: number
  isAnonymous?: boolean
}

interface TrackComplaintPageProps {
  complaints: Complaint[]
  onBack: () => void
}

export default function TrackComplaintPage({ complaints, onBack }: TrackComplaintPageProps) {
  const [token, setToken] = useState("")
  const [foundComplaint, setFoundComplaint] = useState<Complaint | null>(null)
  const [error, setError] = useState("")

  const handleSearch = () => {
    setError("")
    setFoundComplaint(null)

    if (!token.trim()) {
      setError("Please enter a tracking token")
      return
    }

    const complaint = complaints.find((c) => c.trackingToken === token)

    if (complaint) {
      setFoundComplaint(complaint)
    } else {
      setError("No complaint found with this tracking token. Please check and try again.")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "In Progress":
        return "bg-blue-100 text-blue-800"
      case "Resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-orange-100 text-orange-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-yellow-50 p-4">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-8 gap-2 text-gray-700 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Track Your Anonymous Complaint</CardTitle>
            <CardDescription>
              Enter your tracking token to check the status of your anonymous complaint. Your identity remains completely confidential.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    placeholder="Enter your tracking token (e.g., ABCD-EFGH-IJKL)"
                    value={token}
                    onChange={(e) => setToken(e.target.value.toUpperCase())}
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                    className="border-yellow-200 focus:border-yellow-400 focus:ring-yellow-400"
                  />
                </div>
                <Button
                  onClick={handleSearch}
                  className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold gap-2"
                >
                  <Search className="w-4 h-4" />
                  Search
                </Button>
              </div>

              {error && (
                <div className="flex gap-3 p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {foundComplaint && (
          <Card className="border-2 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-900">Complaint Found</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">{foundComplaint.title}</h3>
                <p className="text-sm text-gray-600">ID: {foundComplaint.id}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-white rounded-lg border border-green-200">
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase">Status</p>
                  <Badge className={`${getStatusColor(foundComplaint.status)} mt-1`}>
                    {foundComplaint.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase">Priority</p>
                  <Badge className={`${getPriorityColor(foundComplaint.priority)} mt-1`}>
                    {foundComplaint.priority}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase">Category</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">{foundComplaint.category}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase">Submitted</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">{foundComplaint.submittedDate}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Description</p>
                <p className="text-gray-700 p-4 bg-white rounded-lg border border-green-200">
                  {foundComplaint.description}
                </p>
              </div>

              {foundComplaint.location && (
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Location</p>
                  <p className="text-gray-700 p-4 bg-white rounded-lg border border-green-200">
                    {foundComplaint.location}
                  </p>
                </div>
              )}

              <div className="p-4 bg-white rounded-lg border border-green-200">
                <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Community Support</p>
                <p className="text-lg font-bold text-yellow-600">
                  {foundComplaint.upvotes || 0} people have expressed "Me Too!"
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  This helps identify how many people are affected by this issue
                </p>
              </div>

              {foundComplaint.status === "Resolved" && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm font-semibold text-blue-900 mb-2">Resolution Feedback</p>
                  <p className="text-sm text-blue-800">
                    This complaint has been resolved. An automated feedback survey has been sent to your email (if provided) to help us improve our services.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {!foundComplaint && !error && (
          <Card className="border-2 border-dashed border-gray-300">
            <CardContent className="py-12 text-center">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Enter your tracking token above to view complaint status</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

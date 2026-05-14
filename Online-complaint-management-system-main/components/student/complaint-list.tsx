"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, MapPin, Calendar, Clock, ImageIcon, ThumbsUp, MessageCircle, Star } from "lucide-react"
import FeedbackModal from "./feedback-modal"

interface Complaint {
  id: string
  title: string
  category: string
  description: string
  priority: string
  status: string
  submittedDate: string
  location?: string
  incidentDate?: string
  incidentTime?: string
  photos?: string[]
  upvotes?: number
  upvotedBy?: string[]
  isAnonymous?: boolean
  isPrivate?: boolean
  feedback?: { rating: number; comment: string }
  submittedBy?: string
  submitterId?: string
}

interface ComplaintListProps {
  complaints: Complaint[]
  onUpvote?: (complaintId: string) => void
  onSubmitFeedback?: (feedback: { id: string; rating: number; comment: string }) => void
  currentUserId?: string
  showAllComplaints?: boolean
}

export default function ComplaintList({
  complaints,
  onUpvote,
  onSubmitFeedback,
  currentUserId,
  showAllComplaints = false,
}: ComplaintListProps) {
  const [visibleFeedbackModal, setVisibleFeedbackModal] = useState<string | null>(null)
  const visibleComplaints = showAllComplaints ? complaints : complaints.filter((c) => !c.isPrivate)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-blue-200 text-blue-900"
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
        return "bg-blue-100 text-blue-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleSubmitFeedback = (complaintId: string, feedback: { rating: number; comment: string }) => {
    if (onSubmitFeedback) {
      onSubmitFeedback({
        id: complaintId,
        rating: feedback.rating,
        comment: feedback.comment,
      })
      setVisibleFeedbackModal(null)
    }
  }

  if (visibleComplaints.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No complaints found</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {visibleComplaints.map((complaint) => {
        const hasUpvoted = currentUserId && complaint.upvotedBy?.includes(currentUserId)
        const isComplaintSubmitter = complaint.submittedById === currentUserId

        return (
          <div key={complaint.id}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{complaint.title}</h3>
                    <p className="text-sm text-gray-600">{complaint.id}</p>
                    {complaint.isAnonymous && (
                      <p className="text-xs text-yellow-600 font-medium mt-1">Submitted Anonymously</p>
                    )}
                  </div>
                  <Badge className={getStatusColor(complaint.status)}>{complaint.status}</Badge>
                </div>

                <p className="text-gray-700 mb-4">{complaint.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
                  {complaint.location && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-700">
                        <strong>Location:</strong> {complaint.location}
                      </span>
                    </div>
                  )}
                  {complaint.incidentDate && (
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-700">
                        <strong>Date:</strong> {complaint.incidentDate}
                      </span>
                    </div>
                  )}
                  {complaint.incidentTime && (
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-700">
                        <strong>Time:</strong> {complaint.incidentTime}
                      </span>
                    </div>
                  )}
                </div>

                {complaint.photos && complaint.photos.length > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <ImageIcon className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-medium text-gray-700">
                        Attached Photos ({complaint.photos.length})
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {complaint.photos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo || "/placeholder.svg"}
                          alt={`Complaint photo ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border border-gray-200 hover:border-yellow-500 transition cursor-pointer"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {complaint.feedback && complaint.status === "Resolved" && (
                  <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-4 h-4 text-green-600 fill-green-600" />
                      <span className="text-sm font-medium text-green-800">Your Feedback</span>
                    </div>
                    <div className="flex gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= complaint.feedback.rating ? "fill-blue-500 text-blue-500" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    {complaint.feedback.comment && (
                      <p className="text-sm text-green-700">{complaint.feedback.comment}</p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 items-center">
                  <Badge variant="outline">{complaint.category}</Badge>
                  <Badge className={getPriorityColor(complaint.priority)}>{complaint.priority}</Badge>
                  <span className="text-xs text-gray-500">Submitted: {complaint.submittedDate}</span>

                  {onUpvote && (
                    <Button
                      size="sm"
                      variant={hasUpvoted ? "default" : "outline"}
                      onClick={() => onUpvote(complaint.id)}
                      className={`ml-auto gap-2 ${
                        hasUpvoted ? "bg-blue-500 hover:bg-blue-600 text-white" : "hover:border-blue-400"
                      }`}
                    >
                      <ThumbsUp className="w-4 h-4" />
                      Me Too! ({complaint.upvotes || 0})
                    </Button>
                  )}

                  {complaint.status === "Resolved" &&
                    !complaint.feedback &&
                    onSubmitFeedback &&
                    isComplaintSubmitter && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setVisibleFeedbackModal(complaint.id)}
                        className="gap-2 hover:border-green-400"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Share Feedback
                      </Button>
                    )}
                </div>
              </CardContent>
            </Card>
            {/* Feedback Modal */}
            <FeedbackModal
              complaintId={complaint.id}
              complaintTitle={complaint.title}
              isOpen={visibleFeedbackModal === complaint.id}
              onClose={() => setVisibleFeedbackModal(null)}
              onSubmit={(feedback) => handleSubmitFeedback(complaint.id, feedback)}
              existingFeedback={complaint.feedback}
            />
          </div>
        )
      })}
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Star } from "lucide-react"

interface FeedbackModalProps {
  complaintId: string
  complaintTitle: string
  isOpen: boolean
  onClose: () => void
  onSubmit: (feedback: { rating: number; comment: string }) => void
  existingFeedback?: { rating: number; comment: string }
}

export default function FeedbackModal({
  complaintId,
  complaintTitle,
  isOpen,
  onClose,
  onSubmit,
  existingFeedback,
}: FeedbackModalProps) {
  const [rating, setRating] = useState(existingFeedback?.rating || 0)
  const [comment, setComment] = useState(existingFeedback?.comment || "")
  const [hoveredRating, setHoveredRating] = useState(0)

  const handleSubmit = () => {
    if (rating === 0) {
      alert("Please select a rating")
      return
    }
    onSubmit({ rating, comment })
    setRating(0)
    setComment("")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="max-w-md w-full">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div>
            <CardTitle>Resolution Feedback</CardTitle>
            <CardDescription className="text-xs mt-1">{complaintTitle}</CardDescription>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Star Rating */}
          <div className="space-y-2">
            <label className="text-sm font-medium">How satisfied are you with the resolution?</label>
            <div className="flex gap-2 justify-center py-4 bg-gray-50 rounded-lg">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= (hoveredRating || rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="text-center text-sm text-gray-600">
              {rating > 0 && (
                <span className="font-medium">
                  {rating === 1 && "Very Unsatisfied"}
                  {rating === 2 && "Unsatisfied"}
                  {rating === 3 && "Neutral"}
                  {rating === 4 && "Satisfied"}
                  {rating === 5 && "Very Satisfied"}
                </span>
              )}
            </div>
          </div>

          {/* Comment Section */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Additional Comments (Optional)</label>
            <textarea
              placeholder="Share your feedback about the resolution..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-yellow-500"
              rows={3}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1 bg-blue-500 hover:bg-blue-600">
              Submit Feedback
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

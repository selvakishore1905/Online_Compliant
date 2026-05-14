"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ThumbsUp, ThumbsDown } from "lucide-react"

interface FeedbackFormProps {
  complaintId: string
  complaintTitle: string
  resolutionNotes?: string
  onSubmitFeedback: (feedback: any) => void
}

export default function FeedbackForm({
  complaintId,
  complaintTitle,
  resolutionNotes,
  onSubmitFeedback,
}: FeedbackFormProps) {
  const [feedbackType, setFeedbackType] = useState<"rating" | "satisfaction">("rating")
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [satisfied, setSatisfied] = useState<boolean | null>(null)
  const [comments, setComments] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    const feedbackData = {
      complaintId,
      feedbackType,
      ...(feedbackType === "rating" && { rating }),
      ...(feedbackType === "satisfaction" && { satisfied }),
      comments,
      submittedAt: new Date().toISOString(),
    }
    onSubmitFeedback(feedbackData)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full border-2 border-green-200">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="text-5xl">✓</div>
            <h2 className="text-2xl font-bold text-green-600">Thank You!</h2>
            <p className="text-gray-600">Your feedback has been successfully submitted.</p>
            <p className="text-sm text-gray-500">This helps us improve our complaint resolution process.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-yellow-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Resolution Feedback</CardTitle>
            <p className="text-sm text-gray-600 mt-2">
              We've resolved your complaint. Please help us by providing feedback.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Complaint Details */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Complaint ID</p>
              <h3 className="font-semibold text-lg mb-3">{complaintTitle}</h3>
              <Badge className="bg-yellow-200 text-yellow-800">{complaintId}</Badge>
              {resolutionNotes && (
                <div className="mt-4 pt-4 border-t border-yellow-200">
                  <p className="text-sm text-gray-600 mb-1">Resolution Notes</p>
                  <p className="text-gray-700">{resolutionNotes}</p>
                </div>
              )}
            </div>

            {/* Feedback Type Selection */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-3 block">
                How would you like to provide feedback?
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setFeedbackType("rating")}
                  className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                    feedbackType === "rating"
                      ? "border-yellow-500 bg-yellow-50"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <Star className="w-5 h-5 mx-auto mb-1 text-yellow-500" />
                  <p className="text-sm font-medium">Star Rating</p>
                </button>
                <button
                  onClick={() => setFeedbackType("satisfaction")}
                  className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                    feedbackType === "satisfaction"
                      ? "border-yellow-500 bg-yellow-50"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <ThumbsUp className="w-5 h-5 mx-auto mb-1 text-green-600" />
                  <p className="text-sm font-medium">Yes/No</p>
                </button>
              </div>
            </div>

            {/* Rating Feedback */}
            {feedbackType === "rating" && (
              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">
                  Rate the resolution quality (1-5 stars)
                </label>
                <div className="flex gap-2 justify-center py-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-10 h-10 ${
                          star <= (hoveredRating || rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-center text-sm text-gray-500 mt-2">
                  {rating > 0 ? `You selected ${rating} star${rating !== 1 ? "s" : ""}` : "Click to rate"}
                </p>
              </div>
            )}

            {/* Satisfaction Feedback */}
            {feedbackType === "satisfaction" && (
              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">
                  Are you satisfied with the resolution?
                </label>
                <div className="flex gap-4">
                  <button
                    onClick={() => setSatisfied(true)}
                    className={`flex-1 p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                      satisfied === true
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <ThumbsUp className={`w-5 h-5 ${satisfied === true ? "text-green-600" : "text-gray-400"}`} />
                    <span className="font-medium">Yes</span>
                  </button>
                  <button
                    onClick={() => setSatisfied(false)}
                    className={`flex-1 p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                      satisfied === false
                        ? "border-red-500 bg-red-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <ThumbsDown className={`w-5 h-5 ${satisfied === false ? "text-red-600" : "text-gray-400"}`} />
                    <span className="font-medium">No</span>
                  </button>
                </div>
              </div>
            )}

            {/* Additional Comments */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Additional Comments (Optional)</label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Tell us more about your experience..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
                rows={4}
              />
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              disabled={feedbackType === "rating" ? rating === 0 : satisfied === null}
              className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-300"
            >
              Submit Feedback
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

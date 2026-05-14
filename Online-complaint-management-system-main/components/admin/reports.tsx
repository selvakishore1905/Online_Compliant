"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Download, Star } from "lucide-react"

interface Complaint {
  id: string
  title: string
  category: string
  description: string
  priority: string
  status: string
  submittedBy: string
  submittedDate: string
  feedback?: { rating: number; comment: string }
}

interface ReportsProps {
  complaints: Complaint[]
}

export default function Reports({ complaints }: ReportsProps) {
  // Calculate statistics
  const totalComplaints = complaints.length
  const resolvedComplaints = complaints.filter((c) => c.status === "Resolved").length
  const pendingComplaints = complaints.filter((c) => c.status === "Pending").length
  const inProgressComplaints = complaints.filter((c) => c.status === "In Progress").length
  const resolutionRate = totalComplaints > 0 ? Math.round((resolvedComplaints / totalComplaints) * 100) : 0

  const complaintsWithFeedback = complaints.filter((c) => c.feedback)
  const averageRating =
    complaintsWithFeedback.length > 0
      ? (
          complaintsWithFeedback.reduce((sum, c) => sum + (c.feedback?.rating || 0), 0) / complaintsWithFeedback.length
        ).toFixed(1)
      : 0
  const satisfactionRate =
    complaintsWithFeedback.length > 0
      ? Math.round(
          (complaintsWithFeedback.filter((c) => (c.feedback?.rating || 0) >= 4).length /
            complaintsWithFeedback.length) *
            100,
        )
      : 0

  // Category breakdown
  const categoryData = complaints.reduce(
    (acc, complaint) => {
      const existing = acc.find((item) => item.name === complaint.category)
      if (existing) {
        existing.value += 1
      } else {
        acc.push({ name: complaint.category, value: 1 })
      }
      return acc
    },
    [] as Array<{ name: string; value: number }>,
  )

  // Priority breakdown
  const priorityData = complaints.reduce(
    (acc, complaint) => {
      const existing = acc.find((item) => item.name === complaint.priority)
      if (existing) {
        existing.value += 1
      } else {
        acc.push({ name: complaint.priority, value: 1 })
      }
      return acc
    },
    [] as Array<{ name: string; value: number }>,
  )

  const feedbackRatingData = [
    { name: "1 Star", value: complaintsWithFeedback.filter((c) => c.feedback?.rating === 1).length },
    { name: "2 Stars", value: complaintsWithFeedback.filter((c) => c.feedback?.rating === 2).length },
    { name: "3 Stars", value: complaintsWithFeedback.filter((c) => c.feedback?.rating === 3).length },
    { name: "4 Stars", value: complaintsWithFeedback.filter((c) => c.feedback?.rating === 4).length },
    { name: "5 Stars", value: complaintsWithFeedback.filter((c) => c.feedback?.rating === 5).length },
  ]

  // Status trend (simulated)
  const statusTrendData = [
    { name: "Pending", value: pendingComplaints },
    { name: "In Progress", value: inProgressComplaints },
    { name: "Resolved", value: resolvedComplaints },
  ]

  const COLORS = ["#fbbf24", "#3b82f6", "#10b981"]

  const downloadReportAsCSV = () => {
    let csv =
      "Complaint ID,Title,Category,Priority,Status,Submitted By,Submitted Date,Feedback Rating,Feedback Comment\n"

    complaints.forEach((complaint) => {
      const feedback = complaint.feedback
      csv += `"${complaint.id}","${complaint.title}","${complaint.category}","${complaint.priority}","${complaint.status}","${complaint.submittedBy}","${complaint.submittedDate}","${feedback?.rating || "N/A"}","${(feedback?.comment || "").replace(/"/g, '""')}"\n`
    })

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `complaint-report-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  const downloadFeedbackSummary = () => {
    let summary = `COMPLAINT FEEDBACK SUMMARY REPORT\n`
    summary += `Generated: ${new Date().toLocaleString()}\n\n`
    summary += `Total Resolved Complaints: ${resolvedComplaints}\n`
    summary += `Total Feedback Submitted: ${complaintsWithFeedback.length}\n`
    summary += `Feedback Response Rate: ${resolvedComplaints > 0 ? Math.round((complaintsWithFeedback.length / resolvedComplaints) * 100) : 0}%\n`
    summary += `Average Rating: ${averageRating} / 5.0\n`
    summary += `Satisfaction Rate (4-5 stars): ${satisfactionRate}%\n\n`
    summary += `DETAILED FEEDBACK:\n`
    summary += `================\n\n`

    complaints
      .filter((c) => c.feedback)
      .forEach((complaint) => {
        summary += `Complaint ID: ${complaint.id}\n`
        summary += `Title: ${complaint.title}\n`
        summary += `Rating: ${"⭐".repeat(complaint.feedback?.rating || 0)}\n`
        summary += `Comment: ${complaint.feedback?.comment || "N/A"}\n`
        summary += `---\n`
      })

    const blob = new Blob([summary], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `feedback-summary-${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  return (
    <div className="space-y-6">
      {/* Download Buttons */}
      <div className="flex gap-2">
        <Button onClick={downloadReportAsCSV} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Download className="w-4 h-4" />
          Download Full Report (CSV)
        </Button>
        <Button onClick={downloadFeedbackSummary} className="gap-2 bg-green-600 hover:bg-green-700">
          <Download className="w-4 h-4" />
          Download Feedback Summary (TXT)
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Complaints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalComplaints}</div>
            <p className="text-xs text-gray-500 mt-1">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Resolution Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{resolutionRate}%</div>
            <p className="text-xs text-gray-500 mt-1">{resolvedComplaints} resolved</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{pendingComplaints}</div>
            <p className="text-xs text-gray-500 mt-1">Awaiting action</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Feedback Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{averageRating}</div>
            <p className="text-xs text-gray-500 mt-1">{complaintsWithFeedback.length} feedbacks</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Complaint Status Distribution</CardTitle>
            <CardDescription>Current status breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusTrendData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusTrendData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Feedback Rating Distribution</CardTitle>
            <CardDescription>Customer satisfaction breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={feedbackRatingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#fbbf24" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Complaints by Category</CardTitle>
          <CardDescription>Distribution across categories</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Priority Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Priority Analysis</CardTitle>
          <CardDescription>Complaints by priority level</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Category Details Table */}
      <Card>
        <CardHeader>
          <CardTitle>Category Summary</CardTitle>
          <CardDescription>Detailed breakdown by category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Category</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Count</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Percentage</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {categoryData.map((category) => {
                  const percentage = totalComplaints > 0 ? Math.round((category.value / totalComplaints) * 100) : 0
                  const categoryComplaints = complaints.filter((c) => c.category === category.name)
                  const resolvedInCategory = categoryComplaints.filter((c) => c.status === "Resolved").length
                  return (
                    <tr key={category.name} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{category.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{category.value}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{percentage}%</td>
                      <td className="px-4 py-3 text-sm">
                        <Badge variant="outline">
                          {resolvedInCategory}/{category.value} resolved
                        </Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {complaintsWithFeedback.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Student Feedback Details</CardTitle>
            <CardDescription>Resolution feedback from students</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Complaint ID</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Title</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Rating</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Comment</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints
                    .filter((c) => c.feedback)
                    .map((complaint) => (
                      <tr key={complaint.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{complaint.id}</td>
                        <td className="px-4 py-3 text-sm text-gray-700 truncate">{complaint.title}</td>
                        <td className="px-4 py-3 text-sm">
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= (complaint.feedback?.rating || 0)
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700 max-w-xs truncate">
                          {complaint.feedback?.comment || "-"}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

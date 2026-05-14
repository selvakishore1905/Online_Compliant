"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { LogOut, Plus, Search } from "lucide-react"
import ComplaintForm from "./complaint-form"
import ComplaintList from "./complaint-list"

interface StudentDashboardProps {
  user: { id: string; name: string; email: string; role: "student" | "admin" }
  onLogout: () => void
  complaints: any[]
  onAddComplaint: (complaint: any) => void
  onUpvoteComplaint?: (complaintId: string) => void
  onSubmitFeedback?: (complaintId: string, feedback: { rating: number; comment: string }) => void
}

export default function StudentDashboard({
  user,
  onLogout,
  complaints,
  onAddComplaint,
  onUpvoteComplaint,
  onSubmitFeedback,
}: StudentDashboardProps) {
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState<"my-complaints" | "all-complaints">("my-complaints")

  const userComplaints = complaints.filter((c) => c.submittedBy === user.name || c.submittedBy === "Anonymous")
  const publicComplaints = complaints.filter((c) => !c.isPrivate)

  const handleSubmitComplaint = (complaint: any) => {
    onAddComplaint(complaint)
    setShowForm(false)
  }

  const filteredMyComplaints = userComplaints.filter(
    (complaint) =>
      complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const filteredPublicComplaints = publicComplaints.filter(
    (complaint) =>
      complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
            <p className="text-sm text-gray-600">Welcome, {user.name}</p>
          </div>
          <Button variant="outline" onClick={onLogout} className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">My Complaints</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{userComplaints.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">
                {userComplaints.filter((c) => c.status === "Pending").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Resolved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {userComplaints.filter((c) => c.status === "Resolved").length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mb-6">
          <Button onClick={() => setShowForm(!showForm)} className="gap-2">
            <Plus className="w-4 h-4" />
            New Complaint
          </Button>
        </div>

        {/* Complaint Form */}
        {showForm && <ComplaintForm onSubmit={handleSubmitComplaint} onCancel={() => setShowForm(false)} />}

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("my-complaints")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === "my-complaints"
                ? "border-yellow-500 text-yellow-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            My Complaints
          </button>
          <button
            onClick={() => setActiveTab("all-complaints")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === "all-complaints"
                ? "border-yellow-500 text-yellow-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Browse Community Issues
          </button>
        </div>

        {/* Search and Filter */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search complaints..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Complaints List */}
        {activeTab === "my-complaints" && (
          <ComplaintList
            complaints={filteredMyComplaints}
            onUpvote={onUpvoteComplaint}
            onSubmitFeedback={onSubmitFeedback}
            currentUserId={user.id}
            showAllComplaints={true}
          />
        )}
        {activeTab === "all-complaints" && (
          <ComplaintList
            complaints={filteredPublicComplaints}
            onUpvote={onUpvoteComplaint}
            onSubmitFeedback={onSubmitFeedback}
            currentUserId={user.id}
          />
        )}
      </main>
    </div>
  )
}

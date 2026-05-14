"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, Users, BarChart3, BookOpen } from "lucide-react"
import ComplaintManagement from "./complaint-management"
import AdminManagement from "./admin-management"
import TeacherManagement from "./teacher-management"
import Reports from "./reports"

interface AdminDashboardProps {
  user: { id: string; name: string; email: string; role: "student" | "admin" | "teacher" }
  onLogout: () => void
  complaints: any[]
  onUpdateComplaint: (id: string, updates: any) => void
  teachers: any[]
  onAddTeacher: (teacher: any) => void
  onRemoveTeacher: (id: string) => void
}

export default function AdminDashboard({
  user,
  onLogout,
  complaints,
  onUpdateComplaint,
  teachers,
  onAddTeacher,
  onRemoveTeacher,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"complaints" | "admins" | "teachers" | "reports">("complaints")

  const topUpvotedComplaints = [...complaints].sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0)).slice(0, 3)
  const anonymousComplaints = complaints.filter((c) => c.isAnonymous).length
  const communityEngagement = complaints.reduce((sum, c) => sum + (c.upvotes || 0), 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Complaints</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{complaints.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">
                {complaints.filter((c) => c.status === "Pending").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">In Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {complaints.filter((c) => c.status === "In Progress").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Resolved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {complaints.filter((c) => c.status === "Resolved").length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Community Engagement Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-2 border-yellow-200 bg-yellow-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">Community Engagement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{communityEngagement}</div>
              <p className="text-xs text-yellow-600 mt-2">Total "Me Too!" upvotes from students</p>
            </CardContent>
          </Card>
          <Card className="border-2 border-purple-200 bg-purple-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">Anonymous Issues</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">{anonymousComplaints}</div>
              <p className="text-xs text-purple-600 mt-2">Public complaints submitted anonymously</p>
            </CardContent>
          </Card>
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Top Priority Issues</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{topUpvotedComplaints[0]?.upvotes || 0}</div>
              <p className="text-xs text-blue-600 mt-2">
                Most upvoted complaint ({topUpvotedComplaints[0]?.title || "N/A"})
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab("complaints")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "complaints"
                ? "border-yellow-500 text-yellow-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Manage Complaints
          </button>
          <button
            onClick={() => setActiveTab("teachers")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
              activeTab === "teachers"
                ? "border-yellow-500 text-yellow-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Teachers
          </button>
          <button
            onClick={() => setActiveTab("admins")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
              activeTab === "admins"
                ? "border-yellow-500 text-yellow-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            <Users className="w-4 h-4" />
            Admin Management
          </button>
          <button
            onClick={() => setActiveTab("reports")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
              activeTab === "reports"
                ? "border-yellow-500 text-yellow-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Reports & Analytics
          </button>
        </div>

        {/* Content */}
        {activeTab === "complaints" && (
          <ComplaintManagement complaints={complaints} onUpdateComplaint={onUpdateComplaint} teachers={teachers} />
        )}
        {activeTab === "teachers" && (
          <TeacherManagement teachers={teachers} onAddTeacher={onAddTeacher} onRemoveTeacher={onRemoveTeacher} />
        )}
        {activeTab === "admins" && <AdminManagement />}
        {activeTab === "reports" && <Reports complaints={complaints} />}
      </main>
    </div>
  )
}

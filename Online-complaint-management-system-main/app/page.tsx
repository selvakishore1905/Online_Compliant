"use client"

import { useState } from "react"
import LoginPage from "@/components/auth/login-page"
import RegisterPage from "@/components/auth/register-page"
import StudentDashboard from "@/components/student/dashboard"
import AdminDashboard from "@/components/admin/dashboard"
import TeacherDashboard from "@/components/teacher/dashboard"
import LandingPage from "@/components/landing-page"
import HomePage from "@/components/home-page"
import TrackComplaintPage from "@/components/track-complaint-page"
import FeedbackForm from "@/components/feedback/feedback-form"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<
    "home" | "landing" | "login" | "register" | "student" | "admin" | "teacher" | "track" | "feedback"
  >("home")
  const [user, setUser] = useState<{
    id: string
    name: string
    email: string
    role: "student" | "admin" | "teacher"
    rollNo?: string
    department?: string
  } | null>(null)

  const [complaints, setComplaints] = useState<any[]>([])
  const [teachers, setTeachers] = useState<any[]>([])
  const [feedbackComplaint, setFeedbackComplaint] = useState<any>(null)
  const [registeredStudents, setRegisteredStudents] = useState<any[]>([])

  const handleLogin = (userData: {
    id: string
    name: string
    email: string
    role: "student" | "admin" | "teacher"
  }) => {
    setUser(userData)
    setCurrentPage(userData.role === "admin" ? "admin" : userData.role === "teacher" ? "teacher" : "student")
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentPage("login")
  }

  const handleAddComplaint = (complaint: any) => {
    const newComplaint = {
      id: `CMP-${Date.now()}`,
      ...complaint,
      submittedBy: complaint.isAnonymous ? "Anonymous" : user?.name || "Unknown",
      submittedById: user?.id || "unknown",
      submittedByEmail: complaint.isAnonymous ? null : user?.email || "Unknown",
      submittedDate: new Date().toLocaleDateString(),
      status: "Pending",
      assignedTo: null,
      upvotes: 0,
      upvotedBy: [],
      isAnonymous: complaint.isAnonymous || false,
      feedbackSubmitted: false,
      feedback: null,
    }
    setComplaints([newComplaint, ...complaints])
  }

  const handleUpdateComplaint = (id: string, updates: any) => {
    setComplaints(
      complaints.map((c) => {
        if (c.id === id) {
          if (updates.status === "Resolved" && c.status !== "Resolved" && c.submittedByEmail) {
            console.log("[v0] Resolution feedback email triggered for complaint:", id)
          }
          return { ...c, ...updates }
        }
        return c
      }),
    )
  }

  const handleSubmitFeedback = (feedback: any) => {
    console.log("[v0] handleSubmitFeedback received:", feedback)
    const complaintId = feedback?.id || feedback?.complaintId
    console.log("[v0] Looking for complaint ID:", complaintId)

    setComplaints((prevComplaints) => {
      const updated = prevComplaints.map((c) => {
        if (c.id === complaintId) {
          console.log("[v0] Found complaint, adding feedback:", feedback)
          return {
            ...c,
            feedbackSubmitted: true,
            feedback: {
              rating: feedback.rating,
              comment: feedback.comment,
            },
          }
        }
        return c
      })
      console.log(
        "[v0] Updated complaints:",
        updated.filter((c) => c.feedback),
      )
      return updated
    })
  }

  const handleUpvoteComplaint = (complaintId: string) => {
    setComplaints(
      complaints.map((c) => {
        if (c.id === complaintId) {
          const userIdentifier = user?.id || "anonymous"
          const hasUpvoted = c.upvotedBy?.includes(userIdentifier)
          return {
            ...c,
            upvotes: hasUpvoted ? c.upvotes - 1 : c.upvotes + 1,
            upvotedBy: hasUpvoted
              ? c.upvotedBy.filter((id: string) => id !== userIdentifier)
              : [...(c.upvotedBy || []), userIdentifier],
          }
        }
        return c
      }),
    )
  }

  const handleAddTeacher = (teacher: any) => {
    const newTeacher = {
      id: `TCH-${Date.now()}`,
      ...teacher,
      assignedComplaints: 0,
      isPrivateStaff: teacher.isPrivateStaff || false,
    }
    setTeachers([...teachers, newTeacher])
  }

  const handleRemoveTeacher = (id: string) => {
    setTeachers(teachers.filter((t) => t.id !== id))
    setComplaints(complaints.map((c) => (c.assignedTo === id ? { ...c, assignedTo: null } : c)))
  }

  const handleRegisterSuccess = (userData: {
    id: string
    name: string
    email: string
    role: "student" | "admin" | "teacher"
    rollNo?: string
    department?: string
  }) => {
    if (userData.role === "student") {
      setRegisteredStudents([...registeredStudents, userData])
    }
    if (userData.role === "teacher") {
      handleAddTeacher({
        name: userData.name,
        email: userData.email,
        department: userData.department || "General",
      })
    }
    handleLogin(userData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950">
      {currentPage === "home" && (
        <HomePage onGetStarted={() => setCurrentPage("login")} onTrackComplaint={() => setCurrentPage("track")} />
      )}
      {currentPage === "landing" && <LandingPage onGetStarted={() => setCurrentPage("login")} />}
      {currentPage === "login" && (
        <LoginPage
          onLoginSuccess={handleLogin}
          onSwitchToRegister={() => setCurrentPage("register")}
          onBackToHome={() => setCurrentPage("home")}
          teachers={teachers}
          registeredStudents={registeredStudents}
        />
      )}
      {currentPage === "register" && (
        <RegisterPage onRegisterSuccess={handleRegisterSuccess} onSwitchToLogin={() => setCurrentPage("login")} />
      )}
      {currentPage === "track" && <TrackComplaintPage complaints={complaints} onBack={() => setCurrentPage("home")} />}
      {currentPage === "feedback" && feedbackComplaint && (
        <FeedbackForm
          complaintId={feedbackComplaint.id}
          complaintTitle={feedbackComplaint.title}
          resolutionNotes={feedbackComplaint.resolutionNotes}
          onSubmitFeedback={handleSubmitFeedback}
        />
      )}
      {user && currentPage === "student" && (
        <StudentDashboard
          user={user}
          onLogout={handleLogout}
          complaints={complaints}
          onAddComplaint={handleAddComplaint}
          onUpvoteComplaint={handleUpvoteComplaint}
          onSubmitFeedback={handleSubmitFeedback}
        />
      )}
      {user && currentPage === "admin" && (
        <AdminDashboard
          user={user}
          onLogout={handleLogout}
          complaints={complaints}
          onUpdateComplaint={handleUpdateComplaint}
          teachers={teachers}
          onAddTeacher={handleAddTeacher}
          onRemoveTeacher={handleRemoveTeacher}
        />
      )}
      {user && currentPage === "teacher" && (
        <TeacherDashboard
          user={user}
          onLogout={handleLogout}
          complaints={complaints.filter((c) => c.assignedTo === user.id || (!c.isPrivate && c.assignedTo === user.id))}
          onUpdateComplaint={handleUpdateComplaint}
        />
      )}
    </div>
  )
}

function generateSecureToken(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  let token = ""
  for (let i = 0; i < 12; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `${token.slice(0, 4)}-${token.slice(4, 8)}-${token.slice(8, 12)}`
}

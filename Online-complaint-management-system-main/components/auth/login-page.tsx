"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, Mail, Lock, ArrowLeft } from "lucide-react"
import { WhistleLogo } from "@/components/ui/whistle-logo"

interface LoginPageProps {
  onLoginSuccess: (user: { id: string; name: string; email: string; role: "student" | "admin" | "teacher" }) => void
  onSwitchToRegister: () => void
  onBackToHome?: () => void
  teachers?: Array<{ id: string; name: string; email: string; password: string; role: string }>
  registeredStudents?: Array<{ id: string; name: string; email: string; role: string }>
}

export default function LoginPage({
  onLoginSuccess,
  onSwitchToRegister,
  onBackToHome,
  teachers = [],
  registeredStudents = [],
}: LoginPageProps) {
  const [loginType, setLoginType] = useState<"select" | "student" | "admin" | "teacher">("select")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  // Demo admin credentials
  const adminCredentials = [
    { username: "admin1", password: "Seshan@123" },
    { username: "admin2", password: "Seshan@123" },
    { username: "admin3", password: "Seshan@123" },
    { username: "admin4", password: "Seshan@123" },
    { username: "admin5", password: "Seshan@123" },
  ]

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 500))

    if (loginType === "admin") {
      const adminUser = adminCredentials.find((admin) => admin.username === email && admin.password === password)
      if (adminUser) {
        onLoginSuccess({
          id: email,
          name: email.charAt(0).toUpperCase() + email.slice(1),
          email: `${email}@college.edu`,
          role: "admin",
        })
        return
      }
      setError("Invalid admin credentials.")
      setLoading(false)
      return
    }

    if (loginType === "teacher") {
      const teacher = teachers.find((t) => t.email === email && t.password === password)
      if (teacher) {
        onLoginSuccess({
          id: teacher.id,
          name: teacher.name,
          email: teacher.email,
          role: "teacher",
        })
        return
      }
      setError("Invalid teacher credentials.")
      setLoading(false)
      return
    }

    if (loginType === "student") {
      const registeredStudent = registeredStudents.find((s) => s.email === email)
      if (!registeredStudent) {
        setError("This email is not registered. Please register first.")
        setLoading(false)
        return
      }
      onLoginSuccess({
        id: email,
        name: registeredStudent.name,
        email: email,
        role: "student",
      })
      return
    }

    setLoading(false)
  }

  if (loginType === "select") {
    return (
      <div
        className="flex items-center justify-center min-h-screen p-4"
        style={{
          backgroundImage: `url('/images/image.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="w-full max-w-md relative z-10">
          {onBackToHome && (
            <button
              onClick={onBackToHome}
              className="flex items-center gap-2 text-white hover:text-yellow-300 mb-6 drop-shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
          )}

          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="bg-yellow-400 rounded-full p-3 shadow-xl">
                <WhistleLogo size="lg" showText={false} />
              </div>
              <div className="bg-gray-900 px-6 py-3 rounded-full shadow-xl">
                <span className="text-white font-bold text-2xl">Whistle</span>
              </div>
            </div>
            <p className="text-white font-semibold text-lg drop-shadow-lg">College Complaint Management System</p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => setLoginType("student")}
              className="w-full p-4 bg-white/95 backdrop-blur-sm border-2 border-yellow-300 rounded-xl hover:border-yellow-400 hover:shadow-lg transition-all text-left"
            >
              <h3 className="font-semibold text-gray-900 mb-1">Student Login</h3>
              <p className="text-sm text-gray-600">Access your complaint dashboard</p>
            </button>

            <button
              onClick={() => setLoginType("teacher")}
              className="w-full p-4 bg-white/95 backdrop-blur-sm border-2 border-blue-300 rounded-xl hover:border-blue-400 hover:shadow-lg transition-all text-left"
            >
              <h3 className="font-semibold text-gray-900 mb-1">Teacher Login</h3>
              <p className="text-sm text-gray-600">Manage assigned complaints</p>
            </button>

            <button
              onClick={() => setLoginType("admin")}
              className="w-full p-4 bg-white/95 backdrop-blur-sm border-2 border-red-300 rounded-xl hover:border-red-400 hover:shadow-lg transition-all text-left"
            >
              <h3 className="font-semibold text-gray-900 mb-1">Admin Login</h3>
              <p className="text-sm text-gray-600">Manage system and users</p>
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-white drop-shadow-lg">
              Don't have an account?{" "}
              <button onClick={onSwitchToRegister} className="text-yellow-300 hover:text-yellow-200 font-semibold">
                Register as Student
              </button>
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="flex items-center justify-center min-h-screen p-4"
      style={{
        backgroundImage: `url('/images/image.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="w-full max-w-md relative z-10">
        <button
          onClick={() => {
            setLoginType("select")
            setEmail("")
            setPassword("")
            setError("")
          }}
          className="flex items-center gap-2 text-white hover:text-yellow-300 mb-6 drop-shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-yellow-400 rounded-full p-3 shadow-xl">
              <WhistleLogo size="md" showText={false} />
            </div>
            <div className="bg-gray-900 px-4 py-2 rounded-lg shadow-xl">
              <span className="text-white font-bold text-xl">Whistle</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
            {loginType === "admin" ? "Admin" : loginType === "teacher" ? "Teacher" : "Student"} Login
          </h1>
          <p className="text-white/90 drop-shadow-lg">Enter your credentials</p>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-yellow-100">
          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="flex gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-900">
                {loginType === "admin" ? "Username" : "Email"}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder={loginType === "admin" ? "Enter admin username" : "Enter your email"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="pl-10 h-11 border-yellow-200 focus:border-yellow-400 focus:ring-yellow-400 rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-900">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="pl-10 h-11 border-yellow-200 focus:border-yellow-400 focus:ring-yellow-400 rounded-lg"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 font-semibold rounded-lg transition-all"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

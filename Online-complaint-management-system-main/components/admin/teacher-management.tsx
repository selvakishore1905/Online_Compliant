"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Plus, Copy, Eye, EyeOff } from "lucide-react"

interface Teacher {
  id: string
  name: string
  email: string
  department: string
  password?: string
  assignedComplaints: number
  isPrivateStaff: boolean
  staffType?: "dayscholar" | "hosteller" | "general"
}

interface TeacherManagementProps {
  teachers: Teacher[]
  onAddTeacher: (teacher: Omit<Teacher, "id" | "assignedComplaints">) => void
  onRemoveTeacher: (id: string) => void
}

export default function TeacherManagement({ teachers, onAddTeacher, onRemoveTeacher }: TeacherManagementProps) {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    isPrivateStaff: false,
    staffType: "general",
  })
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [showPasswords, setShowPasswords] = useState<{ [key: string]: boolean }>({})

  const departments = [
    "IT",
    "CSE",
    "ECE",
    "CCE",
    "AIDS",
    "AIML",
    "CIVIL",
    "MECH",
    "CHEMICAL",
    "EEE",
    "BIO TECH",
    "BIO MEDICAL",
    "CSBS",
  ]

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%"
    let password = ""
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    if (name === "isPrivateStaff") {
      setFormData((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.department) {
      const generatedPassword = generatePassword()
      onAddTeacher({
        name: formData.name,
        email: formData.email,
        department: formData.department,
        password: generatedPassword,
        isPrivateStaff: formData.isPrivateStaff,
        staffType: formData.staffType as "dayscholar" | "hosteller" | "general",
      })
      setFormData({ name: "", email: "", department: "", isPrivateStaff: false, staffType: "general" })
      setShowForm(false)
    }
  }

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-6">
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Teacher</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <Input
                    name="name"
                    placeholder="Teacher name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="teacher@college.edu"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Department</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Staff Type</label>
                <select
                  name="staffType"
                  value={formData.staffType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="general">General (All Complaints)</option>
                  <option value="dayscholar">Dayscholar Issues Handler</option>
                  <option value="hosteller">Hosteller Issues Handler</option>
                </select>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isPrivateStaff"
                  name="isPrivateStaff"
                  checked={formData.isPrivateStaff}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="isPrivateStaff" className="text-sm font-medium text-gray-900">
                  Mark as Private Staff (can handle private complaints)
                </label>
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  Add Teacher
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Button onClick={() => setShowForm(!showForm)} className="gap-2 bg-blue-600 hover:bg-blue-700">
        <Plus className="w-4 h-4" />
        Add Teacher
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teachers.map((teacher) => (
          <Card key={teacher.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg">{teacher.name}</CardTitle>
                    {teacher.staffType && teacher.staffType !== "general" && (
                      <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full capitalize">
                        {teacher.staffType} Handler
                      </span>
                    )}
                    {teacher.isPrivateStaff && (
                      <span className="px-2 py-1 text-xs font-semibold bg-purple-100 text-purple-700 rounded-full">
                        Private Staff
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{teacher.email}</p>
                </div>
                <button onClick={() => onRemoveTeacher(teacher.id)} className="text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Department</p>
                <p className="font-medium">{teacher.department}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Assigned Complaints</p>
                <p className="font-medium text-blue-600">{teacher.assignedComplaints}</p>
              </div>

              {teacher.password && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg space-y-2">
                  <p className="text-sm font-medium text-blue-900">Login Credentials</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-xs text-blue-700">Username</p>
                        <p className="font-mono text-sm text-blue-900">{teacher.email}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(teacher.email, `email-${teacher.id}`)}
                        className="h-8 w-8 p-0"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-xs text-blue-700">Password</p>
                        <p className="font-mono text-sm text-blue-900">
                          {showPasswords[teacher.id] ? teacher.password : "••••••••••"}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            setShowPasswords((prev) => ({
                              ...prev,
                              [teacher.id]: !prev[teacher.id],
                            }))
                          }
                          className="h-8 w-8 p-0"
                        >
                          {showPasswords[teacher.id] ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(teacher.password, `pass-${teacher.id}`)}
                          className="h-8 w-8 p-0"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  {copiedId && (
                    <p className="text-xs text-green-700 font-medium">
                      {copiedId.startsWith("email") ? "Email" : "Password"} copied!
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {teachers.length === 0 && !showForm && (
        <Card>
          <CardContent className="py-8 text-center text-gray-600">
            No teachers added yet. Click "Add Teacher" to get started.
          </CardContent>
        </Card>
      )}
    </div>
  )
}

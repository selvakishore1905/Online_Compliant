"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LogOut, AlertCircle, MapPin, Calendar, Clock, ImageIcon } from "lucide-react"

interface TeacherDashboardProps {
  user: { id: string; name: string; email: string; role: "teacher" }
  onLogout: () => void
  complaints: any[]
  onUpdateComplaint: (id: string, updates: any) => void
}

export default function TeacherDashboard({ user, onLogout, complaints, onUpdateComplaint }: TeacherDashboardProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<any>(null)

  const assignedComplaints = complaints.filter((c) => c.assignedTo === user.id)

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

  const handleEdit = (complaint: any) => {
    setEditingId(complaint.id)
    setEditData({ ...complaint })
  }

  const handleSave = () => {
    if (editingId && editData) {
      onUpdateComplaint(editingId, editData)
      setEditingId(null)
      setEditData(null)
    }
  }

  const pendingCount = assignedComplaints.filter((c) => c.status === "Pending").length
  const inProgressCount = assignedComplaints.filter((c) => c.status === "In Progress").length
  const resolvedCount = assignedComplaints.filter((c) => c.status === "Resolved").length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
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
              <CardTitle className="text-sm font-medium text-gray-600">Total Assigned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{assignedComplaints.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{pendingCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">In Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{inProgressCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Resolved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{resolvedCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Assigned Complaints */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Assigned Complaints</h2>

          {assignedComplaints.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No complaints assigned to you yet</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {assignedComplaints.map((complaint) => (
                <Card key={complaint.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-lg">{complaint.title}</CardTitle>
                          <Badge className={getPriorityColor(complaint.priority)}>{complaint.priority}</Badge>
                        </div>
                        <p className="text-sm text-gray-600">ID: {complaint.id}</p>
                      </div>
                      <Badge className={getStatusColor(complaint.status)}>{complaint.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Description</p>
                      <p className="text-gray-900">{complaint.description}</p>
                    </div>

                    {complaint.isAnonymous && (
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-xs font-semibold text-yellow-900">
                          This complaint was submitted anonymously. Student identity is confidential.
                        </p>
                      </div>
                    )}

                    {(complaint.location || complaint.incidentDate || complaint.incidentTime) && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 bg-gray-50 rounded-lg">
                        {complaint.location && (
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-4 h-4 text-gray-600" />
                            <div>
                              <p className="text-xs text-gray-600">Location</p>
                              <p className="font-medium text-gray-900">{complaint.location}</p>
                            </div>
                          </div>
                        )}
                        {complaint.incidentDate && (
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="w-4 h-4 text-gray-600" />
                            <div>
                              <p className="text-xs text-gray-600">Date</p>
                              <p className="font-medium text-gray-900">{complaint.incidentDate}</p>
                            </div>
                          </div>
                        )}
                        {complaint.incidentTime && (
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-gray-600" />
                            <div>
                              <p className="text-xs text-gray-600">Time</p>
                              <p className="font-medium text-gray-900">{complaint.incidentTime}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {complaint.photos && complaint.photos.length > 0 && (
                      <div>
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
                              className="w-full h-24 object-cover rounded-lg border border-gray-200 hover:border-yellow-500 transition"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Category</p>
                        <p className="font-medium">{complaint.category}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Submitted By</p>
                        <p className="font-medium">
                          {complaint.submittedBy === "Anonymous" ? "Anonymous" : complaint.submittedBy}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Submitted Date</p>
                        <p className="font-medium">{complaint.submittedDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Me Too! Upvotes</p>
                        <p className="font-medium">{complaint.upvotes || 0}</p>
                      </div>
                    </div>

                    {editingId === complaint.id ? (
                      <div className="space-y-3 pt-4 border-t">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Status</label>
                          <select
                            value={editData.status}
                            onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                          </select>
                        </div>
                        <div className="flex gap-2 justify-end">
                          <Button variant="outline" onClick={() => setEditingId(null)}>
                            Cancel
                          </Button>
                          <Button onClick={handleSave} className="bg-yellow-500 hover:bg-yellow-600">
                            Save Changes
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2 justify-end pt-4 border-t">
                        <Button onClick={() => handleEdit(complaint)} className="bg-yellow-500 hover:bg-yellow-600">
                          Update Status
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

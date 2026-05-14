"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Edit2, ImageIcon } from "lucide-react"

interface Complaint {
  id: string
  title: string
  category: string
  description: string
  priority: string
  status: string
  submittedBy: string
  submittedDate: string
  assignedTo?: string
  photos?: string[]
  studentType?: "dayscholar" | "hosteller"
  studentDepartment?: string
}

interface ComplaintManagementProps {
  complaints: Complaint[]
  onUpdateComplaint: (id: string, updates: any) => void
  teachers?: any[]
}

export default function ComplaintManagement({
  complaints,
  onUpdateComplaint,
  teachers = [],
}: ComplaintManagementProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("All")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<any>(null)
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null)
  const [resolutionNotes, setResolutionNotes] = useState("")
  const [showResolutionNotes, setShowResolutionNotes] = useState(false)

  const statuses = ["All", "Pending", "In Progress", "Resolved"]

  const filteredComplaints = complaints.filter(
    (complaint) =>
      (filterStatus === "All" || complaint.status === filterStatus) &&
      (complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.id.toLowerCase().includes(searchTerm.toLowerCase())),
  )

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

  const handleEdit = (complaint: Complaint) => {
    setEditingId(complaint.id)
    setEditData({ ...complaint })
  }

  const getAutoAssignedTeacher = (complaint: Complaint) => {
    const relevantTeachers = teachers.filter((teacher) => {
      if (complaint.studentDepartment && teacher.department !== complaint.studentDepartment) {
        return false
      }

      if (complaint.studentType === "dayscholar" && teacher.staffType === "dayscholar") {
        return true
      }
      if (complaint.studentType === "hosteller" && teacher.staffType === "hosteller") {
        return true
      }
      if (teacher.staffType === "general") {
        return true
      }
      return false
    })

    return relevantTeachers.length > 0
      ? relevantTeachers.reduce((prev, current) =>
          prev.assignedComplaints < current.assignedComplaints ? prev : current,
        )
      : null
  }

  const handleSave = () => {
    if (editingId && editData) {
      if (editData.status === "Resolved" && editData.status !== complaints.find((c) => c.id === editingId)?.status) {
        console.log(`[v0] Sending resolution feedback email for complaint ${editingId}`)
        const feedbackLink = `${window.location.origin}/feedback?complaintId=${editingId}&title=${encodeURIComponent(editData.title)}`
        console.log(`[v0] Feedback link: ${feedbackLink}`)
      }
      onUpdateComplaint(editingId, editData)
      setEditingId(null)
      setEditData(null)
      setShowResolutionNotes(false)
      setResolutionNotes("")
    }
  }

  const getTeacherName = (teacherId: string) => {
    const teacher = teachers.find((t) => t.id === teacherId)
    return teacher ? teacher.name : "Unassigned"
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by title or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {statuses.map((status) => (
            <Button
              key={status}
              variant={filterStatus === status ? "default" : "outline"}
              onClick={() => setFilterStatus(status)}
              size="sm"
              className={filterStatus === status ? "bg-yellow-500 hover:bg-yellow-600" : ""}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredComplaints.map((complaint) => (
          <Card key={complaint.id}>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold">{complaint.title}</h3>
                      <Badge className={getPriorityColor(complaint.priority)}>{complaint.priority}</Badge>
                    </div>
                    <p className="text-sm text-gray-600">ID: {complaint.id}</p>
                  </div>
                  <Badge className={getStatusColor(complaint.status)}>{complaint.status}</Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div>
                    <p className="text-gray-600">Category</p>
                    <p className="font-medium">{complaint.category}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Submitted By</p>
                    <p className="font-medium">{complaint.submittedBy}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Submitted Date</p>
                    <p className="font-medium">{complaint.submittedDate}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Description</p>
                    <p className="font-medium truncate">{complaint.description}</p>
                  </div>
                </div>

                {complaint.photos && complaint.photos.length > 0 && (
                  <div className="border-t pt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <ImageIcon className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-medium">Attached Photos ({complaint.photos.length})</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {complaint.photos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo || "/placeholder.svg"}
                          alt={`Complaint photo ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border border-gray-200 hover:border-yellow-500 transition cursor-pointer"
                          onClick={() => setSelectedComplaint(complaint)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-t pt-4 flex gap-2 justify-end">
                  {editingId === complaint.id ? (
                    <>
                      <div className="flex-1 space-y-2">
                        <select
                          value={editData.status}
                          onChange={(e) => {
                            setEditData({ ...editData, status: e.target.value })
                            if (e.target.value === "Resolved") {
                              setShowResolutionNotes(true)
                            } else {
                              setShowResolutionNotes(false)
                            }
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                        >
                          <option>Pending</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
                        </select>
                        {showResolutionNotes && (
                          <textarea
                            placeholder="Add resolution notes (will be sent in feedback email)..."
                            value={resolutionNotes}
                            onChange={(e) => setResolutionNotes(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                            rows={2}
                          />
                        )}
                        <select
                          value={editData.assignedTo || ""}
                          onChange={(e) => setEditData({ ...editData, assignedTo: e.target.value || null })}
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                        >
                          <option value="">Unassigned</option>
                          {teachers.map((teacher) => (
                            <option key={teacher.id} value={teacher.id}>
                              {teacher.name} ({teacher.department})
                            </option>
                          ))}
                        </select>
                      </div>
                      <Button size="sm" onClick={handleSave} className="bg-yellow-500 hover:bg-yellow-600">
                        Save
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => handleEdit(complaint)}
                      className="bg-yellow-500 hover:bg-yellow-600"
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredComplaints.length === 0 && (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">No complaints found</CardContent>
        </Card>
      )}

      {selectedComplaint && selectedComplaint.photos && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedComplaint(null)}
        >
          <Card className="max-w-2xl w-full">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <h3 className="font-semibold">{selectedComplaint.title} - Photos</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedComplaint.photos.map((photo, index) => (
                    <img
                      key={index}
                      src={photo || "/placeholder.svg"}
                      alt={`Complaint photo ${index + 1}`}
                      className="w-full h-auto rounded-lg border border-gray-200"
                    />
                  ))}
                </div>
                <Button onClick={() => setSelectedComplaint(null)} className="w-full bg-yellow-500 hover:bg-yellow-600">
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

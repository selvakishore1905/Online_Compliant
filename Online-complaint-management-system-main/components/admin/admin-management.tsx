"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, AlertCircle } from "lucide-react"

export default function AdminManagement() {
  const [admins, setAdmins] = useState([
    { id: "1", username: "admin1", email: "admin1@college.edu", createdDate: "2024-01-15" },
    { id: "2", username: "admin2", email: "admin2@college.edu", createdDate: "2024-01-15" },
    { id: "3", username: "admin3", email: "admin3@college.edu", createdDate: "2024-01-15" },
    { id: "4", username: "admin4", email: "admin4@college.edu", createdDate: "2024-01-15" },
    { id: "5", username: "admin5", email: "admin5@college.edu", createdDate: "2024-01-15" },
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [newAdmin, setNewAdmin] = useState({ username: "", email: "", password: "" })
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const handleAddAdmin = () => {
    if (newAdmin.username && newAdmin.email && newAdmin.password) {
      const admin = {
        id: String(admins.length + 1),
        username: newAdmin.username,
        email: newAdmin.email,
        createdDate: new Date().toLocaleDateString(),
      }
      setAdmins([...admins, admin])
      setNewAdmin({ username: "", email: "", password: "" })
      setShowAddForm(false)
    }
  }

  const handleDeleteAdmin = (id: string) => {
    setAdmins(admins.filter((admin) => admin.id !== id))
    setDeleteConfirm(null)
  }

  return (
    <div className="space-y-6">
      {/* Add Admin Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Admin</CardTitle>
            <CardDescription>Create a new admin account</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Username</label>
                  <Input
                    placeholder="admin6"
                    value={newAdmin.username}
                    onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    placeholder="admin@college.edu"
                    value={newAdmin.email}
                    onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Password</label>
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={newAdmin.password}
                  onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAdmin}>Add Admin</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add Admin Button */}
      {!showAddForm && (
        <Button onClick={() => setShowAddForm(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Add New Admin
        </Button>
      )}

      {/* Admins List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {admins.map((admin) => (
          <Card key={admin.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{admin.username}</CardTitle>
                  <CardDescription>{admin.email}</CardDescription>
                </div>
                <Badge variant="outline">Admin</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600 mb-4">Created: {admin.createdDate}</p>
              {deleteConfirm === admin.id ? (
                <div className="bg-red-50 border border-red-200 rounded p-3 mb-3">
                  <div className="flex gap-2 items-start mb-3">
                    <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-red-700">Are you sure you want to delete this admin?</p>
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button size="sm" variant="outline" onClick={() => setDeleteConfirm(null)}>
                      Cancel
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDeleteAdmin(admin.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  size="sm"
                  variant="destructive"
                  className="w-full gap-2"
                  onClick={() => setDeleteConfirm(admin.id)}
                >
                  <Trash2 className="w-4 h-4" />
                  Remove Admin
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

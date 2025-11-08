"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { dataStore } from "@/lib/data-store"
import { Trash2, Plus, Mail } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

interface FacultyManagementProps {
  onDataChange: () => void
}

export default function FacultyManagement({ onDataChange }: FacultyManagementProps) {
  const [open, setOpen] = useState(false)
  const [emailDialogOpen, setEmailDialogOpen] = useState(false)
  const [faculty, setFaculty] = useState(dataStore.getFaculty())
  const { toast } = useToast()
  const [selectedFaculty, setSelectedFaculty] = useState<any>(null)
  const [emailContent, setEmailContent] = useState({
    subject: "",
    message: ""
  })
  const [formData, setFormData] = useState({
    name: "",
    department: "CS",
    maxHoursPerWeek: 20,
  })

  const handleAdd = () => {
    if (!formData.name) return
    dataStore.addFaculty({
      ...formData,
      assignedHours: 0,
      unavailable: [],
    })
    setFaculty(dataStore.getFaculty())
    setFormData({ name: "", department: "CS", maxHoursPerWeek: 20 })
    setOpen(false)
    onDataChange()
  }

  const handleDelete = (id: string) => {
    dataStore.deleteFaculty(id)
    setFaculty(dataStore.getFaculty())
    onDataChange()
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-white">Faculty Members</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Faculty
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700">
            <DialogHeader>
              <DialogTitle className="text-white">Add Faculty Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Dr. Name"
                />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Department</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
                >
                  <option>CS</option>
                  <option>EC</option>
                  <option>ME</option>
                  <option>CE</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Max Hours Per Week</label>
                <Input
                  type="number"
                  value={formData.maxHoursPerWeek}
                  onChange={(e) => setFormData({ ...formData, maxHoursPerWeek: Number.parseInt(e.target.value) })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <Button onClick={handleAdd} className="w-full bg-blue-600 hover:bg-blue-700">
                Add Faculty
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-slate-700/50 border-slate-600 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-600 hover:bg-slate-700/50">
              <TableHead className="text-slate-300">Name</TableHead>
              <TableHead className="text-slate-300">Department</TableHead>
              <TableHead className="text-slate-300">Max Hours/Week</TableHead>
              <TableHead className="text-slate-300">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {faculty.map((f) => (
              <TableRow key={f.id} className="border-slate-600 hover:bg-slate-700/30">
                <TableCell className="text-white">{f.name}</TableCell>
                <TableCell className="text-slate-300">{f.department}</TableCell>
                <TableCell className="text-slate-300">{f.maxHoursPerWeek} hrs</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedFaculty(f);
                        setEmailDialogOpen(true);
                      }}
                      className="text-blue-400 hover:text-blue-300 hover:bg-blue-900/20"
                    >
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(f.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {faculty.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-slate-400 py-8">
                  No faculty members added yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Email Dialog */}
      <Dialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">Send Email to Faculty</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-slate-300 mb-1 block">To</label>
              <Input
                value={selectedFaculty?.email || ""}
                readOnly
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div>
              <label className="text-sm text-slate-300 mb-1 block">Subject</label>
              <Input
                value={emailContent.subject}
                onChange={(e) => setEmailContent({ ...emailContent, subject: e.target.value })}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Enter email subject"
              />
            </div>
            <div>
              <label className="text-sm text-slate-300 mb-1 block">Message</label>
              <Textarea
                value={emailContent.message}
                onChange={(e) => setEmailContent({ ...emailContent, message: e.target.value })}
                className="bg-slate-700 border-slate-600 text-white min-h-[200px]"
                placeholder="Enter your message here..."
              />
            </div>
            <Button
              onClick={async () => {
                try {
                  const response = await fetch('/api/send-email', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                      to: selectedFaculty?.email,
                      subject: emailContent.subject,
                      text: emailContent.message,
                    }),
                  });

                  if (response.ok) {
                    toast({
                      title: "Email Sent",
                      description: "Email has been sent successfully",
                      duration: 3000,
                    });
                    setEmailDialogOpen(false);
                    setEmailContent({ subject: "", message: "" });
                  } else {
                    throw new Error('Failed to send email');
                  }
                } catch (error) {
                  toast({
                    title: "Error",
                    description: "Failed to send email. Please try again.",
                    duration: 3000,
                  });
                }
              }}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Send Email
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

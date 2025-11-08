"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { dataStore } from "@/lib/data-store"
import { Trash2, Plus } from "lucide-react"

interface CourseManagementProps {
  onDataChange: () => void
}

export default function CourseManagement({ onDataChange }: CourseManagementProps) {
  const [open, setOpen] = useState(false)
  const [courses, setCourses] = useState(dataStore.getCourses())
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    department: "CS",
    credits: 3,
    semester: 1,
    hoursPerWeek: 4,
    sections: ["A", "B"],
    faculty: [],
  })

  const handleAdd = () => {
    if (!formData.name || !formData.code) return
    dataStore.addCourse({
      ...formData,
      faculty: dataStore
        .getFaculty()
        .slice(0, 2)
        .map((f) => f.id),
    })
    setCourses(dataStore.getCourses())
    setFormData({
      name: "",
      code: "",
      department: "CS",
      credits: 3,
      semester: 1,
      hoursPerWeek: 4,
      sections: ["A", "B"],
      faculty: [],
    })
    setOpen(false)
    onDataChange()
  }

  const handleDelete = (id: string) => {
    dataStore.deleteCourse(id)
    setCourses(dataStore.getCourses())
    onDataChange()
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-white">Courses</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Course
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700 max-h-96 overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white">Add New Course</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Course Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Data Structures"
                />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Course Code</label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="CS201"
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
                <label className="text-sm text-slate-300 mb-1 block">Credits</label>
                <Input
                  type="number"
                  value={formData.credits}
                  onChange={(e) => setFormData({ ...formData, credits: Number.parseInt(e.target.value) })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Semester</label>
                <Input
                  type="number"
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: Number.parseInt(e.target.value) })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Hours Per Week</label>
                <Input
                  type="number"
                  value={formData.hoursPerWeek}
                  onChange={(e) => setFormData({ ...formData, hoursPerWeek: Number.parseInt(e.target.value) })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <Button onClick={handleAdd} className="w-full bg-blue-600 hover:bg-blue-700">
                Add Course
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-slate-700/50 border-slate-600 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-600 hover:bg-slate-700/50">
              <TableHead className="text-slate-300">Code</TableHead>
              <TableHead className="text-slate-300">Name</TableHead>
              <TableHead className="text-slate-300">Sem</TableHead>
              <TableHead className="text-slate-300">Credits</TableHead>
              <TableHead className="text-slate-300">Hours/Week</TableHead>
              <TableHead className="text-slate-300">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courses.map((c) => (
              <TableRow key={c.id} className="border-slate-600 hover:bg-slate-700/30">
                <TableCell className="text-white font-mono">{c.code}</TableCell>
                <TableCell className="text-slate-300">{c.name}</TableCell>
                <TableCell className="text-slate-300">{c.semester}</TableCell>
                <TableCell className="text-slate-300">{c.credits}</TableCell>
                <TableCell className="text-slate-300">{c.hoursPerWeek}</TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(c.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {courses.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-slate-400 py-8">
                  No courses added yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { dataStore } from "@/lib/data-store"
import { Trash2, Plus } from "lucide-react"

interface ClassroomManagementProps {
  onDataChange: () => void
}

export default function ClassroomManagement({ onDataChange }: ClassroomManagementProps) {
  const [open, setOpen] = useState(false)
  const [classrooms, setClassrooms] = useState(dataStore.getClassrooms())
  const [formData, setFormData] = useState({
    name: "",
    capacity: 30,
    type: "lecture" as "lecture" | "lab",
  })

  const handleAdd = () => {
    if (!formData.name) return
    dataStore.addClassroom({
      ...formData,
      unavailable: [],
    })
    setClassrooms(dataStore.getClassrooms())
    setFormData({ name: "", capacity: 30, type: "lecture" })
    setOpen(false)
    onDataChange()
  }

  const handleDelete = (id: string) => {
    dataStore.deleteClassroom(id)
    setClassrooms(dataStore.getClassrooms())
    onDataChange()
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-white">Classrooms</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Classroom
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700">
            <DialogHeader>
              <DialogTitle className="text-white">Add Classroom</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Room Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Room A101"
                />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Capacity</label>
                <Input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: Number.parseInt(e.target.value) })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as "lecture" | "lab" })}
                  className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
                >
                  <option value="lecture">Lecture Hall</option>
                  <option value="lab">Lab</option>
                </select>
              </div>
              <Button onClick={handleAdd} className="w-full bg-blue-600 hover:bg-blue-700">
                Add Classroom
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-slate-700/50 border-slate-600 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-600 hover:bg-slate-700/50">
              <TableHead className="text-slate-300">Room Name</TableHead>
              <TableHead className="text-slate-300">Capacity</TableHead>
              <TableHead className="text-slate-300">Type</TableHead>
              <TableHead className="text-slate-300">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {classrooms.map((c) => (
              <TableRow key={c.id} className="border-slate-600 hover:bg-slate-700/30">
                <TableCell className="text-white">{c.name}</TableCell>
                <TableCell className="text-slate-300">{c.capacity} students</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${c.type === "lecture" ? "bg-blue-900/50 text-blue-300" : "bg-purple-900/50 text-purple-300"}`}
                  >
                    {c.type === "lecture" ? "Lecture" : "Lab"}
                  </span>
                </TableCell>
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
            {classrooms.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-slate-400 py-8">
                  No classrooms added yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { dataStore } from "@/lib/data-store"
import { Trash2 } from "lucide-react"

export default function TimetableView() {
  const [timetables, setTimetables] = useState(dataStore.getTimetables())
  const [selectedTimetable, setSelectedTimetable] = useState<string | null>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimetables(dataStore.getTimetables())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const handlePublish = (id: string) => {
    const tt = dataStore.getTimetableById(id)
    if (tt) {
      dataStore.updateTimetable(id, { published: true })
      setTimetables(dataStore.getTimetables())
    }
  }

  const handleDelete = (id: string) => {
    dataStore.deleteTimetable(id)
    setTimetables(dataStore.getTimetables())
  }

  const selectedData = selectedTimetable ? dataStore.getTimetableById(selectedTimetable) : null

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Timetable List */}
      <div className="lg:col-span-1">
        <h3 className="text-xl font-semibold text-white mb-4">Generated Timetables</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {timetables.map((tt) => (
            <Card
              key={tt.id}
              className={`bg-slate-700/50 border cursor-pointer transition p-4 ${
                selectedTimetable === tt.id
                  ? "border-blue-500 bg-blue-900/20"
                  : "border-slate-600 hover:border-slate-500"
              }`}
              onClick={() => setSelectedTimetable(tt.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-white text-sm">{tt.name}</p>
                  <p className="text-xs text-slate-400 mt-1">{tt.slots.length} slots scheduled</p>
                  <Badge
                    className={`mt-2 ${tt.published ? "bg-green-900 text-green-300" : "bg-yellow-900 text-yellow-300"}`}
                  >
                    {tt.published ? "Published" : "Draft"}
                  </Badge>
                </div>
                {!tt.published && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePublish(tt.id)
                    }}
                    className="text-blue-400 hover:text-blue-300 hover:bg-blue-900/20"
                  >
                    Publish
                  </Button>
                )}
              </div>
            </Card>
          ))}
          {timetables.length === 0 && (
            <div className="text-center text-slate-400 py-8">No timetables generated yet</div>
          )}
        </div>
      </div>

      {/* Timetable Details */}
      <div className="lg:col-span-2">
        {selectedData ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">{selectedData.name}</h3>
                <p className="text-sm text-slate-400">
                  Created: {new Date(selectedData.createdAt).toLocaleDateString()}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(selectedData.id)}
                className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <Card className="bg-slate-700/50 border-slate-600 overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-600">
                      <TableHead className="text-slate-300">Day</TableHead>
                      <TableHead className="text-slate-300">Time</TableHead>
                      <TableHead className="text-slate-300">Course</TableHead>
                      <TableHead className="text-slate-300">Faculty</TableHead>
                      <TableHead className="text-slate-300">Room</TableHead>
                      <TableHead className="text-slate-300">Section</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedData.slots.map((slot) => {
                      const course = dataStore.getCourses().find((c) => c.id === slot.courseId)
                      const faculty = dataStore.getFaculty().find((f) => f.id === slot.facultyId)
                      const classroom = dataStore.getClassrooms().find((c) => c.id === slot.classroomId)

                      return (
                        <TableRow key={slot.id} className="border-slate-600 hover:bg-slate-700/30">
                          <TableCell className="text-white font-medium">{slot.day}</TableCell>
                          <TableCell className="text-slate-300">{slot.time}</TableCell>
                          <TableCell className="text-slate-300">{course?.code}</TableCell>
                          <TableCell className="text-slate-300">{faculty?.name}</TableCell>
                          <TableCell className="text-slate-300">{classroom?.name}</TableCell>
                          <TableCell className="text-slate-300">{slot.section}</TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </div>
        ) : (
          <div className="flex items-center justify-center h-96 text-slate-400">Select a timetable to view details</div>
        )}
      </div>
    </div>
  )
}

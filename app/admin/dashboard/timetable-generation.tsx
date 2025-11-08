"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { dataStore } from "@/lib/data-store"
import { generateTimetable } from "@/lib/timetable-generator"
import { Zap } from "lucide-react"

interface TimetableGenerationProps {
  onGenerate: () => void
}

export default function TimetableGeneration({ onGenerate }: TimetableGenerationProps) {
  const [department, setDepartment] = useState("CS")
  const [semester, setSemester] = useState(1)
  const [generating, setGenerating] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleGenerate = async () => {
    if (dataStore.getFaculty().length === 0) {
      alert("Please add faculty members first")
      return
    }
    if (dataStore.getCourses().length === 0) {
      alert("Please add courses first")
      return
    }
    if (dataStore.getClassrooms().length === 0) {
      alert("Please add classrooms first")
      return
    }

    setGenerating(true)
    setSuccess(false)

    // Simulate generation time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const schedule = generateTimetable(semester, department)

    if (schedule.length === 0) {
      alert("Failed to generate timetable due to constraints")
      setGenerating(false)
      return
    }

    // Convert schedule to TimeSlot format
    const slots = schedule.map((slot, idx) => ({
      id: `slot-${Date.now()}-${idx}`,
      courseId: slot.courseId,
      facultyId: slot.facultyId,
      classroomId: slot.classroomId,
      day: slot.day,
      time: slot.time,
      duration: 1,
      section: slot.section,
    }))

    const timetable = dataStore.addTimetable({
      name: `${department} Sem ${semester} - ${new Date().toLocaleDateString()}`,
      semester,
      slots,
      published: false,
    })

    setSuccess(true)
    setGenerating(false)
    onGenerate()

    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="text-sm font-medium text-slate-300 mb-2 block">Department</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
          >
            <option value="CS">Computer Science (CS)</option>
            <option value="EC">Electronics (EC)</option>
            <option value="ME">Mechanical (ME)</option>
            <option value="CE">Civil (CE)</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-300 mb-2 block">Semester</label>
          <select
            value={semester}
            onChange={(e) => setSemester(Number.parseInt(e.target.value))}
            className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>
      </div>

      {success && (
        <Alert className="bg-green-900/20 border-green-700 text-green-300">
          <Zap className="h-4 w-4" />
          <AlertDescription>Timetable generated successfully!</AlertDescription>
        </Alert>
      )}

      <Button
        onClick={handleGenerate}
        disabled={generating}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-6 text-lg"
      >
        <Zap className="h-5 w-5 mr-2" />
        {generating ? "Generating..." : "Generate Timetable"}
      </Button>

      <Card className="bg-slate-700/50 border-slate-600 p-6">
        <h3 className="font-semibold text-white mb-4">Generation Status</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-400">Faculty Members:</span>
            <span className="text-white font-semibold">{dataStore.getFaculty().length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Courses:</span>
            <span className="text-white font-semibold">{dataStore.getCourses().length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Classrooms:</span>
            <span className="text-white font-semibold">{dataStore.getClassrooms().length}</span>
          </div>
          <div className="pt-3 border-t border-slate-600 flex justify-between">
            <span className="text-slate-400">Status:</span>
            <span
              className={`font-semibold ${dataStore.getFaculty().length > 0 && dataStore.getCourses().length > 0 && dataStore.getClassrooms().length > 0 ? "text-green-400" : "text-red-400"}`}
            >
              {dataStore.getFaculty().length > 0 &&
              dataStore.getCourses().length > 0 &&
              dataStore.getClassrooms().length > 0
                ? "Ready to Generate"
                : "Missing Data"}
            </span>
          </div>
        </div>
      </Card>
    </div>
  )
}

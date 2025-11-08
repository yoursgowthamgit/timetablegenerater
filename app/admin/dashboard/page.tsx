"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState, useEffect } from "react"
import { dataStore } from "@/lib/data-store"
import FacultyManagement from "./faculty-management"
import CourseManagement from "./course-management"
import ClassroomManagement from "./classroom-management"
import TimetableGeneration from "./timetable-generation"
import TimetableView from "./timetable-view"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [facultyCount, setFacultyCount] = useState(0)
  const [courseCount, setCourseCount] = useState(0)
  const [classroomCount, setClassroomCount] = useState(0)
  const [timetableCount, setTimetableCount] = useState(0)

  useEffect(() => {
    const refreshStats = () => {
      setFacultyCount(dataStore.getFaculty().length)
      setCourseCount(dataStore.getCourses().length)
      setClassroomCount(dataStore.getClassrooms().length)
      setTimetableCount(dataStore.getTimetables().length)
    }
    refreshStats()
  }, [])

  return (
    <ProtectedLayout title="Admin Dashboard" role="admin">
      <div className="space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">Faculty Members</div>
            <div className="text-3xl font-bold text-white">{facultyCount}</div>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">Courses</div>
            <div className="text-3xl font-bold text-white">{courseCount}</div>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">Classrooms</div>
            <div className="text-3xl font-bold text-white">{classroomCount}</div>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">Timetables</div>
            <div className="text-3xl font-bold text-white">{timetableCount}</div>
          </Card>
        </div>

        {/* Management Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="bg-slate-800 rounded-lg border border-slate-700"
        >
          <TabsList className="bg-slate-700 border-b border-slate-600">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="faculty">Faculty</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="classrooms">Classrooms</TabsTrigger>
            <TabsTrigger value="generate">Generate</TabsTrigger>
            <TabsTrigger value="timetables">Timetables</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="p-6">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-white mb-4">Welcome to ATGS Admin Panel</h2>
              <p className="text-slate-400 mb-6">
                Manage faculty, courses, and classrooms to generate optimized timetables
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card
                  className="bg-blue-900/30 border-blue-700/30 p-4 cursor-pointer hover:bg-blue-900/50 transition"
                  onClick={() => setActiveTab("faculty")}
                >
                  <p className="font-semibold text-blue-300 mb-2">Add Faculty</p>
                  <p className="text-sm text-slate-400">Manage teachers and instructors</p>
                </Card>
                <Card
                  className="bg-purple-900/30 border-purple-700/30 p-4 cursor-pointer hover:bg-purple-900/50 transition"
                  onClick={() => setActiveTab("courses")}
                >
                  <p className="font-semibold text-purple-300 mb-2">Add Courses</p>
                  <p className="text-sm text-slate-400">Configure courses and subjects</p>
                </Card>
                <Card
                  className="bg-green-900/30 border-green-700/30 p-4 cursor-pointer hover:bg-green-900/50 transition"
                  onClick={() => setActiveTab("classrooms")}
                >
                  <p className="font-semibold text-green-300 mb-2">Add Classrooms</p>
                  <p className="text-sm text-slate-400">Setup rooms and labs</p>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="faculty" className="p-6">
            <FacultyManagement onDataChange={() => setFacultyCount(dataStore.getFaculty().length)} />
          </TabsContent>

          <TabsContent value="courses" className="p-6">
            <CourseManagement onDataChange={() => setCourseCount(dataStore.getCourses().length)} />
          </TabsContent>

          <TabsContent value="classrooms" className="p-6">
            <ClassroomManagement onDataChange={() => setClassroomCount(dataStore.getClassrooms().length)} />
          </TabsContent>

          <TabsContent value="generate" className="p-6">
            <TimetableGeneration onGenerate={() => setTimetableCount(dataStore.getTimetables().length)} />
          </TabsContent>

          <TabsContent value="timetables" className="p-6">
            <TimetableView />
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedLayout>
  )
}

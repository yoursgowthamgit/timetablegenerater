"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { dataStore } from "@/lib/data-store"
import { useState, useEffect } from "react"
import { Download, Bell, Calendar } from "lucide-react"

export default function StudentDashboard() {
  const { user } = useAuth()
  const [myClasses, setMyClasses] = useState<any[]>([])
  const [notifications, setNotifications] = useState<string[]>([])

  useEffect(() => {
    // Find timetable slots for this student's department and semester
    const timetables = dataStore.getTimetables().filter((t) => t.published && t.semester === user?.semester)
    const mySlots = timetables.flatMap((tt) =>
      tt.slots.map((slot) => ({
        ...slot,
        timetable: tt.name,
        course: dataStore.getCourses().find((c) => c.id === slot.courseId),
        faculty: dataStore.getFaculty().find((f) => f.id === slot.facultyId),
        classroom: dataStore.getClassrooms().find((c) => c.id === slot.classroomId),
      })),
    )
    setMyClasses(mySlots)
  }, [user?.semester])

  const handleDownloadPDF = () => {
    alert("Downloading timetable as PDF...")
  }

  const handleDownloadCalendar = () => {
    alert("Downloading timetable as calendar file (.ics)...")
  }

  return (
    <ProtectedLayout title="Student Dashboard" role="student">
      <div className="space-y-8">
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">Department</div>
            <div className="text-2xl font-bold text-white">{user?.department}</div>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">Current Semester</div>
            <div className="text-2xl font-bold text-white">Sem {user?.semester}</div>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">Total Classes</div>
            <div className="text-2xl font-bold text-white">{myClasses.length}</div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="timetable" className="bg-slate-800 rounded-lg border border-slate-700">
          <TabsList className="bg-slate-700 border-b border-slate-600">
            <TabsTrigger value="timetable">My Timetable</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          <TabsContent value="timetable" className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-white">Class Schedule</h3>
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleDownloadPDF} className="bg-red-600 hover:bg-red-700 text-white">
                    <Download className="h-4 w-4 mr-2" />
                    PDF
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleDownloadCalendar}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Calendar
                  </Button>
                </div>
              </div>

              <Card className="bg-slate-700/50 border-slate-600 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-600">
                      <TableHead className="text-slate-300">Day</TableHead>
                      <TableHead className="text-slate-300">Time</TableHead>
                      <TableHead className="text-slate-300">Course</TableHead>
                      <TableHead className="text-slate-300">Faculty</TableHead>
                      <TableHead className="text-slate-300">Room</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {myClasses.map((cls) => (
                      <TableRow key={cls.id} className="border-slate-600 hover:bg-slate-700/30">
                        <TableCell className="text-white font-medium">{cls.day}</TableCell>
                        <TableCell className="text-slate-300">{cls.time}</TableCell>
                        <TableCell className="text-slate-300">{cls.course?.name}</TableCell>
                        <TableCell className="text-slate-300">{cls.faculty?.name}</TableCell>
                        <TableCell className="text-slate-300">{cls.classroom?.name}</TableCell>
                      </TableRow>
                    ))}
                    {myClasses.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-slate-400 py-8">
                          Your timetable will appear here once published
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="p-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-4">Recent Updates</h3>
              {notifications.length === 0 ? (
                <Card className="bg-slate-700/50 border-slate-600 p-8 text-center">
                  <Bell className="h-8 w-8 text-slate-400 mx-auto mb-3 opacity-50" />
                  <p className="text-slate-400">No notifications yet</p>
                </Card>
              ) : (
                notifications.map((notif, idx) => (
                  <Card key={idx} className="bg-slate-700/50 border-slate-600 p-4">
                    <p className="text-slate-300">{notif}</p>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="resources" className="p-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-4">Helpful Resources</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-purple-900/20 border-purple-700/30 p-4 cursor-pointer hover:bg-purple-900/30 transition">
                  <p className="font-semibold text-purple-300 mb-2">How to Read Your Timetable</p>
                  <p className="text-sm text-slate-300">
                    Learn how to interpret your class schedule and room assignments
                  </p>
                </Card>
                <Card className="bg-green-900/20 border-green-700/30 p-4 cursor-pointer hover:bg-green-900/30 transition">
                  <p className="font-semibold text-green-300 mb-2">Contact Support</p>
                  <p className="text-sm text-slate-300">Reach out to the admin office for schedule-related questions</p>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedLayout>
  )
}

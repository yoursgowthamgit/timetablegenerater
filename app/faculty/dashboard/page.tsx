"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { dataStore } from "@/lib/data-store"
import { useState, useEffect } from "react"
import { AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { sendEmail } from "@/lib/email-service"

export default function FacultyDashboard() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [assignedSlots, setAssignedSlots] = useState<any[]>([])
  const [stats, setStats] = useState({ total: 0, thisWeek: 0, conflicts: 0 })

  useEffect(() => {
    // Find all slots assigned to this faculty
    const timetables = dataStore.getTimetables().filter((t) => t.published)
    const mySlots = timetables.flatMap((tt) =>
      tt.slots
        .filter((slot) => slot.facultyId === user?.id)
        .map((slot) => ({
          ...slot,
          timetable: tt.name,
          course: dataStore.getCourses().find((c) => c.id === slot.courseId),
          classroom: dataStore.getClassrooms().find((c) => c.id === slot.classroomId),
        })),
    )
    setAssignedSlots(mySlots)
    setStats({ total: mySlots.length, thisWeek: mySlots.length, conflicts: 0 })

    // Set up notifications for upcoming classes
    const checkUpcomingClasses = async () => {
      const now = new Date()
      const currentDay = now.toLocaleString('en-US', { weekday: 'long' })
      const currentTime = now.getHours() * 60 + now.getMinutes()

      for (const slot of mySlots) {
        // Parse slot time (assuming format like "09:00" or "14:30")
        const [hours, minutes] = slot.time.split(':').map(Number)
        const slotTimeInMinutes = hours * 60 + minutes

        // Check if the class is today and starting in 5 minutes
        if (slot.day === currentDay && slotTimeInMinutes - currentTime === 5) {
          // Show toast notification
          toast({
            title: "Upcoming Class Reminder",
            description: `Your ${slot.course?.code} class in ${slot.classroom?.name} starts in 5 minutes!`,
            duration: 10000, // Show for 10 seconds
          })

          // Send email notification
          const emailSubject = "Upcoming Class Reminder"
          const emailText = `
Dear ${user?.name},

This is a reminder that your class is starting in 5 minutes:

Course: ${slot.course?.code}
Classroom: ${slot.classroom?.name}
Time: ${slot.time}

Best regards,
ATGS System
          `.trim()

          try {
            await sendEmail(user?.email || "", emailSubject, emailText)
          } catch (error) {
            console.error('Failed to send email notification:', error)
          }
        }
      }
    }

    // Check every minute for upcoming classes
    const notificationInterval = setInterval(checkUpcomingClasses, 60000)

    // Clean up on unmount
    return () => clearInterval(notificationInterval)
  }, [user?.id, toast])

  return (
    <ProtectedLayout title="Faculty Dashboard" role="faculty">
      <div className="space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">Total Classes</div>
            <div className="text-3xl font-bold text-white">{stats.total}</div>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">This Week</div>
            <div className="text-3xl font-bold text-white">{stats.thisWeek}</div>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="text-slate-400 text-sm font-medium mb-2">Notifications</div>
            <div className="text-3xl font-bold text-white">2</div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="schedule" className="bg-slate-800 rounded-lg border border-slate-700">
          <TabsList className="bg-slate-700 border-b border-slate-600">
            <TabsTrigger value="schedule">My Schedule</TabsTrigger>
            <TabsTrigger value="availability">Set Availability</TabsTrigger>
            <TabsTrigger value="requests">Change Requests</TabsTrigger>
          </TabsList>

          <TabsContent value="schedule" className="p-6">
            {/* Test Button */}
            <Button 
              onClick={async () => {
                // Show toast notification
                toast({
                  title: "Test Notification",
                  description: "This is a test class reminder notification!",
                  duration: 10000,
                });

                // Send test email
                try {
                  await sendEmail(
                    user?.email || "",
                    "Test Class Reminder",
                    `
Dear ${user?.name},

This is a test notification to verify the class reminder system.

Course: TEST101
Classroom: Test Room 101
Time: ${new Date().toLocaleTimeString()}

Best regards,
ATGS System
                    `.trim()
                  );
                  toast({
                    title: "Email Sent",
                    description: "Test email notification has been sent to your email address.",
                    duration: 5000,
                  });
                } catch (error) {
                  console.error('Failed to send test email:', error);
                  toast({
                    title: "Email Failed",
                    description: "Failed to send test email. Check console for details.",
                    duration: 5000,
                  });
                }
              }}
              className="mb-4 bg-blue-600 hover:bg-blue-700"
            >
              Test Notification System
            </Button>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">Assigned Classes</h3>
              <Card className="bg-slate-700/50 border-slate-600 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-600">
                      <TableHead className="text-slate-300">Day</TableHead>
                      <TableHead className="text-slate-300">Time</TableHead>
                      <TableHead className="text-slate-300">Course</TableHead>
                      <TableHead className="text-slate-300">Room</TableHead>
                      <TableHead className="text-slate-300">Section</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assignedSlots.map((slot) => (
                      <TableRow key={slot.id} className="border-slate-600 hover:bg-slate-700/30">
                        <TableCell className="text-white font-medium">{slot.day}</TableCell>
                        <TableCell className="text-slate-300">{slot.time}</TableCell>
                        <TableCell className="text-slate-300">{slot.course?.code}</TableCell>
                        <TableCell className="text-slate-300">{slot.classroom?.name}</TableCell>
                        <TableCell className="text-slate-300">{slot.section}</TableCell>
                      </TableRow>
                    ))}
                    {assignedSlots.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-slate-400 py-8">
                          No classes assigned yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="availability" className="p-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-4">Mark Your Unavailability</h3>
              <Card className="bg-slate-700/50 border-slate-600 p-6">
                <p className="text-slate-300 mb-4">Select days and times when you're not available to teach:</p>
                <div className="space-y-3">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => (
                    <div key={day} className="flex items-center gap-3 p-3 bg-slate-700 rounded">
                      <input type="checkbox" className="rounded" />
                      <span className="text-slate-300">{day}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700">Save Availability</Button>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="requests" className="p-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-4">Change Requests</h3>
              <Card className="bg-blue-900/20 border-blue-700/30 p-4">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-blue-300 mb-1">Request a Change</p>
                    <p className="text-sm text-blue-200">
                      Submit requests for schedule changes or substitutions. Admin will review and approve.
                    </p>
                  </div>
                </div>
              </Card>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">Request Change</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedLayout>
  )
}

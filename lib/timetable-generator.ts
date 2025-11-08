import { dataStore } from "./data-store"

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
const TIME_SLOTS = ["09:00-10:00", "10:15-11:15", "11:30-12:30", "13:30-14:30", "14:45-15:45", "16:00-17:00"]

interface ScheduleSlot {
  courseId: string
  facultyId: string
  classroomId: string
  day: string
  time: string
  section: string
}

export function generateTimetable(semester: number, department: string) {
  const courses = dataStore.getCoursesByDepartment(department).filter((c) => c.semester === semester)
  const faculty = dataStore.getFaculty().filter((f) => f.department === department)
  const classrooms = dataStore.getClassrooms()

  const schedule: ScheduleSlot[] = []
  const facultyLoadMap: Record<string, number> = {}
  const classroomUseMap: Record<string, Set<string>> = {}

  // Initialize tracking
  faculty.forEach((f) => {
    facultyLoadMap[f.id] = 0
  })
  classrooms.forEach((c) => {
    classroomUseMap[c.id] = new Set()
  })

  // Sort courses by credits (descending) for priority
  const sortedCourses = [...courses].sort((a, b) => b.credits - a.credits)

  for (const course of sortedCourses) {
    for (const section of course.sections) {
      let scheduled = false

      // Try to find a valid slot
      for (const day of DAYS) {
        if (scheduled) break
        for (const time of TIME_SLOTS) {
          if (scheduled) break

          // Find available faculty
          for (const facultyId of course.faculty) {
            const facultyMember = dataStore.getFacultyById(facultyId)
            if (!facultyMember) continue

            // Check faculty constraints
            if (
              facultyLoadMap[facultyId] >= facultyMember.maxHoursPerWeek ||
              facultyMember.unavailable.some((u) => u.day === day && u.time === time)
            ) {
              continue
            }

            // Find available classroom
            for (const classroomId of Object.keys(classroomUseMap)) {
              const classroom = dataStore.getClassrooms().find((c) => c.id === classroomId)
              if (!classroom) continue

              // Check classroom constraints
              if (
                classroomUseMap[classroomId].has(`${day}-${time}`) ||
                classroom.unavailable.some((u) => u.day === day && u.time === time)
              ) {
                continue
              }

              // Schedule the class
              schedule.push({
                courseId: course.id,
                facultyId: facultyId,
                classroomId: classroomId,
                day: day,
                time: time,
                section: section,
              })

              facultyLoadMap[facultyId] += course.hoursPerWeek
              classroomUseMap[classroomId].add(`${day}-${time}`)
              scheduled = true
              break
            }
            if (scheduled) break
          }
        }
      }
    }
  }

  return schedule
}

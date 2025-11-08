// Client-side data management using a singleton pattern
interface Faculty {
  id: string
  name: string
  department: string
  maxHoursPerWeek: number
  assignedHours: number
  unavailable: { day: string; time: string }[]
}

interface Course {
  id: string
  name: string
  code: string
  department: string
  credits: number
  semester: number
  hoursPerWeek: number
  faculty: string[]
  sections: string[]
}

interface Classroom {
  id: string
  name: string
  capacity: number
  type: "lecture" | "lab"
  unavailable: { day: string; time: string }[]
}

interface TimeSlot {
  id: string
  courseId: string
  facultyId: string
  classroomId: string
  day: string
  time: string
  duration: number
  section: string
}

interface Timetable {
  id: string
  name: string
  semester: number
  slots: TimeSlot[]
  createdAt: string
  published: boolean
}

interface User {
  id: string
  email: string
  role: "admin" | "faculty" | "student"
  name: string
  department?: string
  semester?: number
}

class DataStore {
  private faculty: Faculty[] = []
  private courses: Course[] = []
  private classrooms: Classroom[] = []
  private timetables: Timetable[] = []
  private users: User[] = []

  constructor() {
    this.loadFromLocalStorage()
    this.initializeSampleData()
  }

  private loadFromLocalStorage() {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("atgs-data")
      if (stored) {
        const data = JSON.parse(stored)
        this.faculty = data.faculty || []
        this.courses = data.courses || []
        this.classrooms = data.classrooms || []
        this.timetables = data.timetables || []
        this.users = data.users || []
      }
    }
  }

  private save() {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "atgs-data",
        JSON.stringify({
          faculty: this.faculty,
          courses: this.courses,
          classrooms: this.classrooms,
          timetables: this.timetables,
          users: this.users,
        }),
      )
    }
  }

  private initializeSampleData() {
    if (this.users.length === 0) {
      this.users = [
        { id: "admin1", email: "admin@college.edu", role: "admin", name: "Admin User" },
        { id: "fac1", email: "prof.sharma@college.edu", role: "faculty", name: "Dr. Sharma", department: "CS" },
        { id: "fac2", email: "prof.gupta@college.edu", role: "faculty", name: "Prof. Gupta", department: "CS" },
        { id: "stu1", email: "student@college.edu", role: "student", name: "Raj Kumar", department: "CS", semester: 3 },
      ]
      this.save()
    }
  }

  // Faculty methods
  addFaculty(faculty: Omit<Faculty, "id">) {
    const newFaculty: Faculty = { ...faculty, id: Date.now().toString() }
    this.faculty.push(newFaculty)
    this.save()
    return newFaculty
  }

  getFaculty() {
    return this.faculty
  }

  getFacultyById(id: string) {
    return this.faculty.find((f) => f.id === id)
  }

  updateFaculty(id: string, updates: Partial<Faculty>) {
    const index = this.faculty.findIndex((f) => f.id === id)
    if (index !== -1) {
      this.faculty[index] = { ...this.faculty[index], ...updates }
      this.save()
    }
  }

  deleteFaculty(id: string) {
    this.faculty = this.faculty.filter((f) => f.id !== id)
    this.save()
  }

  // Course methods
  addCourse(course: Omit<Course, "id">) {
    const newCourse: Course = { ...course, id: Date.now().toString() }
    this.courses.push(newCourse)
    this.save()
    return newCourse
  }

  getCourses() {
    return this.courses
  }

  getCoursesByDepartment(department: string) {
    return this.courses.filter((c) => c.department === department)
  }

  getCoursesBySemester(semester: number) {
    return this.courses.filter((c) => c.semester === semester)
  }

  updateCourse(id: string, updates: Partial<Course>) {
    const index = this.courses.findIndex((c) => c.id === id)
    if (index !== -1) {
      this.courses[index] = { ...this.courses[index], ...updates }
      this.save()
    }
  }

  deleteCourse(id: string) {
    this.courses = this.courses.filter((c) => c.id !== id)
    this.save()
  }

  // Classroom methods
  addClassroom(classroom: Omit<Classroom, "id">) {
    const newClassroom: Classroom = { ...classroom, id: Date.now().toString() }
    this.classrooms.push(newClassroom)
    this.save()
    return newClassroom
  }

  getClassrooms() {
    return this.classrooms
  }

  getClassroomsByType(type: "lecture" | "lab") {
    return this.classrooms.filter((c) => c.type === type)
  }

  updateClassroom(id: string, updates: Partial<Classroom>) {
    const index = this.classrooms.findIndex((c) => c.id === id)
    if (index !== -1) {
      this.classrooms[index] = { ...this.classrooms[index], ...updates }
      this.save()
    }
  }

  deleteClassroom(id: string) {
    this.classrooms = this.classrooms.filter((c) => c.id !== id)
    this.save()
  }

  // Timetable methods
  addTimetable(timetable: Omit<Timetable, "id" | "createdAt">) {
    const newTimetable: Timetable = {
      ...timetable,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    this.timetables.push(newTimetable)
    this.save()
    return newTimetable
  }

  getTimetables() {
    return this.timetables
  }

  getTimetableById(id: string) {
    return this.timetables.find((t) => t.id === id)
  }

  updateTimetable(id: string, updates: Partial<Timetable>) {
    const index = this.timetables.findIndex((t) => t.id === id)
    if (index !== -1) {
      this.timetables[index] = { ...this.timetables[index], ...updates }
      this.save()
    }
  }

  deleteTimetable(id: string) {
    this.timetables = this.timetables.filter((t) => t.id !== id)
    this.save()
  }

  // User methods
  getUsers() {
    return this.users
  }

  getUserByEmail(email: string) {
    return this.users.find((u) => u.email === email)
  }

  getUserById(id: string) {
    return this.users.find((u) => u.id === id)
  }
}

export const dataStore = new DataStore()

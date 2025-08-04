export interface Module {
  id: string
  name: string
  ects: number
  status: "planned" | "in-progress" | "completed"
  semester: number
  startDate?: string
  endDate?: string
  notes: string
}

export interface CourseConfig {
  totalSemesters: number
  startDate: string
  totalEcts: number
}

export interface SemesterPeriod {
  semester: number
  startDate: Date
  endDate: Date
  label: string
}

export interface ModuleWithDates extends Module {
  calculatedStartDate: Date
  calculatedEndDate: Date
  hasCustomDuration: boolean
}

export type ViewType = "grid" | "timeline"
export type ModuleStatus = Module["status"]

import type { CourseConfig, SemesterPeriod, Module, ModuleWithDates } from "@/types"

export const calculateSemesterPeriods = (config: CourseConfig): SemesterPeriod[] => {
  const periods: SemesterPeriod[] = []
  const startDate = new Date(config.startDate)

  for (let i = 1; i <= config.totalSemesters; i++) {
    const semesterStart = new Date(startDate)
    semesterStart.setMonth(startDate.getMonth() + (i - 1) * 5)

    const semesterEnd = new Date(semesterStart)
    semesterEnd.setMonth(semesterStart.getMonth() + 4)
    semesterEnd.setDate(semesterEnd.getDate() - 1)

    periods.push({
      semester: i,
      startDate: semesterStart,
      endDate: semesterEnd,
      label: `Semester ${i}`,
    })
  }

  return periods
}

export const getModuleWithCalculatedDates = (module: Module, semesterPeriods: SemesterPeriod[]): ModuleWithDates => {
  const semesterPeriod = semesterPeriods.find((p) => p.semester === module.semester)

  if (!semesterPeriod) {
    throw new Error(`Semester ${module.semester} not found`)
  }

  const calculatedStartDate = module.startDate ? new Date(module.startDate) : semesterPeriod.startDate
  const calculatedEndDate = module.endDate ? new Date(module.endDate) : semesterPeriod.endDate
  const hasCustomDuration = !!(module.startDate && module.endDate)

  return {
    ...module,
    calculatedStartDate,
    calculatedEndDate,
    hasCustomDuration,
  }
}

export const formatDateRange = (startDate: Date, endDate: Date): string => {
  const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }
  return `${startDate.toLocaleDateString("en-US", options)} - ${endDate.toLocaleDateString("en-US", options)}`
}

"use client"

import { useState } from "react"
import { Calendar, TimerIcon as Timeline, Filter } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { getStatusColor } from "@/utils/moduleUtils"
import { getModuleWithCalculatedDates, formatDateRange } from "@/utils/dateUtils"
import type { Module, SemesterPeriod } from "@/types"

interface TimelineViewProps {
  modules: Module[]
  semesterPeriods: SemesterPeriod[]
  onEditModule: (module: Module) => void
}

export function TimelineView({ modules, semesterPeriods, onEditModule }: TimelineViewProps) {
  const [selectedSemesterFilter, setSelectedSemesterFilter] = useState<string>("all")

  const getFilteredSemesterPeriods = () => {
    if (selectedSemesterFilter === "all") {
      return semesterPeriods
    }
    return semesterPeriods.filter((period) => period.semester === Number.parseInt(selectedSemesterFilter))
  }

  const filteredPeriods = getFilteredSemesterPeriods()

  if (filteredPeriods.length === 0) return null

  const earliestDate = filteredPeriods[0].startDate
  const latestDate = filteredPeriods[filteredPeriods.length - 1].endDate
  const totalDays = Math.ceil((latestDate.getTime() - earliestDate.getTime()) / (1000 * 60 * 60 * 24))

  const getSemesterPosition = (semester: SemesterPeriod) => {
    const startDays = Math.ceil((semester.startDate.getTime() - earliestDate.getTime()) / (1000 * 60 * 60 * 24))
    const duration = Math.ceil((semester.endDate.getTime() - semester.startDate.getTime()) / (1000 * 60 * 60 * 24))

    return {
      left: `${(startDays / totalDays) * 100}%`,
      width: `${(duration / totalDays) * 100}%`,
    }
  }

  const getModulePosition = (module: Module, semesterPeriod: SemesterPeriod) => {
    const moduleWithDates = getModuleWithCalculatedDates(module, [semesterPeriod])
    const startDays = Math.ceil(
      (moduleWithDates.calculatedStartDate.getTime() - earliestDate.getTime()) / (1000 * 60 * 60 * 24),
    )
    const duration = Math.ceil(
      (moduleWithDates.calculatedEndDate.getTime() - moduleWithDates.calculatedStartDate.getTime()) /
        (1000 * 60 * 60 * 24),
    )

    return {
      left: `${(startDays / totalDays) * 100}%`,
      width: `${Math.max((duration / totalDays) * 100, 2)}%`,
    }
  }

  return (
    <div className="space-y-6">
      {/* Semester Filter */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Filter className="w-4 h-4 text-blue-600" />
          </div>
          <Label htmlFor="semester-filter" className="text-sm font-semibold text-gray-700">
            Filter by Semester:
          </Label>
        </div>
        <Select value={selectedSemesterFilter} onValueChange={setSelectedSemesterFilter}>
          <SelectTrigger className="w-48 border-0 bg-gray-50 focus:bg-white transition-colors">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Semesters</SelectItem>
            {semesterPeriods.map((period) => (
              <SelectItem key={period.semester} value={period.semester.toString()}>
                Semester {period.semester}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="border-0 shadow-xl bg-white">
        <CardHeader className="pb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Timeline className="w-5 h-5 text-indigo-600" />
                </div>
                Semester Timeline
              </CardTitle>
              <CardDescription className="mt-2 text-gray-600">
                Visualize your modules with custom durations within semester periods
              </CardDescription>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
              <Calendar className="w-4 h-4" />
              <span>{formatDateRange(earliestDate, latestDate)}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* Mobile View */}
          <div className="block md:hidden">
            <div className="space-y-6">
              {filteredPeriods.map((semester) => {
                const semesterModules = modules.filter((m) => m.semester === semester.semester)
                return (
                  <div key={semester.semester} className="space-y-3">
                    <div className="font-semibold text-gray-900 border-b border-gray-200 pb-3">
                      <div className="text-lg">{semester.label}</div>
                      <div className="text-sm text-gray-500 font-normal">
                        {formatDateRange(semester.startDate, semester.endDate)}
                      </div>
                    </div>
                    {semesterModules.map((module) => {
                      const moduleWithDates = getModuleWithCalculatedDates(module, [semester])
                      return (
                        <div
                          key={module.id}
                          className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
                          onClick={() => onEditModule(module)}
                        >
                          <div
                            className={`w-5 h-5 rounded-full ${getStatusColor(module.status)} flex-shrink-0 shadow-sm`}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-gray-900 truncate">{module.name}</div>
                            <div className="text-sm text-gray-500 mt-1">
                              {formatDateRange(moduleWithDates.calculatedStartDate, moduleWithDates.calculatedEndDate)}
                              {moduleWithDates.hasCustomDuration && (
                                <span className="text-blue-600 ml-2 font-medium">(Custom)</span>
                              )}
                            </div>
                          </div>
                          <div className="text-sm font-semibold text-gray-700 bg-white px-3 py-1 rounded-lg">
                            {module.ects} ECTS
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Desktop View */}
          <div className="hidden md:block">
            <div className="space-y-8">
              {filteredPeriods.map((semester) => {
                const semesterModules = modules.filter((m) => m.semester === semester.semester)

                // Calculate months for this semester
                const semesterStart = semester.startDate
                const semesterEnd = semester.endDate
                const totalDays = Math.ceil((semesterEnd.getTime() - semesterStart.getTime()) / (1000 * 60 * 60 * 24))

                // Generate month markers for this semester
                const monthMarkers = []
                const currentDate = new Date(semesterStart.getFullYear(), semesterStart.getMonth(), 1)
                const endMonth = new Date(semesterEnd.getFullYear(), semesterEnd.getMonth() + 1, 0)

                while (currentDate <= endMonth) {
                  const monthStart = new Date(currentDate)
                  const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)

                  // Calculate position within semester
                  const monthStartInSemester = Math.max(monthStart.getTime(), semesterStart.getTime())
                  const monthEndInSemester = Math.min(monthEnd.getTime(), semesterEnd.getTime())

                  const startDays = Math.ceil((monthStartInSemester - semesterStart.getTime()) / (1000 * 60 * 60 * 24))
                  const duration = Math.ceil((monthEndInSemester - monthStartInSemester) / (1000 * 60 * 60 * 24))

                  monthMarkers.push({
                    month: new Date(currentDate),
                    left: `${(startDays / totalDays) * 100}%`,
                    width: `${(duration / totalDays) * 100}%`,
                  })

                  currentDate.setMonth(currentDate.getMonth() + 1)
                }

                const getModulePositionInSemester = (module: Module) => {
                  const moduleWithDates = getModuleWithCalculatedDates(module, [semester])
                  const startDays = Math.ceil(
                    (moduleWithDates.calculatedStartDate.getTime() - semesterStart.getTime()) / (1000 * 60 * 60 * 24),
                  )
                  const duration = Math.ceil(
                    (moduleWithDates.calculatedEndDate.getTime() - moduleWithDates.calculatedStartDate.getTime()) /
                      (1000 * 60 * 60 * 24),
                  )

                  return {
                    left: `${(startDays / totalDays) * 100}%`,
                    width: `${Math.max((duration / totalDays) * 100, 2)}%`,
                  }
                }

                return (
                  <div key={semester.semester} className="relative">
                    <div className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      {semester.label}
                      <span className="text-sm text-gray-500 font-normal ml-2">
                        ({formatDateRange(semester.startDate, semester.endDate)})
                      </span>
                    </div>

                    <Card className="border-0 shadow-lg bg-white">
                      <CardContent className="p-0">
                        {/* Month Headers */}
                        <div className="relative bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                          <div className="flex h-12">
                            {monthMarkers.map((marker, index) => (
                              <div
                                key={index}
                                className="border-r border-gray-300 last:border-r-0 flex items-center justify-center px-2"
                                style={{ left: marker.left, width: marker.width, minWidth: "60px" }}
                              >
                                <div className="text-center">
                                  <div className="text-sm font-semibold text-gray-800">
                                    {marker.month.toLocaleDateString("en-US", { month: "short" })}
                                  </div>
                                  <div className="text-xs text-gray-600">{marker.month.getFullYear()}</div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Week grid lines */}
                          <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none">
                            {Array.from({ length: Math.ceil(totalDays / 7) }, (_, i) => (
                              <div
                                key={i}
                                className="absolute top-0 bottom-0 border-l border-gray-200 opacity-50"
                                style={{ left: `${((i * 7) / totalDays) * 100}%` }}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Module Timeline */}
                        <div
                          className="relative bg-gradient-to-r from-indigo-50 to-blue-50 p-3"
                          style={{
                            minHeight: "112px", // 28 * 4 = 112px (7rem equivalent)
                            height: `${Math.max(112, 24 + Math.ceil(semesterModules.length / 3) * 22)}px`,
                          }}
                        >
                          {/* Semester background indicator */}
                          <div className="absolute inset-3 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-lg border-2 border-indigo-200 opacity-30" />

                          {/* Module Bars */}
                          {semesterModules.map((module, index) => {
                            const modulePosition = getModulePositionInSemester(module)
                            const moduleWithDates = getModuleWithCalculatedDates(module, [semester])

                            return (
                              <div
                                key={module.id}
                                className={`absolute ${getStatusColor(module.status)} text-white rounded-lg cursor-pointer transition-all duration-200 hover:shadow-md hover:brightness-110 group z-10 ${
                                  moduleWithDates.hasCustomDuration ? "ring-2 ring-white ring-opacity-80" : ""
                                }`}
                                style={{
                                  ...modulePosition,
                                  top: `${8 + (index % 3) * 22}px`,
                                  height: "18px",
                                  minWidth: "100px",
                                }}
                                onClick={() => onEditModule(module)}
                              >
                                <div className="flex items-center h-full px-3">
                                  <span className="text-sm font-semibold truncate">{module.name}</span>
                                  <span className="text-xs opacity-90 ml-auto font-medium">{module.ects}</span>
                                </div>

                                {/* Enhanced Tooltip */}
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-4 py-3 bg-gray-900 text-white text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20 shadow-xl">
                                  <div className="font-semibold text-white">{module.name}</div>
                                  <div className="text-gray-300 mt-1">
                                    {formatDateRange(
                                      moduleWithDates.calculatedStartDate,
                                      moduleWithDates.calculatedEndDate,
                                    )}
                                  </div>
                                  <div className="text-gray-300">
                                    Semester {module.semester} • {module.ects} ECTS
                                  </div>
                                  {moduleWithDates.hasCustomDuration && (
                                    <div className="text-blue-300 font-semibold mt-1">Custom Duration</div>
                                  )}
                                  {module.notes && (
                                    <div className="text-gray-300 mt-2 max-w-xs text-xs">{module.notes}</div>
                                  )}
                                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-6 border-transparent border-t-gray-900"></div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )
              })}

              {/* Enhanced Legend */}
              <div className="flex items-center justify-center gap-8 pt-6 border-t border-gray-200 bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-emerald-500 rounded-md shadow-sm"></div>
                  <span className="text-sm font-medium text-gray-700">Completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-md shadow-sm"></div>
                  <span className="text-sm font-medium text-gray-700">In Progress</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-slate-400 rounded-md shadow-sm"></div>
                  <span className="text-sm font-medium text-gray-700">Planned</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 ring-2 ring-white rounded-md shadow-sm"></div>
                  <span className="text-sm font-medium text-gray-700">Custom Duration</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

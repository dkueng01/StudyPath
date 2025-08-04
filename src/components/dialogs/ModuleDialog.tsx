"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Module, CourseConfig, SemesterPeriod } from "@/types"

interface ModuleDialogProps {
  module: Module | null
  courseConfig: CourseConfig
  semesterPeriods: SemesterPeriod[]
  onSave: (module: Omit<Module, "id">) => void
  onClose: () => void
}

export function ModuleDialog({ module, courseConfig, semesterPeriods, onSave, onClose }: ModuleDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    ects: 6,
    status: "planned" as Module["status"],
    semester: 1,
    startDate: "",
    endDate: "",
    notes: "",
    useCustomDuration: false,
  })

  useEffect(() => {
    if (module) {
      setFormData({
        name: module.name,
        ects: module.ects,
        status: module.status,
        semester: module.semester,
        startDate: module.startDate || "",
        endDate: module.endDate || "",
        notes: module.notes,
        useCustomDuration: !!(module.startDate && module.endDate),
      })
    } else {
      setFormData({
        name: "",
        ects: 6,
        status: "planned",
        semester: 1,
        startDate: "",
        endDate: "",
        notes: "",
        useCustomDuration: false,
      })
    }
  }, [module])

  const selectedSemesterPeriod = semesterPeriods.find((p) => p.semester === formData.semester)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) return

    const moduleData: Omit<Module, "id"> = {
      name: formData.name,
      ects: formData.ects,
      status: formData.status,
      semester: formData.semester,
      notes: formData.notes,
    }

    if (formData.useCustomDuration && formData.startDate && formData.endDate) {
      moduleData.startDate = formData.startDate
      moduleData.endDate = formData.endDate
    }

    onSave(moduleData)
  }

  return (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle className="text-xl font-semibold">{module ? "Edit Module" : "Add New Module"}</DialogTitle>
        <DialogDescription className="text-gray-600">
          {module ? "Update your module details" : "Add a new module to track your progress"}
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-6 mt-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-semibold text-gray-700">
            Module Name
          </Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="e.g., Introduction to Computer Science"
            required
            className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="ects" className="text-sm font-semibold text-gray-700">
              ECTS Credits
            </Label>
            <Input
              id="ects"
              type="number"
              min="1"
              max="30"
              value={formData.ects}
              onChange={(e) => setFormData((prev) => ({ ...prev, ects: Number.parseInt(e.target.value) || 6 }))}
              className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="semester" className="text-sm font-semibold text-gray-700">
              Semester
            </Label>
            <Select
              value={formData.semester.toString()}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, semester: Number.parseInt(value) }))}
            >
              <SelectTrigger className="border-gray-200 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: courseConfig.totalSemesters }, (_, i) => i + 1).map((sem) => (
                  <SelectItem key={sem} value={sem.toString()}>
                    Semester {sem}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status" className="text-sm font-semibold text-gray-700">
            Status
          </Label>
          <Select
            value={formData.status}
            onValueChange={(value: Module["status"]) => setFormData((prev) => ({ ...prev, status: value }))}
          >
            <SelectTrigger className="border-gray-200 focus:border-blue-500 focus:ring-blue-500">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="planned">Planned</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Custom Duration Toggle */}
        <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
          <input
            type="checkbox"
            id="useCustomDuration"
            checked={formData.useCustomDuration}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                useCustomDuration: e.target.checked,
                startDate: e.target.checked ? prev.startDate : "",
                endDate: e.target.checked ? prev.endDate : "",
              }))
            }
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <Label htmlFor="useCustomDuration" className="text-sm font-medium text-gray-700">
            Use custom duration (otherwise uses full semester)
          </Label>
        </div>

        {/* Custom Date Fields */}
        {formData.useCustomDuration && (
          <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-sm text-blue-800 font-medium">
              {selectedSemesterPeriod && (
                <>
                  Semester {formData.semester} period: {selectedSemesterPeriod.startDate.toLocaleDateString()} -{" "}
                  {selectedSemesterPeriod.endDate.toLocaleDateString()}
                </>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate" className="text-sm font-semibold text-gray-700">
                  Custom Start Date
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  min={selectedSemesterPeriod?.startDate.toISOString().split("T")[0]}
                  max={selectedSemesterPeriod?.endDate.toISOString().split("T")[0]}
                  onChange={(e) => setFormData((prev) => ({ ...prev, startDate: e.target.value }))}
                  className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate" className="text-sm font-semibold text-gray-700">
                  Custom End Date
                </Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  min={formData.startDate || selectedSemesterPeriod?.startDate.toISOString().split("T")[0]}
                  max={selectedSemesterPeriod?.endDate.toISOString().split("T")[0]}
                  onChange={(e) => setFormData((prev) => ({ ...prev, endDate: e.target.value }))}
                  className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="notes" className="text-sm font-semibold text-gray-700">
            Notes
          </Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
            placeholder="Any additional notes about this module..."
            rows={3}
            className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose} className="px-6 bg-transparent">
            Cancel
          </Button>
          <Button type="submit" className="px-6 bg-blue-600 hover:bg-blue-700">
            {module ? "Update Module" : "Add Module"}
          </Button>
        </div>
      </form>
    </DialogContent>
  )
}

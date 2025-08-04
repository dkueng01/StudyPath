"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { CourseConfig } from "@/types"

interface CourseConfigDialogProps {
  config: CourseConfig
  onSave: (config: CourseConfig) => void
  onClose: () => void
}

export function CourseConfigDialog({ config, onSave, onClose }: CourseConfigDialogProps) {
  const [formData, setFormData] = useState(config)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle className="text-xl font-semibold">Course Configuration</DialogTitle>
        <DialogDescription className="text-gray-600">
          Configure your bachelor's degree structure and timeline
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-6 mt-4">
        <div className="space-y-2">
          <Label htmlFor="totalSemesters" className="text-sm font-semibold text-gray-700">
            Total Semesters
          </Label>
          <Input
            id="totalSemesters"
            type="number"
            min="1"
            max="12"
            value={formData.totalSemesters}
            onChange={(e) => setFormData((prev) => ({ ...prev, totalSemesters: Number.parseInt(e.target.value) || 6 }))}
            className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="startDate" className="text-sm font-semibold text-gray-700">
            Course Start Date
          </Label>
          <Input
            id="startDate"
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData((prev) => ({ ...prev, startDate: e.target.value }))}
            className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalEcts" className="text-sm font-semibold text-gray-700">
            Total ECTS Required
          </Label>
          <Input
            id="totalEcts"
            type="number"
            min="60"
            max="300"
            value={formData.totalEcts}
            onChange={(e) => setFormData((prev) => ({ ...prev, totalEcts: Number.parseInt(e.target.value) || 180 }))}
            className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose} className="px-6 bg-transparent">
            Cancel
          </Button>
          <Button type="submit" className="px-6 bg-blue-600 hover:bg-blue-700">
            Save Configuration
          </Button>
        </div>
      </form>
    </DialogContent>
  )
}

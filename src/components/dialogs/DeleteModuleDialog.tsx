"use client"

import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Module } from "@/types"

interface DeleteModuleDialogProps {
  module: Module
  onConfirm: () => void
  onClose: () => void
}

export function DeleteModuleDialog({ module, onConfirm, onClose }: DeleteModuleDialogProps) {
  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-100 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <DialogTitle className="text-xl font-semibold text-gray-900">Delete Module</DialogTitle>
            <DialogDescription className="text-gray-600 mt-1">This action cannot be undone</DialogDescription>
          </div>
        </div>
      </DialogHeader>

      <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
        <div className="font-semibold text-gray-900">{module.name}</div>
        <div className="text-sm text-gray-600 mt-1">
          {module.ects} ECTS • Semester {module.semester} • {module.status.replace("-", " ")}
        </div>
      </div>

      <div className="mt-6 text-sm text-gray-600">
        Are you sure you want to delete this module? This will permanently remove it from your study plan and cannot be
        undone.
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <Button type="button" variant="outline" onClick={onClose} className="px-6 bg-transparent">
          Cancel
        </Button>
        <Button type="button" onClick={onConfirm} className="px-6 bg-red-600 hover:bg-red-700 text-white">
          Delete Module
        </Button>
      </div>
    </DialogContent>
  )
}

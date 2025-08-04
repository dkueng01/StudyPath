"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Plus, BookOpen, Download, Upload, TimerIcon as Timeline, Grid3X3, Settings, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { SplashScreen } from "@/components/SplashScreen"
import { ProgressCards } from "@/components/ProgressCards"
import { ModulesGrid } from "@/components/ModulesGrid"
import { TimelineView } from "@/components/TimelineView"
import { CourseConfigDialog } from "@/components/dialogs/CourseConfigDialog"
import { ModuleDialog } from "@/components/dialogs/ModuleDialog"

import { useLocalStorage } from "@/hooks/useLocalStorage"
import { calculateSemesterPeriods } from "@/utils/dateUtils"
import { calculateProgress } from "@/utils/moduleUtils"

import type { Module, CourseConfig, ViewType } from "@/types"
import Image from "next/image"
import { DeleteModuleDialog } from "@/components/dialogs/DeleteModuleDialog"

const defaultCourseConfig: CourseConfig = {
  totalSemesters: 6,
  startDate: "2024-09-01",
  totalEcts: 180,
}

const mockModules: Module[] = [
  {
    id: "1",
    name: "Introduction to Computer Science",
    ects: 6,
    status: "completed",
    semester: 1,
    notes: "Great foundation course - full semester",
  },
  {
    id: "2",
    name: "Mathematics for CS",
    ects: 8,
    status: "completed",
    semester: 1,
    notes: "Challenging but essential - full semester",
  },
  {
    id: "3",
    name: "Data Structures & Algorithms",
    ects: 7,
    status: "in-progress",
    semester: 2,
    notes: "Currently working on trees and graphs",
  },
  {
    id: "4",
    name: "Database Systems",
    ects: 6,
    status: "planned",
    semester: 2,
    startDate: "2025-02-15",
    endDate: "2025-03-15",
    notes: "Intensive 1-month course",
  },
  {
    id: "5",
    name: "Software Engineering",
    ects: 8,
    status: "planned",
    semester: 3,
    notes: "Team project included - full semester",
  },
]

export default function DegreePage() {
  const [showSplash, setShowSplash] = useState(true)
  const [modules, setModules] = useLocalStorage<Module[]>("degree-modules", mockModules)
  const [courseConfig, setCourseConfig] = useLocalStorage<CourseConfig>("degree-config", defaultCourseConfig)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isConfigDialogOpen, setIsConfigDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [editingModule, setEditingModule] = useState<Module | null>(null)
  const [deletingModule, setDeletingModule] = useState<Module | null>(null)
  const [currentView, setCurrentView] = useState<ViewType>("grid")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const semesterPeriods = calculateSemesterPeriods(courseConfig)
  const { completedEcts, inProgressEcts, progressPercentage } = calculateProgress(modules, courseConfig.totalEcts)

  const handleSaveModule = (moduleData: Omit<Module, "id">) => {
    if (editingModule) {
      setModules((prev) => prev.map((m) => (m.id === editingModule.id ? { ...moduleData, id: editingModule.id } : m)))
    } else {
      const newModule: Module = {
        ...moduleData,
        id: Date.now().toString(),
      }
      setModules((prev) => [...prev, newModule])
    }
    setIsDialogOpen(false)
    setEditingModule(null)
  }

  const handleSaveCourseConfig = (config: CourseConfig) => {
    setCourseConfig(config)
    setIsConfigDialogOpen(false)
  }

  const handleDeleteModule = (module: Module) => {
    setDeletingModule(module)
    setIsDeleteDialogOpen(true)
  }

  const handleConfirmDelete = () => {
    if (deletingModule) {
      setModules((prev) => prev.filter((m) => m.id !== deletingModule.id))
      setIsDeleteDialogOpen(false)
      setDeletingModule(null)
    }
  }

  const handleExportData = () => {
    const exportData = {
      modules,
      courseConfig,
      exportDate: new Date().toISOString(),
    }
    const dataStr = JSON.stringify(exportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `studypath-backup-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string)
        if (importedData.modules && Array.isArray(importedData.modules)) {
          setModules(importedData.modules)
        }
        if (importedData.courseConfig) {
          setCourseConfig(importedData.courseConfig)
        }
      } catch (error) {
        alert("Error importing data. Please check the file format.")
      }
    }
    reader.readAsText(file)

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg border border-white/30">
                <Image src="/logo.png" alt="StudyPath Logo" width={40} height={40} />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  StudyPath
                </h1>
                <p className="text-gray-600 mt-1 text-lg">
                  {courseConfig.totalSemesters} semesters • Started{" "}
                  {new Date(courseConfig.startDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Dialog open={isConfigDialogOpen} onOpenChange={setIsConfigDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="bg-white shadow-sm hover:shadow-md transition-shadow">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure
                </Button>
              </DialogTrigger>
              <CourseConfigDialog
                config={courseConfig}
                onSave={handleSaveCourseConfig}
                onClose={() => setIsConfigDialogOpen(false)}
              />
            </Dialog>

            <Button
              variant="outline"
              onClick={handleExportData}
              className="bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>

            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <input ref={fileInputRef} type="file" accept=".json" onChange={handleImportData} className="hidden" />

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={() => setEditingModule(null)}
                  className="bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Module
                </Button>
              </DialogTrigger>
              <ModuleDialog
                module={editingModule}
                courseConfig={courseConfig}
                semesterPeriods={semesterPeriods}
                onSave={handleSaveModule}
                onClose={() => setIsDialogOpen(false)}
              />
            </Dialog>
            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
              {deletingModule && (
                <DeleteModuleDialog
                  module={deletingModule}
                  onConfirm={handleConfirmDelete}
                  onClose={() => {
                    setIsDeleteDialogOpen(false)
                    setDeletingModule(null)
                  }}
                />
              )}
            </Dialog>
          </div>
        </div>

        {/* Progress Overview */}
        <ProgressCards
          modules={modules}
          totalEcts={courseConfig.totalEcts}
          completedEcts={completedEcts}
          inProgressEcts={inProgressEcts}
          progressPercentage={progressPercentage}
        />

        {/* View Toggle */}
        <Tabs value={currentView} onValueChange={(value) => setCurrentView(value as ViewType)}>
          <TabsList className="grid w-full max-w-md grid-cols-2 bg-white shadow-sm">
            <TabsTrigger
              value="grid"
              className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              <Grid3X3 className="w-4 h-4" />
              Grid View
            </TabsTrigger>
            <TabsTrigger
              value="timeline"
              className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              <Timeline className="w-4 h-4" />
              Timeline
            </TabsTrigger>
          </TabsList>

          <TabsContent value="grid" className="mt-8">
            <ModulesGrid
              modules={modules}
              semesterPeriods={semesterPeriods}
              onEditModule={(module) => {
                setEditingModule(module)
                setIsDialogOpen(true)
              }}
              onDeleteModule={handleDeleteModule}
            />
          </TabsContent>

          <TabsContent value="timeline" className="mt-8">
            <TimelineView
              modules={modules}
              semesterPeriods={semesterPeriods}
              onEditModule={(module) => {
                setEditingModule(module)
                setIsDialogOpen(true)
              }}
            />
          </TabsContent>
        </Tabs>

        {/* Empty State */}
        {modules.length === 0 && (
          <div className="text-center py-16">
            <div className="p-4 bg-white rounded-full shadow-lg inline-block mb-6">
              <BookOpen className="w-16 h-16 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">No modules yet</h3>
            <p className="text-gray-600 mb-8 text-lg">Start by adding your first module to track your progress</p>
            <Button
              onClick={() => setIsDialogOpen(true)}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Your First Module
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

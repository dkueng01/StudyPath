"use client"

import { ModuleCard } from "./ModuleCard"
import { getModuleWithCalculatedDates } from "@/utils/dateUtils"
import type { Module, SemesterPeriod } from "@/types"

interface ModulesGridProps {
  modules: Module[]
  semesterPeriods: SemesterPeriod[]
  onEditModule: (module: Module) => void
  onDeleteModule: (module: Module) => void
}

export function ModulesGrid({ modules, semesterPeriods, onEditModule, onDeleteModule }: ModulesGridProps) {
  const sortedModules = [...modules].sort((a, b) => a.semester - b.semester)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedModules.map((module) => {
        const moduleWithDates = getModuleWithCalculatedDates(module, semesterPeriods)
        return (
          <ModuleCard
            key={module.id}
            module={moduleWithDates}
            onEdit={() => onEditModule(module)}
            onDelete={() => onDeleteModule(module)}
          />
        )
      })}
    </div>
  )
}

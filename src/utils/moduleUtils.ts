import type { Module, ModuleStatus } from "@/types"

export const getStatusColor = (status: ModuleStatus): string => {
  const colors = {
    completed: "bg-emerald-500",
    "in-progress": "bg-blue-500",
    planned: "bg-slate-400",
  }
  return colors[status]
}

export const getStatusColorHover = (status: ModuleStatus): string => {
  const colors = {
    completed: "hover:bg-emerald-600",
    "in-progress": "hover:bg-blue-600",
    planned: "hover:bg-slate-500",
  }
  return colors[status]
}

export const getStatusBadgeVariant = (status: ModuleStatus) => {
  const variants = {
    completed: "default" as const,
    "in-progress": "secondary" as const,
    planned: "outline" as const,
  }
  return variants[status]
}

export const calculateProgress = (modules: Module[], totalEcts: number) => {
  const completedEcts = modules.filter((m) => m.status === "completed").reduce((sum, m) => sum + m.ects, 0)

  const inProgressEcts = modules.filter((m) => m.status === "in-progress").reduce((sum, m) => sum + m.ects, 0)

  const progressPercentage = (completedEcts / totalEcts) * 100

  return {
    completedEcts,
    inProgressEcts,
    progressPercentage: Math.round(progressPercentage),
  }
}

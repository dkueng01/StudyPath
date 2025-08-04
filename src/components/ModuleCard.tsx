"use client"

import { BookOpen, Calendar, FileText, MoreVertical, Edit, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { getStatusColor, getStatusBadgeVariant } from "@/utils/moduleUtils"
import { formatDateRange } from "@/utils/dateUtils"
import type { ModuleWithDates } from "@/types"

interface ModuleCardProps {
  module: ModuleWithDates
  onEdit: () => void
  onDelete: () => void
}

export function ModuleCard({ module, onEdit, onDelete }: ModuleCardProps) {
  return (
    <Card className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg bg-white group">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1" onClick={onEdit}>
            <CardTitle className="text-lg leading-tight text-gray-900 mb-1">{module.name}</CardTitle>
            <CardDescription className="text-gray-500 font-medium">Semester {module.semester}</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full ${getStatusColor(module.status)} flex-shrink-0 mt-1 shadow-sm`} />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem onClick={onEdit} className="cursor-pointer">
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onDelete} className="cursor-pointer text-red-600 focus:text-red-600">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4" onClick={onEdit}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-gray-100 rounded-md">
              <BookOpen className="w-4 h-4 text-gray-600" />
            </div>
            <span className="font-semibold text-gray-900">{module.ects} ECTS</span>
          </div>
          <Badge variant={getStatusBadgeVariant(module.status)} className="font-medium">
            {module.status.replace("-", " ")}
          </Badge>
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{formatDateRange(module.calculatedStartDate, module.calculatedEndDate)}</span>
          </div>
          {module.hasCustomDuration && (
            <div className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-md inline-block">
              Custom Duration
            </div>
          )}
        </div>

        {module.notes && (
          <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
            <FileText className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span className="line-clamp-2">{module.notes}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

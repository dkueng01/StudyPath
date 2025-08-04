import { Trophy, Target, BookOpen } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { Module } from "@/types"

interface ProgressCardsProps {
  modules: Module[]
  totalEcts: number
  completedEcts: number
  inProgressEcts: number
  progressPercentage: number
}

export function ProgressCards({
  modules,
  totalEcts,
  completedEcts,
  inProgressEcts,
  progressPercentage,
}: ProgressCardsProps) {
  const completedModules = modules.filter((m) => m.status === "completed").length

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-sm font-semibold text-gray-700">Overall Progress</CardTitle>
          <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl shadow-lg">
            <Trophy className="h-5 w-5 text-white" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-gray-900 mb-3">{progressPercentage}%</div>
          <Progress value={progressPercentage} className="h-3 mb-4 bg-gray-100" />
          <p className="text-sm text-gray-600 font-medium">
            {completedEcts} of {totalEcts} ECTS completed
          </p>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-sm font-semibold text-gray-700">In Progress</CardTitle>
          <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg">
            <Target className="h-5 w-5 text-white" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-gray-900 mb-3">{inProgressEcts}</div>
          <div className="h-3 mb-4"></div>
          <p className="text-sm text-gray-600 font-medium">ECTS currently studying</p>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-sm font-semibold text-gray-700">Total Modules</CardTitle>
          <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl shadow-lg">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-gray-900 mb-3">{modules.length}</div>
          <div className="h-3 mb-4"></div>
          <p className="text-sm text-gray-600 font-medium">{completedModules} completed</p>
        </CardContent>
      </Card>
    </div>
  )
}

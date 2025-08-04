"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isExiting, setIsExiting] = useState(false)

  const handleSkip = () => {
    if (!isExiting) {
      setIsExiting(true)
      setTimeout(onComplete, 500) // Wait for exit animation
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSkip()
    }, 2000) // Auto-hide after 2 seconds

    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 transition-opacity duration-500 cursor-pointer ${
        isExiting ? "opacity-0" : "opacity-100"
      }`}
      onClick={handleSkip}
    >
      <div className="text-center space-y-6 pointer-events-none">
        {/* Logo */}
        <div className="flex items-center justify-center gap-4">
          <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/30">
            <Image src="/logo.png" alt="StudyPath Logo" width={40} height={40} />
          </div>
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              StudyPath
            </h1>
            <p className="text-gray-600 text-lg font-medium mt-2">Navigate Your Academic Journey</p>
          </div>
        </div>

        {/* Subtle hint */}
        <p className="text-gray-400 text-sm mt-8 animate-pulse">Click anywhere to continue</p>
      </div>
    </div>
  )
}

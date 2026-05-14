"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function TriggerWorkerButton() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleTrigger = async () => {
    setIsLoading(true)
    try {
      await fetch("/api/admin/trigger-worker", { method: "POST" })
      setTimeout(() => {
        router.refresh()
        setIsLoading(false)
      }, 2000)
    } catch (error) {
      console.error("Failed to trigger worker", error)
      setIsLoading(false)
    }
  }

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={handleTrigger}
      disabled={isLoading}
    >
      {isLoading ? "Processing..." : "Deploy Float"}
    </Button>
  )
}

"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { MetricsOverview } from "@/components/metrics-overview"
import { PerformanceCharts } from "@/components/performance-charts"
import { ModelInfo } from "@/components/model-info"
import { getModelMetrics } from "@/lib/ml-model"
import type { ModelMetrics } from "@/lib/types"
import { BarChart3, AlertCircle, CheckCircle } from "lucide-react"

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<ModelMetrics | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadMetrics = async () => {
      try {
        // In a real application, this would fetch from the API
        // For demo purposes, we'll use the local function
        const modelMetrics = getModelMetrics()
        setMetrics(modelMetrics)
      } catch (err) {
        console.error("Error loading metrics:", err)
        setError("Failed to load model performance metrics")
      } finally {
        setIsLoading(false)
      }
    }

    loadMetrics()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-pulse" />
              <p className="text-lg text-gray-600">Loading dashboard...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !metrics) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <Alert variant="destructive" className="max-w-2xl mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error || "Failed to load metrics"}</AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Performance Dashboard</h1>
          <p className="text-gray-600">Monitor model performance and system analytics</p>
        </div>

        {/* Model Status Alert */}
        <Alert className="mb-6 border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700">
            <div className="flex items-center justify-between">
              <span>
                <strong>Model Status:</strong> Active and performing well. Last updated:{" "}
                {new Date().toLocaleDateString()}
              </span>
              <Badge className="bg-green-100 text-green-700 border-0">Healthy</Badge>
            </div>
          </AlertDescription>
        </Alert>

        {/* Key Performance Indicators */}
        <MetricsOverview metrics={metrics} />

        {/* Performance Charts */}
        <PerformanceCharts metrics={metrics} />

        {/* Model Information */}
        <ModelInfo metrics={metrics} />
      </div>
    </div>
  )
}

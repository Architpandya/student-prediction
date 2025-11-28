"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PredictionCard } from "@/components/prediction-card"
import { BatchSummary } from "@/components/batch-summary"
import { predictBatch } from "@/lib/ml-model"
import { calculateBatchSummary, exportPredictionsToCSV, downloadCSV } from "@/lib/model-utils"
import type { StudentData, PredictionResult } from "@/lib/types"
import { Brain, Download, AlertTriangle, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PredictPage() {
  const [studentData, setStudentData] = useState<StudentData[]>([])
  const [predictions, setPredictions] = useState<PredictionResult[]>([])
  const [inputMethod, setInputMethod] = useState<"manual" | "csv" | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      // Retrieve data from sessionStorage
      const storedData = sessionStorage.getItem("studentData")
      const storedMethod = sessionStorage.getItem("inputMethod")

      if (!storedData) {
        setError("No student data found. Please go back and enter data first.")
        setIsLoading(false)
        return
      }

      const data: StudentData[] = JSON.parse(storedData)
      const method = storedMethod as "manual" | "csv"

      setStudentData(data)
      setInputMethod(method)

      // Generate predictions
      const results = predictBatch(data)
      setPredictions(results)
    } catch (err) {
      console.error("Error loading data:", err)
      setError("Error loading student data. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleExportCSV = () => {
    if (predictions.length === 0) return

    const csvContent = exportPredictionsToCSV(predictions)
    const timestamp = new Date().toISOString().split("T")[0]
    downloadCSV(csvContent, `student_predictions_${timestamp}.csv`)
  }

  const batchSummary = predictions.length > 0 ? calculateBatchSummary(predictions) : null

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <Brain className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-pulse" />
              <p className="text-lg text-gray-600">Generating predictions...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <Alert variant="destructive" className="max-w-2xl mx-auto">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-4">
                <p>{error}</p>
                <Link href="/input">
                  <Button variant="outline">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Go Back to Data Input
                  </Button>
                </Link>
              </div>
            </AlertDescription>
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Prediction Results</h1>
              <p className="text-gray-600">
                {inputMethod === "manual" ? "Individual" : "Batch"} predictions for {predictions.length} student
                {predictions.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="flex space-x-3">
              <Link href="/input">
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  New Prediction
                </Button>
              </Link>
              {predictions.length > 0 && (
                <Button onClick={handleExportCSV}>
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Success Alert */}
        <Alert className="mb-6 border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700">
            Successfully generated predictions for {predictions.length} student{predictions.length !== 1 ? "s" : ""}.
            {batchSummary && batchSummary.atRiskCount > 0 && (
              <span className="font-medium">
                {" "}
                {batchSummary.atRiskCount} student{batchSummary.atRiskCount !== 1 ? "s" : ""} identified as at-risk.
              </span>
            )}
          </AlertDescription>
        </Alert>

        {/* Content Tabs */}
        <Tabs defaultValue={predictions.length === 1 ? "individual" : "summary"} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="summary">Summary & Overview</TabsTrigger>
            <TabsTrigger value="individual">Individual Results</TabsTrigger>
          </TabsList>

          <TabsContent value="summary">
            {batchSummary && <BatchSummary summary={batchSummary} predictions={predictions} />}
          </TabsContent>

          <TabsContent value="individual">
            <div className="space-y-6">
              {predictions.map((prediction, index) => (
                <PredictionCard
                  key={prediction.student_id || index}
                  prediction={prediction}
                  originalData={studentData[index]}
                  index={index}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

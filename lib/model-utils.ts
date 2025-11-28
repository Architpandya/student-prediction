import type { PredictionResult } from "./types"

/**
 * Calculates summary statistics for a batch of predictions
 */
export function calculateBatchSummary(predictions: PredictionResult[]) {
  const total = predictions.length
  const passCount = predictions.filter((p) => p.predicted_outcome === "pass").length
  const failCount = total - passCount

  const avgProbability = predictions.reduce((sum, p) => sum + p.probability, 0) / total

  const confidenceCounts = {
    high: predictions.filter((p) => p.confidence === "high").length,
    medium: predictions.filter((p) => p.confidence === "medium").length,
    low: predictions.filter((p) => p.confidence === "low").length,
  }

  const atRiskStudents = predictions.filter((p) => p.predicted_outcome === "fail" || p.probability < 0.6)

  return {
    total,
    passCount,
    failCount,
    passRate: (passCount / total) * 100,
    failRate: (failCount / total) * 100,
    avgProbability: avgProbability * 100,
    confidenceCounts,
    atRiskCount: atRiskStudents.length,
    atRiskRate: (atRiskStudents.length / total) * 100,
    atRiskStudents: atRiskStudents.slice(0, 10), // Top 10 at-risk students
  }
}

/**
 * Exports predictions to CSV format
 */
export function exportPredictionsToCSV(predictions: PredictionResult[]): string {
  const headers = [
    "student_id",
    "predicted_outcome",
    "probability",
    "confidence",
    "top_contributing_factor",
    "prior_grade_importance",
    "attendance_importance",
    "assignment_importance",
  ]

  const rows = predictions.map((pred) => [
    pred.student_id || "N/A",
    pred.predicted_outcome,
    (pred.probability * 100).toFixed(1),
    pred.confidence,
    pred.explanation.top_feature,
    (pred.explanation.feature_importance.prior_grade * 100).toFixed(1),
    (pred.explanation.feature_importance.attendance_rate * 100).toFixed(1),
    (pred.explanation.feature_importance.assignment_completion_rate * 100).toFixed(1),
  ])

  return [headers, ...rows].map((row) => row.join(",")).join("\n")
}

/**
 * Downloads CSV file
 */
export function downloadCSV(csvContent: string, filename: string) {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)
  link.setAttribute("href", url)
  link.setAttribute("download", filename)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Generates risk level color coding
 */
export function getRiskColor(probability: number): string {
  if (probability >= 0.75) return "text-green-600" // Low risk
  if (probability >= 0.5) return "text-yellow-600" // Medium risk
  return "text-red-600" // High risk
}

/**
 * Generates risk level background color
 */
export function getRiskBgColor(probability: number): string {
  if (probability >= 0.75) return "bg-green-50 border-green-200" // Low risk
  if (probability >= 0.5) return "bg-yellow-50 border-yellow-200" // Medium risk
  return "bg-red-50 border-red-200" // High risk
}

/**
 * Formats probability as percentage
 */
export function formatProbability(probability: number): string {
  return `${(probability * 100).toFixed(1)}%`
}

/**
 * Gets confidence badge styling
 */
export function getConfidenceBadge(confidence: "high" | "medium" | "low"): {
  color: string
  bg: string
  text: string
} {
  switch (confidence) {
    case "high":
      return { color: "text-green-700", bg: "bg-green-100", text: "High Confidence" }
    case "medium":
      return { color: "text-yellow-700", bg: "bg-yellow-100", text: "Medium Confidence" }
    case "low":
      return { color: "text-red-700", bg: "bg-red-100", text: "Low Confidence" }
  }
}

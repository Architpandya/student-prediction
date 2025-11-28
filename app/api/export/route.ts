import { type NextRequest, NextResponse } from "next/server"
import { exportPredictionsToCSV } from "@/lib/model-utils"
import type { PredictionResult } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { predictions, format = "csv" } = body

    if (!Array.isArray(predictions)) {
      return NextResponse.json({ error: "Predictions must be an array" }, { status: 400 })
    }

    if (predictions.length === 0) {
      return NextResponse.json({ error: "No predictions to export" }, { status: 400 })
    }

    switch (format.toLowerCase()) {
      case "csv": {
        const csvContent = exportPredictionsToCSV(predictions)
        return new NextResponse(csvContent, {
          headers: {
            "Content-Type": "text/csv",
            "Content-Disposition": `attachment; filename="predictions_${new Date().toISOString().split("T")[0]}.csv"`,
          },
        })
      }

      case "json": {
        const jsonContent = JSON.stringify(
          {
            export_date: new Date().toISOString(),
            total_predictions: predictions.length,
            predictions: predictions,
          },
          null,
          2,
        )
        return new NextResponse(jsonContent, {
          headers: {
            "Content-Type": "application/json",
            "Content-Disposition": `attachment; filename="predictions_${new Date().toISOString().split("T")[0]}.json"`,
          },
        })
      }

      case "summary": {
        const summary = {
          export_date: new Date().toISOString(),
          total_students: predictions.length,
          pass_predictions: predictions.filter((p: PredictionResult) => p.predicted_outcome === "pass").length,
          fail_predictions: predictions.filter((p: PredictionResult) => p.predicted_outcome === "fail").length,
          high_confidence: predictions.filter((p: PredictionResult) => p.confidence === "high").length,
          medium_confidence: predictions.filter((p: PredictionResult) => p.confidence === "medium").length,
          low_confidence: predictions.filter((p: PredictionResult) => p.confidence === "low").length,
          average_probability: (
            predictions.reduce((sum: number, p: PredictionResult) => sum + p.probability, 0) / predictions.length
          ).toFixed(3),
          at_risk_students: predictions.filter((p: PredictionResult) => p.probability < 0.6).length,
        }

        return NextResponse.json(summary)
      }

      default:
        return NextResponse.json({ error: "Unsupported format. Use 'csv', 'json', or 'summary'" }, { status: 400 })
    }
  } catch (error) {
    console.error("Export API error:", error)
    return NextResponse.json({ error: "Export failed" }, { status: 500 })
  }
}

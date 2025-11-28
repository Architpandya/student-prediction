import { NextResponse } from "next/server"
import { getModelMetrics } from "@/lib/ml-model"

export async function GET() {
  try {
    const metrics = getModelMetrics()
    return NextResponse.json(metrics)
  } catch (error) {
    console.error("Model metrics API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

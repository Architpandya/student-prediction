// Client-side API utilities for making requests to the prediction API

import type { StudentData, PredictionResult, ModelMetrics } from "./types"

const API_BASE = "/api"

export class ApiClient {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE}${endpoint}`
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Request failed" }))
      throw new Error(error.error || `HTTP ${response.status}`)
    }

    return response.json()
  }

  async healthCheck() {
    return this.request<{
      status: string
      timestamp: string
      version: string
      services: Record<string, string>
      uptime: number
    }>("/health")
  }

  async validateStudents(students: StudentData[]) {
    return this.request<{
      summary: {
        total: number
        valid: number
        invalid: number
        validation_passed: boolean
      }
      results: Array<{
        index: number
        student_id: string
        valid: boolean
        errors: Array<{ field: string; message: string }>
      }>
    }>("/validate", {
      method: "POST",
      body: JSON.stringify({ students }),
    })
  }

  async predict(students: StudentData[]) {
    return this.request<{
      predictions: PredictionResult[]
      summary: {
        total: number
        processed: number
        errors: number
      }
    }>("/predict", {
      method: "POST",
      body: JSON.stringify({ students }),
    })
  }

  async getModelMetrics() {
    return this.request<ModelMetrics>("/model-metrics")
  }

  async exportPredictions(predictions: PredictionResult[], format: "csv" | "json" | "summary" = "csv") {
    if (format === "summary") {
      return this.request<{
        export_date: string
        total_students: number
        pass_predictions: number
        fail_predictions: number
        high_confidence: number
        medium_confidence: number
        low_confidence: number
        average_probability: string
        at_risk_students: number
      }>("/export", {
        method: "POST",
        body: JSON.stringify({ predictions, format }),
      })
    }

    // For CSV and JSON, return the raw response for download
    const response = await fetch(`${API_BASE}/export`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ predictions, format }),
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Export failed" }))
      throw new Error(error.error || `HTTP ${response.status}`)
    }

    return response
  }

  async getApiInfo() {
    return this.request<{
      name: string
      version: string
      description: string
      endpoints: Record<string, any>
      data_schema: Record<string, any>
      privacy_features: string[]
      model_info: Record<string, any>
    }>("/info")
  }
}

// Export singleton instance
export const apiClient = new ApiClient()

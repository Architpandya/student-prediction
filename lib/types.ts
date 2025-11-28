// Core data types for the student performance predictor

export interface StudentData {
  student_id?: string // Optional anonymized ID
  attendance_rate: number // 0-100
  prior_grade: number // 0-100 normalized
  assignment_completion_rate: number // 0-100
}

export interface StudentRecord extends StudentData {
  outcome?: "pass" | "fail" // Target variable for training
}

export interface PredictionResult {
  student_id?: string
  predicted_outcome: "pass" | "fail"
  probability: number // 0-1
  confidence: "high" | "medium" | "low"
  explanation: {
    top_feature: string
    feature_importance: Record<string, number>
  }
}

export interface ModelMetrics {
  accuracy: number
  precision: number
  recall: number
  f1_score: number
  auc: number
  recall_fail: number // Specific metric for catching at-risk students
}

export interface ValidationError {
  field: string
  message: string
}

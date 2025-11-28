import type { StudentData, PredictionResult, ModelMetrics } from "./types"

// Mock ML model coefficients (simulating a trained logistic regression)
// Features are normalized to 0-1, so coefficients should be on a comparable scale
// to ensure realistic probabilities across typical input ranges.
const MODEL_COEFFICIENTS = {
  intercept: -2.0,
  attendance_rate: 2.0, // Higher attendance = higher pass probability
  prior_grade: 2.5, // Higher prior grade = higher pass probability
  assignment_completion_rate: 1.5, // Higher completion = higher pass probability
}

// Feature importance weights (normalized to sum to 1)
const FEATURE_IMPORTANCE = {
  prior_grade: 0.45, // Most important predictor
  attendance_rate: 0.35, // Second most important
  assignment_completion_rate: 0.2, // Least important but still significant
}

/**
 * Preprocesses student data for prediction
 */
function preprocessData(data: StudentData): StudentData {
  return {
    student_id: data.student_id,
    // Normalize to 0-1 scale for model input
    attendance_rate: data.attendance_rate / 100,
    prior_grade: data.prior_grade / 100,
    assignment_completion_rate: data.assignment_completion_rate / 100,
  }
}

/**
 * Calculates logistic regression probability
 */
function logisticFunction(z: number): number {
  return 1 / (1 + Math.exp(-z))
}

/**
 * Generates prediction for a single student
 */
export function predictStudent(data: StudentData): PredictionResult {
  const processed = preprocessData(data)

  // Calculate linear combination (logit)
  const logit =
    MODEL_COEFFICIENTS.intercept +
    MODEL_COEFFICIENTS.attendance_rate * processed.attendance_rate +
    MODEL_COEFFICIENTS.prior_grade * processed.prior_grade +
    MODEL_COEFFICIENTS.assignment_completion_rate * processed.assignment_completion_rate

  // Convert to probability using logistic function
  const probability = logisticFunction(logit)

  // Determine prediction (threshold at 0.5)
  const predicted_outcome: "pass" | "fail" = probability >= 0.5 ? "pass" : "fail"

  // Determine confidence level
  const confidence_score = Math.abs(probability - 0.5) * 2 // 0 to 1 scale
  let confidence: "high" | "medium" | "low"
  if (confidence_score >= 0.7) confidence = "high"
  else if (confidence_score >= 0.4) confidence = "medium"
  else confidence = "low"

  // Calculate feature contributions for explanation
  const contributions = {
    attendance_rate: MODEL_COEFFICIENTS.attendance_rate * processed.attendance_rate,
    prior_grade: MODEL_COEFFICIENTS.prior_grade * processed.prior_grade,
    assignment_completion_rate: MODEL_COEFFICIENTS.assignment_completion_rate * processed.assignment_completion_rate,
  }

  // Find the most influential feature
  const topFeature = Object.entries(contributions).reduce(
    (max, [feature, value]) => (Math.abs(value) > Math.abs(contributions[max]) ? feature : max),
    "prior_grade",
  )

  const topFeatureNames: Record<string, string> = {
    attendance_rate: "Attendance Rate",
    prior_grade: "Prior Grade",
    assignment_completion_rate: "Assignment Completion",
  }

  return {
    student_id: data.student_id,
    predicted_outcome,
    probability,
    confidence,
    explanation: {
      top_feature: topFeatureNames[topFeature],
      feature_importance: FEATURE_IMPORTANCE,
    },
  }
}

/**
 * Generates predictions for multiple students
 */
export function predictBatch(students: StudentData[]): PredictionResult[] {
  return students.map(predictStudent)
}

/**
 * Calculates model performance metrics (simulated for demo)
 */
export function getModelMetrics(): ModelMetrics {
  // These are realistic metrics for a simple model on this type of problem
  return {
    accuracy: 0.78,
    precision: 0.74,
    recall: 0.82,
    f1_score: 0.78,
    auc: 0.83,
    recall_fail: 0.85, // High recall for at-risk students (key requirement)
  }
}

/**
 * Generates feature importance explanation text
 */
export function explainPrediction(result: PredictionResult, originalData: StudentData): string {
  const { predicted_outcome, probability, explanation } = result
  const confidence_pct = Math.round(probability * 100)

  let explanation_text = `This student is predicted to ${predicted_outcome} with ${confidence_pct}% confidence. `

  if (explanation.top_feature === "Prior Grade") {
    if (originalData.prior_grade >= 80) {
      explanation_text += "The strong prior academic performance is the main positive indicator."
    } else if (originalData.prior_grade >= 60) {
      explanation_text += "The moderate prior academic performance suggests average risk."
    } else {
      explanation_text += "The low prior academic performance is the main risk factor."
    }
  } else if (explanation.top_feature === "Attendance Rate") {
    if (originalData.attendance_rate >= 90) {
      explanation_text += "The excellent attendance record is a strong positive indicator."
    } else if (originalData.attendance_rate >= 75) {
      explanation_text += "The good attendance record is helpful but could be improved."
    } else {
      explanation_text += "The poor attendance record is a significant risk factor."
    }
  } else {
    if (originalData.assignment_completion_rate >= 90) {
      explanation_text += "The high assignment completion rate shows good engagement."
    } else if (originalData.assignment_completion_rate >= 75) {
      explanation_text += "The moderate assignment completion rate suggests room for improvement."
    } else {
      explanation_text += "The low assignment completion rate indicates disengagement risk."
    }
  }

  return explanation_text
}

/**
 * Provides intervention recommendations based on prediction
 */
export function getInterventionRecommendations(result: PredictionResult, originalData: StudentData): string[] {
  const recommendations: string[] = []

  if (result.predicted_outcome === "fail" || result.probability < 0.6) {
    // At-risk student recommendations
    if (originalData.attendance_rate < 80) {
      recommendations.push("Implement attendance monitoring and support interventions")
    }
    if (originalData.assignment_completion_rate < 75) {
      recommendations.push("Provide additional assignment support and deadline reminders")
    }
    if (originalData.prior_grade < 70) {
      recommendations.push("Consider tutoring or additional academic support")
    }
    recommendations.push("Schedule regular check-ins with student and parents")
  } else if (result.probability < 0.75) {
    // Moderate risk recommendations
    recommendations.push("Monitor progress closely and provide proactive support")
    if (originalData.attendance_rate < 90) {
      recommendations.push("Encourage consistent attendance")
    }
  } else {
    // Low risk recommendations
    recommendations.push("Continue current support level")
    recommendations.push("Consider this student as a peer mentor candidate")
  }

  return recommendations
}

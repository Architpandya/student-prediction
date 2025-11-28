import { NextResponse } from "next/server"

export async function GET() {
  const apiInfo = {
    name: "Student Performance Predictor API",
    version: "1.0.0",
    description: "Privacy-preserving ML system for predicting student academic outcomes with minimal data",
    author: "Archit Pandya",
    endpoints: {
      "/api/health": {
        method: "GET",
        description: "Health check endpoint",
        response: "System health status and uptime",
      },
      "/api/info": {
        method: "GET",
        description: "API information and documentation",
        response: "API metadata and endpoint documentation",
      },
      "/api/validate": {
        method: "POST",
        description: "Validate student data format",
        body: "{ students: StudentData[] }",
        response: "Validation results for each student record",
      },
      "/api/predict": {
        method: "POST",
        description: "Generate predictions for student data",
        body: "{ students: StudentData[] }",
        response: "Predictions with explanations and confidence scores",
      },
      "/api/model-metrics": {
        method: "GET",
        description: "Get model performance metrics",
        response: "Model accuracy, precision, recall, F1, and AUC scores",
      },
      "/api/export": {
        method: "POST",
        description: "Export predictions in various formats",
        body: "{ predictions: PredictionResult[], format: string }",
        response: "Formatted export data",
      },
    },
    data_schema: {
      StudentData: {
        student_id: "string (optional) - Anonymized student identifier",
        attendance_rate: "number (0-100) - Percentage of classes attended",
        prior_grade: "number (0-100) - Previous term grade or GPA",
        assignment_completion_rate: "number (0-100) - Percentage of assignments completed",
      },
      PredictionResult: {
        student_id: "string (optional) - Student identifier",
        predicted_outcome: "'pass' | 'fail' - Predicted academic outcome",
        probability: "number (0-1) - Confidence probability",
        confidence: "'high' | 'medium' | 'low' - Confidence level",
        explanation: "object - Feature importance and explanation",
      },
    },
    privacy_features: [
      "Minimal data collection (only 3-4 fields required)",
      "No sensitive personal attributes collected",
      "Optional anonymized student identifiers",
      "No persistent data storage by default",
      "Encrypted data transmission (HTTPS)",
    ],
    model_info: {
      algorithm: "Logistic Regression",
      features: ["attendance_rate", "prior_grade", "assignment_completion_rate"],
      target: "Binary classification (pass/fail)",
      interpretability: "High - provides feature importance and explanations",
    },
  }

  return NextResponse.json(apiInfo)
}

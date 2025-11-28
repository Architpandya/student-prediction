"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { explainPrediction, getInterventionRecommendations } from "@/lib/ml-model"
import { getRiskColor, getRiskBgColor, formatProbability, getConfidenceBadge } from "@/lib/model-utils"
import type { PredictionResult, StudentData } from "@/lib/types"
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, User, Target } from "lucide-react"

interface PredictionCardProps {
  prediction: PredictionResult
  originalData: StudentData
  index: number
}

export function PredictionCard({ prediction, originalData, index }: PredictionCardProps) {
  const explanation = explainPrediction(prediction, originalData)
  const recommendations = getInterventionRecommendations(prediction, originalData)
  const confidenceBadge = getConfidenceBadge(prediction.confidence)
  const riskColor = getRiskColor(prediction.probability)
  const riskBgColor = getRiskBgColor(prediction.probability)

  const PredictionIcon = prediction.predicted_outcome === "pass" ? CheckCircle : AlertTriangle
  const TrendIcon = prediction.predicted_outcome === "pass" ? TrendingUp : TrendingDown

  return (
    <Card className={`${riskBgColor} transition-all hover:shadow-lg`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <User className="h-5 w-5 text-gray-500" />
            <div>
              <CardTitle className="text-lg">{prediction.student_id || `Student ${index + 1}`}</CardTitle>
              <CardDescription>Performance Prediction</CardDescription>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className={`${confidenceBadge.bg} ${confidenceBadge.color} border-0`}>{confidenceBadge.text}</Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Main Prediction */}
        <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
          <div className="flex items-center space-x-3">
            <PredictionIcon className={`h-8 w-8 ${riskColor}`} />
            <div>
              <p className="text-lg font-semibold text-gray-900">
                Predicted to {prediction.predicted_outcome.toUpperCase()}
              </p>
              <p className={`text-sm ${riskColor} font-medium`}>
                {formatProbability(prediction.probability)} confidence
              </p>
            </div>
          </div>
          <TrendIcon className={`h-6 w-6 ${riskColor}`} />
        </div>

        {/* Input Data Summary */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-white rounded-lg border">
            <p className="text-sm text-gray-500">Attendance</p>
            <p className="text-lg font-semibold text-gray-900">{originalData.attendance_rate}%</p>
          </div>
          <div className="text-center p-3 bg-white rounded-lg border">
            <p className="text-sm text-gray-500">Prior Grade</p>
            <p className="text-lg font-semibold text-gray-900">{originalData.prior_grade}</p>
          </div>
          <div className="text-center p-3 bg-white rounded-lg border">
            <p className="text-sm text-gray-500">Assignments</p>
            <p className="text-lg font-semibold text-gray-900">{originalData.assignment_completion_rate}%</p>
          </div>
        </div>

        {/* Feature Importance */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900 flex items-center">
            <Target className="h-4 w-4 mr-2" />
            Feature Importance
          </h4>
          <div className="space-y-2">
            {Object.entries(prediction.explanation.feature_importance).map(([feature, importance]) => {
              const featureNames: Record<string, string> = {
                prior_grade: "Prior Grade",
                attendance_rate: "Attendance Rate",
                assignment_completion_rate: "Assignment Completion",
              }
              return (
                <div key={feature} className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 w-32">{featureNames[feature]}</span>
                  <Progress value={importance * 100} className="flex-1" />
                  <span className="text-sm font-medium text-gray-900 w-12">{Math.round(importance * 100)}%</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Explanation */}
        <Alert className="bg-blue-50 border-blue-200">
          <AlertTriangle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-800">
            <strong>Explanation:</strong> {explanation}
          </AlertDescription>
        </Alert>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900">Recommended Actions</h4>
            <ul className="space-y-2">
              {recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

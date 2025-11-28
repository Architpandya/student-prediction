"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { ModelMetrics } from "@/lib/types"
import { Info, Settings, AlertTriangle, CheckCircle, Brain, Database } from "lucide-react"

interface ModelInfoProps {
  metrics: ModelMetrics
}

export function ModelInfo({ metrics }: ModelInfoProps) {
  const modelSpecs = {
    algorithm: "Logistic Regression",
    features: 3,
    trainingData: "Simulated Dataset",
    lastUpdated: new Date().toLocaleDateString(),
    version: "1.0.0",
    environment: "Production",
  }

  const getOverallHealth = () => {
    const avgScore = (metrics.accuracy + metrics.precision + metrics.recall + metrics.f1_score + metrics.auc) / 5
    if (avgScore >= 0.8) return { status: "Excellent", color: "green", icon: CheckCircle }
    if (avgScore >= 0.7) return { status: "Good", color: "yellow", icon: Info }
    return { status: "Needs Attention", color: "red", icon: AlertTriangle }
  }

  const health = getOverallHealth()
  const HealthIcon = health.icon

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Model Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="h-5 w-5 mr-2" />
            Model Information
          </CardTitle>
          <CardDescription>Technical specifications and configuration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">Algorithm</p>
              <p className="text-sm text-gray-900">{modelSpecs.algorithm}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Version</p>
              <p className="text-sm text-gray-900">{modelSpecs.version}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Features</p>
              <p className="text-sm text-gray-900">{modelSpecs.features} input features</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Environment</p>
              <Badge className="bg-green-100 text-green-700 border-0">{modelSpecs.environment}</Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Last Updated</p>
              <p className="text-sm text-gray-900">{modelSpecs.lastUpdated}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Training Data</p>
              <p className="text-sm text-gray-900">{modelSpecs.trainingData}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Health */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="h-5 w-5 mr-2" />
            System Health
          </CardTitle>
          <CardDescription>Overall model and system status</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <HealthIcon className={`h-6 w-6 text-${health.color}-600`} />
              <div>
                <p className="font-medium text-gray-900">Overall Health</p>
                <p className="text-sm text-gray-500">Model performance status</p>
              </div>
            </div>
            <Badge className={`bg-${health.color}-100 text-${health.color}-700 border-0`}>{health.status}</Badge>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">At-Risk Detection</span>
              <Badge
                className={metrics.recall_fail >= 0.8 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}
                variant="outline"
              >
                {metrics.recall_fail >= 0.8 ? "Optimal" : "Good"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Prediction Accuracy</span>
              <Badge
                className={metrics.accuracy >= 0.75 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}
                variant="outline"
              >
                {metrics.accuracy >= 0.75 ? "Good" : "Fair"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Model Stability</span>
              <Badge className="bg-green-100 text-green-700" variant="outline">
                Stable
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Database className="h-5 w-5 mr-2" />
            Recommendations
          </CardTitle>
          <CardDescription>Suggestions for improving model performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {metrics.recall_fail < 0.85 && (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>At-Risk Detection:</strong> Consider collecting additional features or adjusting the
                  classification threshold to improve recall for at-risk students.
                </AlertDescription>
              </Alert>
            )}

            {metrics.accuracy < 0.8 && (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <strong>Overall Accuracy:</strong> Model accuracy could be improved with more training data or feature
                  engineering.
                </AlertDescription>
              </Alert>
            )}

            <Alert className="border-blue-200 bg-blue-50">
              <CheckCircle className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800">
                <strong>Privacy Compliance:</strong> Model successfully operates with minimal data collection while
                maintaining good performance.
              </AlertDescription>
            </Alert>

            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                <strong>Interpretability:</strong> Model provides clear explanations for all predictions, supporting
                educator decision-making.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

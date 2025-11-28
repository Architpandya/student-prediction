"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { formatProbability, getRiskColor } from "@/lib/model-utils"
import type { PredictionResult } from "@/lib/types"
import { Users, TrendingUp, TrendingDown, AlertTriangle, BarChart3, Target } from "lucide-react"

interface BatchSummaryProps {
  summary: {
    total: number
    passCount: number
    failCount: number
    passRate: number
    failRate: number
    avgProbability: number
    confidenceCounts: {
      high: number
      medium: number
      low: number
    }
    atRiskCount: number
    atRiskRate: number
    atRiskStudents: PredictionResult[]
  }
  predictions: PredictionResult[]
}

export function BatchSummary({ summary, predictions }: BatchSummaryProps) {
  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pass Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{summary.passRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">{summary.passCount} students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">At-Risk Rate</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{summary.atRiskRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">{summary.atRiskCount} students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{summary.avgProbability.toFixed(1)}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Pass/Fail Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Prediction Distribution
          </CardTitle>
          <CardDescription>Overview of predicted outcomes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-green-700">Pass Predictions</span>
              <span className="text-sm text-green-700">{summary.passCount} students</span>
            </div>
            <Progress value={summary.passRate} className="h-2" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-red-700">Fail Predictions</span>
              <span className="text-sm text-red-700">{summary.failCount} students</span>
            </div>
            <Progress value={summary.failRate} className="h-2 bg-red-100" />
          </div>
        </CardContent>
      </Card>

      {/* Confidence Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Prediction Confidence</CardTitle>
          <CardDescription>Distribution of confidence levels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-100 text-green-700 border-0">High</Badge>
              <span className="text-sm">{summary.confidenceCounts.high}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-yellow-100 text-yellow-700 border-0">Medium</Badge>
              <span className="text-sm">{summary.confidenceCounts.medium}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-red-100 text-red-700 border-0">Low</Badge>
              <span className="text-sm">{summary.confidenceCounts.low}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* At-Risk Students Alert */}
      {summary.atRiskCount > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <div className="space-y-3">
              <p className="font-medium">
                {summary.atRiskCount} student{summary.atRiskCount !== 1 ? "s" : ""} identified as at-risk and may need
                immediate intervention.
              </p>
              <div className="space-y-2">
                <p className="text-sm font-medium">Top At-Risk Students:</p>
                {summary.atRiskStudents.slice(0, 5).map((student, index) => (
                  <div key={student.student_id || index} className="flex items-center justify-between text-sm">
                    <span>{student.student_id || `Student ${index + 1}`}</span>
                    <span className={getRiskColor(student.probability)}>
                      {formatProbability(student.probability)} pass probability
                    </span>
                  </div>
                ))}
                {summary.atRiskStudents.length > 5 && (
                  <p className="text-sm">...and {summary.atRiskStudents.length - 5} more</p>
                )}
              </div>
            </div>
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}

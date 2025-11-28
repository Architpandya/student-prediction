"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import type { ModelMetrics } from "@/lib/types"
import { Target, TrendingUp, AlertTriangle, CheckCircle, Users, Brain } from "lucide-react"

interface MetricsOverviewProps {
  metrics: ModelMetrics
}

export function MetricsOverview({ metrics }: MetricsOverviewProps) {
  const getMetricColor = (value: number, threshold = 0.7) => {
    if (value >= threshold + 0.1) return "text-green-600"
    if (value >= threshold) return "text-yellow-600"
    return "text-red-600"
  }

  const getMetricBadge = (value: number, threshold = 0.7) => {
    if (value >= threshold + 0.1) return { bg: "bg-green-100", color: "text-green-700", text: "Excellent" }
    if (value >= threshold) return { bg: "bg-yellow-100", color: "text-yellow-700", text: "Good" }
    return { bg: "bg-red-100", color: "text-red-700", text: "Needs Improvement" }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {/* Overall Accuracy */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Overall Accuracy</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${getMetricColor(metrics.accuracy)}`}>
            {(metrics.accuracy * 100).toFixed(1)}%
          </div>
          <Progress value={metrics.accuracy * 100} className="mt-2" />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">Model accuracy on test data</p>
            <Badge
              className={`${getMetricBadge(metrics.accuracy).bg} ${getMetricBadge(metrics.accuracy).color} border-0`}
            >
              {getMetricBadge(metrics.accuracy).text}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Recall for At-Risk Students */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">At-Risk Detection</CardTitle>
          <AlertTriangle className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${getMetricColor(metrics.recall_fail, 0.8)}`}>
            {(metrics.recall_fail * 100).toFixed(1)}%
          </div>
          <Progress value={metrics.recall_fail * 100} className="mt-2" />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">Recall for failing students</p>
            <Badge
              className={`${getMetricBadge(metrics.recall_fail, 0.8).bg} ${getMetricBadge(metrics.recall_fail, 0.8).color} border-0`}
            >
              {getMetricBadge(metrics.recall_fail, 0.8).text}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Precision */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Precision</CardTitle>
          <CheckCircle className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${getMetricColor(metrics.precision)}`}>
            {(metrics.precision * 100).toFixed(1)}%
          </div>
          <Progress value={metrics.precision * 100} className="mt-2" />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">Prediction precision</p>
            <Badge
              className={`${getMetricBadge(metrics.precision).bg} ${getMetricBadge(metrics.precision).color} border-0`}
            >
              {getMetricBadge(metrics.precision).text}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* F1 Score */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">F1 Score</CardTitle>
          <TrendingUp className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${getMetricColor(metrics.f1_score)}`}>
            {(metrics.f1_score * 100).toFixed(1)}%
          </div>
          <Progress value={metrics.f1_score * 100} className="mt-2" />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">Balanced performance metric</p>
            <Badge
              className={`${getMetricBadge(metrics.f1_score).bg} ${getMetricBadge(metrics.f1_score).color} border-0`}
            >
              {getMetricBadge(metrics.f1_score).text}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* AUC Score */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">AUC Score</CardTitle>
          <Brain className="h-4 w-4 text-purple-500" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${getMetricColor(metrics.auc)}`}>{(metrics.auc * 100).toFixed(1)}%</div>
          <Progress value={metrics.auc * 100} className="mt-2" />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">Area under ROC curve</p>
            <Badge className={`${getMetricBadge(metrics.auc).bg} ${getMetricBadge(metrics.auc).color} border-0`}>
              {getMetricBadge(metrics.auc).text}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Overall Recall */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Overall Recall</CardTitle>
          <Users className="h-4 w-4 text-indigo-500" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${getMetricColor(metrics.recall)}`}>
            {(metrics.recall * 100).toFixed(1)}%
          </div>
          <Progress value={metrics.recall * 100} className="mt-2" />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">Overall recall rate</p>
            <Badge className={`${getMetricBadge(metrics.recall).bg} ${getMetricBadge(metrics.recall).color} border-0`}>
              {getMetricBadge(metrics.recall).text}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

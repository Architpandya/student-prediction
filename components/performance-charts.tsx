"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts"
import type { ModelMetrics } from "@/lib/types"
import { BarChart3, PieChartIcon, TrendingUp } from "lucide-react"

interface PerformanceChartsProps {
  metrics: ModelMetrics
}

export function PerformanceCharts({ metrics }: PerformanceChartsProps) {
  // Metrics comparison data
  const metricsData = [
    { name: "Accuracy", value: metrics.accuracy * 100, color: "#3b82f6" },
    { name: "Precision", value: metrics.precision * 100, color: "#10b981" },
    { name: "Recall", value: metrics.recall * 100, color: "#f59e0b" },
    { name: "F1 Score", value: metrics.f1_score * 100, color: "#8b5cf6" },
    { name: "AUC", value: metrics.auc * 100, color: "#ef4444" },
  ]

  // Feature importance data (from the model)
  const featureImportanceData = [
    { name: "Prior Grade", value: 45, color: "#3b82f6" },
    { name: "Attendance", value: 35, color: "#10b981" },
    { name: "Assignments", value: 20, color: "#f59e0b" },
  ]

  // Simulated performance over time
  const performanceOverTime = [
    { month: "Jan", accuracy: 76, recall_fail: 82 },
    { month: "Feb", accuracy: 77, recall_fail: 83 },
    { month: "Mar", accuracy: 78, recall_fail: 85 },
    { month: "Apr", accuracy: 78, recall_fail: 85 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Metrics Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Performance Metrics
          </CardTitle>
          <CardDescription>Comparison of key model performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              value: {
                label: "Score (%)",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metricsData}>
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Feature Importance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <PieChartIcon className="h-5 w-5 mr-2" />
            Feature Importance
          </CardTitle>
          <CardDescription>Relative importance of input features</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              value: {
                label: "Importance (%)",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={featureImportanceData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {featureImportanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Performance Trend */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Performance Trend
          </CardTitle>
          <CardDescription>Model performance over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              accuracy: {
                label: "Accuracy (%)",
                color: "#3b82f6",
              },
              recall_fail: {
                label: "At-Risk Recall (%)",
                color: "#ef4444",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceOverTime}>
                <XAxis dataKey="month" />
                <YAxis domain={[70, 90]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="accuracy" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6" }} />
                <Line
                  type="monotone"
                  dataKey="recall_fail"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ fill: "#ef4444" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

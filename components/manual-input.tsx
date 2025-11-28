"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { validateStudentData, normalizeStudentData } from "@/lib/validation"
import type { StudentData, ValidationError } from "@/lib/types"
import { AlertCircle, Brain } from "lucide-react"
import { useRouter } from "next/navigation"

export function ManualInput() {
  const router = useRouter()
  const [formData, setFormData] = useState<Partial<StudentData>>({
    student_id: "",
    attendance_rate: undefined,
    prior_grade: undefined,
    assignment_completion_rate: undefined,
  })
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: keyof StudentData, value: string) => {
    const numericFields = ["attendance_rate", "prior_grade", "assignment_completion_rate"]

    setFormData((prev) => ({
      ...prev,
      [field]: numericFields.includes(field) ? (value === "" ? undefined : Number.parseFloat(value)) : value,
    }))

    // Clear errors for this field when user starts typing
    setErrors((prev) => prev.filter((error) => error.field !== field))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Validate the form data
    const validationErrors = validateStudentData(formData)
    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      setIsSubmitting(false)
      return
    }

    try {
      // Normalize and store data for prediction
      const normalizedData = normalizeStudentData(formData as StudentData)

      // Store in sessionStorage for the prediction page
      sessionStorage.setItem("studentData", JSON.stringify([normalizedData]))
      sessionStorage.setItem("inputMethod", "manual")

      // Navigate to prediction page
      router.push("/predict")
    } catch (error) {
      console.error("Error processing data:", error)
      setErrors([{ field: "general", message: "An error occurred while processing your data" }])
    } finally {
      setIsSubmitting(false)
    }
  }

  const getFieldError = (field: string) => {
    return errors.find((error) => error.field === field)?.message
  }

  return (
    <div className="space-y-6">
      {/* Data Requirements Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-800 text-lg">Required Information</CardTitle>
          <CardDescription className="text-blue-600">
            We only collect the minimum data needed for accurate predictions
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-blue-700">
          <ul className="space-y-1">
            <li>
              • <strong>Attendance Rate:</strong> Percentage of classes attended (0-100%)
            </li>
            <li>
              • <strong>Prior Grade:</strong> Previous term GPA or grade percentage (0-100)
            </li>
            <li>
              • <strong>Assignment Completion:</strong> Percentage of assignments submitted (0-100%)
            </li>
            <li>
              • <strong>Student ID:</strong> Optional anonymized identifier
            </li>
          </ul>
        </CardContent>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Student ID (Optional) */}
        <div className="space-y-2">
          <Label htmlFor="student_id">Student ID (Optional)</Label>
          <Input
            id="student_id"
            type="text"
            placeholder="e.g., ANON_001"
            value={formData.student_id || ""}
            onChange={(e) => handleInputChange("student_id", e.target.value)}
            className={getFieldError("student_id") ? "border-red-500" : ""}
          />
          {getFieldError("student_id") && <p className="text-sm text-red-600">{getFieldError("student_id")}</p>}
        </div>

        {/* Attendance Rate */}
        <div className="space-y-2">
          <Label htmlFor="attendance_rate">Attendance Rate (%)*</Label>
          <Input
            id="attendance_rate"
            type="number"
            min="0"
            max="100"
            step="0.1"
            placeholder="85.5"
            value={formData.attendance_rate ?? ""}
            onChange={(e) => handleInputChange("attendance_rate", e.target.value)}
            className={getFieldError("attendance_rate") ? "border-red-500" : ""}
          />
          {getFieldError("attendance_rate") && (
            <p className="text-sm text-red-600">{getFieldError("attendance_rate")}</p>
          )}
        </div>

        {/* Prior Grade */}
        <div className="space-y-2">
          <Label htmlFor="prior_grade">Prior Grade/GPA (0-100)*</Label>
          <Input
            id="prior_grade"
            type="number"
            min="0"
            max="100"
            step="0.1"
            placeholder="78.5"
            value={formData.prior_grade ?? ""}
            onChange={(e) => handleInputChange("prior_grade", e.target.value)}
            className={getFieldError("prior_grade") ? "border-red-500" : ""}
          />
          {getFieldError("prior_grade") && <p className="text-sm text-red-600">{getFieldError("prior_grade")}</p>}
        </div>

        {/* Assignment Completion Rate */}
        <div className="space-y-2">
          <Label htmlFor="assignment_completion_rate">Assignment Completion Rate (%)*</Label>
          <Input
            id="assignment_completion_rate"
            type="number"
            min="0"
            max="100"
            step="0.1"
            placeholder="92.0"
            value={formData.assignment_completion_rate ?? ""}
            onChange={(e) => handleInputChange("assignment_completion_rate", e.target.value)}
            className={getFieldError("assignment_completion_rate") ? "border-red-500" : ""}
          />
          {getFieldError("assignment_completion_rate") && (
            <p className="text-sm text-red-600">{getFieldError("assignment_completion_rate")}</p>
          )}
        </div>

        {/* General Errors */}
        {errors.some((error) => error.field === "general") && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{errors.find((error) => error.field === "general")?.message}</AlertDescription>
          </Alert>
        )}

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>Processing...</>
          ) : (
            <>
              <Brain className="h-4 w-4 mr-2" />
              Get Prediction
            </>
          )}
        </Button>
      </form>
    </div>
  )
}

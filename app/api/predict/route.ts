import { type NextRequest, NextResponse } from "next/server"
import { predictBatch } from "@/lib/ml-model"
import { validateStudentData } from "@/lib/validation"
import type { StudentData } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { students } = body

    if (!Array.isArray(students)) {
      return NextResponse.json({ error: "Students data must be an array" }, { status: 400 })
    }

    // Validate all student records
    const validationErrors: Array<{ index: number; errors: any[] }> = []
    const validStudents: StudentData[] = []

    students.forEach((student, index) => {
      const errors = validateStudentData(student)
      if (errors.length > 0) {
        validationErrors.push({ index, errors })
      } else {
        validStudents.push(student)
      }
    })

    if (validationErrors.length > 0) {
      return NextResponse.json(
        {
          error: "Validation failed",
          validationErrors,
        },
        { status: 400 },
      )
    }

    // Generate predictions
    const predictions = predictBatch(validStudents)

    return NextResponse.json({
      predictions,
      summary: {
        total: predictions.length,
        processed: predictions.length,
        errors: 0,
      },
    })
  } catch (error) {
    console.error("Prediction API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

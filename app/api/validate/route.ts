import { type NextRequest, NextResponse } from "next/server"
import { validateStudentData } from "@/lib/validation"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { students } = body

    if (!Array.isArray(students)) {
      return NextResponse.json({ error: "Students data must be an array" }, { status: 400 })
    }

    // Validate all student records
    const validationResults = students.map((student, index) => {
      const errors = validateStudentData(student)
      return {
        index,
        student_id: student.student_id || `Student ${index + 1}`,
        valid: errors.length === 0,
        errors: errors,
      }
    })

    const validCount = validationResults.filter((result) => result.valid).length
    const invalidCount = validationResults.length - validCount

    return NextResponse.json({
      summary: {
        total: students.length,
        valid: validCount,
        invalid: invalidCount,
        validation_passed: invalidCount === 0,
      },
      results: validationResults,
    })
  } catch (error) {
    console.error("Validation API error:", error)
    return NextResponse.json({ error: "Invalid request format" }, { status: 400 })
  }
}

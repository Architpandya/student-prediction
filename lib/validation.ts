import type { StudentData, ValidationError } from "./types"

export function validateStudentData(data: Partial<StudentData>): ValidationError[] {
  const errors: ValidationError[] = []

  // Attendance rate validation
  if (data.attendance_rate === undefined || data.attendance_rate === null) {
    errors.push({ field: "attendance_rate", message: "Attendance rate is required" })
  } else if (data.attendance_rate < 0 || data.attendance_rate > 100) {
    errors.push({ field: "attendance_rate", message: "Attendance rate must be between 0 and 100" })
  }

  // Prior grade validation
  if (data.prior_grade === undefined || data.prior_grade === null) {
    errors.push({ field: "prior_grade", message: "Prior grade is required" })
  } else if (data.prior_grade < 0 || data.prior_grade > 100) {
    errors.push({ field: "prior_grade", message: "Prior grade must be between 0 and 100" })
  }

  // Assignment completion rate validation
  if (data.assignment_completion_rate === undefined || data.assignment_completion_rate === null) {
    errors.push({ field: "assignment_completion_rate", message: "Assignment completion rate is required" })
  } else if (data.assignment_completion_rate < 0 || data.assignment_completion_rate > 100) {
    errors.push({
      field: "assignment_completion_rate",
      message: "Assignment completion rate must be between 0 and 100",
    })
  }

  // Student ID validation (optional but if provided, should be non-empty)
  if (data.student_id !== undefined && data.student_id.trim() === "") {
    errors.push({ field: "student_id", message: "Student ID cannot be empty if provided" })
  }

  return errors
}

export function normalizeStudentData(data: StudentData): StudentData {
  return {
    ...data,
    attendance_rate: Math.max(0, Math.min(100, data.attendance_rate)),
    prior_grade: Math.max(0, Math.min(100, data.prior_grade)),
    assignment_completion_rate: Math.max(0, Math.min(100, data.assignment_completion_rate)),
    student_id: data.student_id?.trim() || undefined,
  }
}

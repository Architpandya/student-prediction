"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { validateStudentData, normalizeStudentData } from "@/lib/validation"
import type { StudentData, ValidationError } from "@/lib/types"
import { Upload, FileText, AlertCircle, CheckCircle, Download, Brain } from "lucide-react"
import { useRouter } from "next/navigation"

interface CsvError {
  row: number
  errors: ValidationError[]
}

export function CsvUpload() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [csvData, setCsvData] = useState<StudentData[]>([])
  const [csvErrors, setCsvErrors] = useState<CsvError[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const parseCsv = useCallback((csvText: string): StudentData[] => {
    const lines = csvText.trim().split("\n")
    if (lines.length < 2) {
      throw new Error("CSV must contain at least a header row and one data row")
    }

    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase())
    const data: StudentData[] = []
    const errors: CsvError[] = []

    // Validate headers
    const requiredHeaders = ["attendance_rate", "prior_grade", "assignment_completion_rate"]
    const missingHeaders = requiredHeaders.filter((h) => !headers.includes(h))
    if (missingHeaders.length > 0) {
      throw new Error(`Missing required columns: ${missingHeaders.join(", ")}`)
    }

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(",").map((v) => v.trim())
      const rowData: Partial<StudentData> = {}

      headers.forEach((header, index) => {
        const value = values[index] || ""

        switch (header) {
          case "student_id":
            rowData.student_id = value || undefined
            break
          case "attendance_rate":
            rowData.attendance_rate = value ? Number.parseFloat(value) : undefined
            break
          case "prior_grade":
            rowData.prior_grade = value ? Number.parseFloat(value) : undefined
            break
          case "assignment_completion_rate":
            rowData.assignment_completion_rate = value ? Number.parseFloat(value) : undefined
            break
        }
      })

      // Validate row data
      const rowErrors = validateStudentData(rowData)
      if (rowErrors.length > 0) {
        errors.push({ row: i, errors: rowErrors })
      } else {
        data.push(normalizeStudentData(rowData as StudentData))
      }
    }

    setCsvErrors(errors)
    return data
  }, [])

  const handleFileSelect = useCallback(
    async (selectedFile: File) => {
      if (!selectedFile.name.endsWith(".csv")) {
        setCsvErrors([{ row: 0, errors: [{ field: "file", message: "Please select a CSV file" }] }])
        return
      }

      setFile(selectedFile)
      setIsProcessing(true)
      setCsvErrors([])

      try {
        const text = await selectedFile.text()
        const data = parseCsv(text)
        setCsvData(data)
      } catch (error) {
        setCsvErrors([
          {
            row: 0,
            errors: [{ field: "file", message: error instanceof Error ? error.message : "Error parsing CSV" }],
          },
        ])
      } finally {
        setIsProcessing(false)
      }
    },
    [parseCsv],
  )

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(false)

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0])
      }
    },
    [handleFileSelect],
  )

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0])
    }
  }

  const downloadTemplate = () => {
    const template =
      "student_id,attendance_rate,prior_grade,assignment_completion_rate\nSTU_001,85.5,78.2,92.0\nSTU_002,92.1,88.5,95.5"
    const blob = new Blob([template], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "student_data_template.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  const handlePredictBatch = () => {
    if (csvData.length === 0) return

    // Store data for prediction page
    sessionStorage.setItem("studentData", JSON.stringify(csvData))
    sessionStorage.setItem("inputMethod", "csv")

    router.push("/predict")
  }

  return (
    <div className="space-y-6">
      {/* CSV Template Download */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800 text-lg">CSV Format</CardTitle>
          <CardDescription className="text-green-600">
            Download our template to ensure your CSV has the correct format
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={downloadTemplate} variant="outline" className="border-green-300 bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Download Template
          </Button>
        </CardContent>
      </Card>

      {/* File Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive ? "border-blue-400 bg-blue-50" : "border-gray-300 hover:border-gray-400"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-lg font-medium text-gray-700 mb-2">Drop your CSV file here, or click to browse</p>
        <p className="text-sm text-gray-500 mb-4">Supports CSV files up to 10MB</p>
        <input type="file" accept=".csv" onChange={handleFileInput} className="hidden" id="csv-upload" />
        <label htmlFor="csv-upload">
          <Button variant="outline" className="cursor-pointer bg-transparent">
            <FileText className="h-4 w-4 mr-2" />
            Select File
          </Button>
        </label>
      </div>

      {/* Processing State */}
      {isProcessing && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Processing CSV file...</AlertDescription>
        </Alert>
      )}

      {/* Errors */}
      {csvErrors.length > 0 && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <div className="space-y-2">
              <p className="font-medium">Found {csvErrors.length} error(s):</p>
              {csvErrors.slice(0, 5).map((error, index) => (
                <div key={index} className="text-sm">
                  {error.row === 0 ? "File: " : `Row ${error.row}: `}
                  {error.errors.map((e) => e.message).join(", ")}
                </div>
              ))}
              {csvErrors.length > 5 && <p className="text-sm">...and {csvErrors.length - 5} more errors</p>}
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Success and Data Preview */}
      {csvData.length > 0 && (
        <div className="space-y-4">
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-700">
              Successfully loaded {csvData.length} student record(s)
            </AlertDescription>
          </Alert>

          {/* Data Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Data Preview</CardTitle>
              <CardDescription>Showing first 5 rows of your uploaded data</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Attendance %</TableHead>
                    <TableHead>Prior Grade</TableHead>
                    <TableHead>Assignment %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {csvData.slice(0, 5).map((row, index) => (
                    <TableRow key={index}>
                      <TableCell>{row.student_id || "N/A"}</TableCell>
                      <TableCell>{row.attendance_rate}%</TableCell>
                      <TableCell>{row.prior_grade}</TableCell>
                      <TableCell>{row.assignment_completion_rate}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {csvData.length > 5 && (
                <p className="text-sm text-gray-500 mt-2">...and {csvData.length - 5} more rows</p>
              )}
            </CardContent>
          </Card>

          <Button onClick={handlePredictBatch} className="w-full" size="lg">
            <Brain className="h-4 w-4 mr-2" />
            Get Predictions for {csvData.length} Students
          </Button>
        </div>
      )}
    </div>
  )
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, Upload, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-12 w-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">Student Performance Predictor</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Privacy-preserving machine learning system that predicts student academic outcomes using minimal data inputs
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="h-5 w-5 mr-2 text-blue-600" />
                Data Input
              </CardTitle>
              <CardDescription>
                Upload CSV files or enter student data manually with minimal required fields
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/input">
                <Button className="w-full">Start Input</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="h-5 w-5 mr-2 text-green-600" />
                Predictions
              </CardTitle>
              <CardDescription>Get pass/fail predictions with explanations and confidence scores</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/predict">
                <Button className="w-full bg-transparent" variant="outline">
                  View Predictions
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-purple-600" />
                Dashboard
              </CardTitle>
              <CardDescription>Monitor model performance with accuracy metrics and analytics</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/dashboard">
                <Button className="w-full bg-transparent" variant="outline">
                  View Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Key Features */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Minimal Data Collection</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Attendance rate (0-100%)</li>
                <li>• Prior grade/GPA</li>
                <li>• Assignment completion rate</li>
                <li>• Optional anonymized student ID</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Privacy & Ethics</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• No sensitive personal attributes</li>
                <li>• Optional data storage</li>
                <li>• Encrypted data transmission</li>
                <li>• Explainable predictions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

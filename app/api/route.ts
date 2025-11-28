import { NextResponse } from "next/server"

// Root API endpoint - redirects to info
export async function GET() {
  return NextResponse.redirect(new URL("/api/info", process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"))
}

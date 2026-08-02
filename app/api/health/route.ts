import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const groqConfigured = !!process.env.GROQ_API_KEY && process.env.GROQ_API_KEY.length > 0
  const openaiConfigured = !!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.length > 0
  const geminiConfigured = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.length > 0
  const googleConfigured = !!process.env.GOOGLE_API_KEY && process.env.GOOGLE_API_KEY.length > 0

  // Get all environment variable names that contain GEMINI or GOOGLE
  const allEnvKeys = Object.keys(process.env)
  const geminiGoogleKeys = allEnvKeys.filter(key =>
    key.includes('GEMINI') || key.includes('GOOGLE')
  )

  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: {
      groqApiKey: groqConfigured ? 'configured' : 'missing',
      openaiApiKey: openaiConfigured ? 'configured' : 'missing',
      geminiApiKey: geminiConfigured ? 'configured' : 'missing',
      googleApiKey: googleConfigured ? 'configured' : 'missing',
      groqKeyLength: groqConfigured ? process.env.GROQ_API_KEY!.length : 0,
      openaiKeyLength: openaiConfigured ? process.env.OPENAI_API_KEY!.length : 0,
      geminiKeyLength: geminiConfigured ? process.env.GEMINI_API_KEY!.length : 0,
      googleKeyLength: googleConfigured ? process.env.GOOGLE_API_KEY!.length : 0,
      nodeEnv: process.env.NODE_ENV,
      allGeminiGoogleEnvVars: geminiGoogleKeys,
    },
  })
}

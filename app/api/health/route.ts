import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const groqConfigured = !!process.env.GROQ_API_KEY && process.env.GROQ_API_KEY.length > 0
  const openaiConfigured = !!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.length > 0

  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: {
      groqApiKey: groqConfigured ? 'configured' : 'missing',
      openaiApiKey: openaiConfigured ? 'configured' : 'missing',
      groqKeyLength: groqConfigured ? process.env.GROQ_API_KEY!.length : 0,
      openaiKeyLength: openaiConfigured ? process.env.OPENAI_API_KEY!.length : 0,
      nodeEnv: process.env.NODE_ENV,
    },
  })
}

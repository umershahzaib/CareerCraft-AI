import { NextRequest, NextResponse } from 'next/server'
import { callGeminiJSON, validateAPIKey } from '@/lib/ai/gemini'
import PROMPTS from '@/lib/ai/prompts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(request: NextRequest) {
  try {
    // Validate API key
    if (!validateAPIKey()) {
      return NextResponse.json(
        {
          success: false,
          error: 'Gemini API key not configured. Please add GEMINI_API_KEY to your environment variables.',
        },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { resumeText, jobDescription } = body

    if (!resumeText || resumeText.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Resume text is required' },
        { status: 400 }
      )
    }

    // Generate optimized resume
    const optimizedResume = await callGeminiJSON(
      PROMPTS.rewriteResume(resumeText, jobDescription),
      { maxTokens: 4000 }
    )

    return NextResponse.json({
      success: true,
      data: optimizedResume,
    })
  } catch (error) {
    console.error('Rewrite error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to rewrite resume',
      },
      { status: 500 }
    )
  }
}

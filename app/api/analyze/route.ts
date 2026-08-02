import { NextRequest, NextResponse } from 'next/server'
import { callGroqJSON, validateAPIKey } from '@/lib/ai/groq'
import PROMPTS from '@/lib/ai/prompts'
import { ResumeAnalysis } from '@/types'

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
          error: 'Groq API key not configured. Please add GROQ_API_KEY to your environment variables.',
        },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { resumeText, jobDescription, analysisType = 'full' } = body

    if (!resumeText || resumeText.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Resume text is required' },
        { status: 400 }
      )
    }

    let analysis: any

    switch (analysisType) {
      case 'full':
        // Full comprehensive analysis
        const [
          basicAnalysis,
          atsCheck,
          recruiterFeedback,
        ] = await Promise.all([
          callGroqJSON(PROMPTS.analyzeResume(resumeText)),
          callGroqJSON(PROMPTS.atsCompatibility(resumeText)),
          callGroqJSON(PROMPTS.recruiterFeedback(resumeText, jobDescription)),
        ]) as [any, any, any]

        // If job description provided, also do comparison
        let comparisonResult: any = null
        if (jobDescription && jobDescription.trim().length > 0) {
          comparisonResult = await callGroqJSON(
            PROMPTS.compareWithJobDescription(resumeText, jobDescription)
          )
        }

        analysis = {
          ...(basicAnalysis as any),
          atsScore: atsCheck.atsScore,
          recruiterImpression: recruiterFeedback.recruiterImpression,
          ...(comparisonResult && {
            skillMatch: comparisonResult.skillMatch,
            keywordAnalysis: comparisonResult.keywordAnalysis,
          } as any),
        } as any
        break

      case 'ats':
        // ATS compatibility only
        analysis = await callGroqJSON(PROMPTS.atsCompatibility(resumeText))
        break

      case 'comparison':
        // Resume vs Job Description comparison
        if (!jobDescription || jobDescription.trim().length === 0) {
          return NextResponse.json(
            { success: false, error: 'Job description is required for comparison analysis' },
            { status: 400 }
          )
        }
        analysis = await callGroqJSON(
          PROMPTS.compareWithJobDescription(resumeText, jobDescription)
        )
        break

      case 'recruiter':
        // Recruiter feedback only
        analysis = await callGroqJSON(
          PROMPTS.recruiterFeedback(resumeText, jobDescription)
        )
        break

      default:
        return NextResponse.json(
          { success: false, error: 'Invalid analysis type' },
          { status: 400 }
        )
    }

    return NextResponse.json({
      success: true,
      data: analysis,
    })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to analyze resume',
      },
      { status: 500 }
    )
  }
}

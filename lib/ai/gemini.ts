import { GoogleGenerativeAI } from '@google/generative-ai'

let genAIInstance: GoogleGenerativeAI | null = null

function getGeminiClient(): GoogleGenerativeAI {
  if (!genAIInstance) {
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY
    if (!apiKey) {
      throw new Error('Gemini API key not found')
    }
    genAIInstance = new GoogleGenerativeAI(apiKey)
  }
  return genAIInstance
}

export interface AIConfig {
  model?: string
  temperature?: number
  maxTokens?: number
}

const DEFAULT_CONFIG: AIConfig = {
  model: 'gemini-1.5-flash',
  temperature: 0.7,
  maxTokens: 4000,
}

/**
 * Call Gemini API with a prompt
 */
export async function callGemini(
  prompt: string,
  config: AIConfig = {}
): Promise<string> {
  try {
    const finalConfig = { ...DEFAULT_CONFIG, ...config }
    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: finalConfig.model! })

    const result = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `You are an expert ATS Resume Analyzer, Career Coach, and Professional Resume Writer. Provide detailed, actionable, and professional feedback. IMPORTANT: Return ONLY valid JSON with no additional text, explanations, or markdown formatting.\n\n${prompt}`,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: finalConfig.temperature,
        maxOutputTokens: finalConfig.maxTokens,
      },
    })

    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Gemini API Error:', error)
    throw new Error('Failed to analyze resume. Please try again.')
  }
}

/**
 * Call Gemini API and parse JSON response
 */
export async function callGeminiJSON<T>(
  prompt: string,
  config: AIConfig = {}
): Promise<T> {
  try {
    const response = await callGemini(prompt, config)

    // Extract JSON from markdown code blocks if present
    let jsonText = response.trim()
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/```\n?/g, '').trim()
    }

    return JSON.parse(jsonText) as T
  } catch (error) {
    console.error('JSON Parsing Error:', error)
    throw new Error('Failed to parse AI response. Please try again.')
  }
}

/**
 * Validate Gemini API key
 */
export function validateAPIKey(): boolean {
  return !!(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY)
}

export default getGeminiClient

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
  model: 'gemini-pro',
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

    console.log('=== Gemini API Request ===')
    console.log('Model:', finalConfig.model)
    console.log('API Key (first 10 chars):', process.env.GEMINI_API_KEY?.substring(0, 10))
    console.log('API Key length:', process.env.GEMINI_API_KEY?.length)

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
    const text = response.text()

    console.log('=== Gemini API Response Success ===')
    console.log('Response length:', text.length)

    return text
  } catch (error: any) {
    console.error('=== Gemini API Error Details ===')
    console.error('Error name:', error.name)
    console.error('Error message:', error.message)
    console.error('Error status:', error.status)
    console.error('Error statusText:', error.statusText)
    console.error('Full error object:', JSON.stringify(error, null, 2))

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
  let response = ''
  try {
    response = await callGemini(prompt, config)

    console.log('Raw Gemini Response (first 500 chars):', response.substring(0, 500))

    // Extract JSON from markdown code blocks if present
    let jsonText = response.trim()
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/```\n?/g, '').trim()
    }

    console.log('Parsed JSON Text (first 500 chars):', jsonText.substring(0, 500))

    return JSON.parse(jsonText) as T
  } catch (error) {
    console.error('JSON Parsing Error:', error)
    console.error('Response was:', response)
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

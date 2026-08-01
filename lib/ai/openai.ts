import OpenAI from 'openai'

let openaiInstance: OpenAI | null = null

function getOpenAIClient(): OpenAI {
  if (!openaiInstance) {
    openaiInstance = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })
  }
  return openaiInstance
}

export interface AIConfig {
  model?: string
  temperature?: number
  maxTokens?: number
}

const DEFAULT_CONFIG: AIConfig = {
  model: 'gpt-4o-mini',
  temperature: 0.7,
  maxTokens: 4000,
}

/**
 * Call OpenAI API with a prompt
 */
export async function callOpenAI(
  prompt: string,
  config: AIConfig = {}
): Promise<string> {
  try {
    const finalConfig = { ...DEFAULT_CONFIG, ...config }
    const openai = getOpenAIClient()

    const response = await openai.chat.completions.create({
      model: finalConfig.model!,
      messages: [
        {
          role: 'system',
          content: 'You are an expert ATS Resume Analyzer, Career Coach, and Professional Resume Writer. Provide detailed, actionable, and professional feedback.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: finalConfig.temperature,
      max_tokens: finalConfig.maxTokens,
    })

    return response.choices[0]?.message?.content || ''
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw new Error('Failed to analyze resume. Please try again.')
  }
}

/**
 * Call OpenAI API and parse JSON response
 */
export async function callOpenAIJSON<T>(
  prompt: string,
  config: AIConfig = {}
): Promise<T> {
  try {
    const response = await callOpenAI(prompt, config)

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
 * Validate OpenAI API key
 */
export function validateAPIKey(): boolean {
  return !!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.length > 0
}

export default getOpenAIClient

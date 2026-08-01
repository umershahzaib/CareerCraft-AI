import Groq from 'groq-sdk'

let groqInstance: Groq | null = null

function getGroqClient(): Groq {
  if (!groqInstance) {
    groqInstance = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    })
  }
  return groqInstance
}

export interface AIConfig {
  model?: string
  temperature?: number
  maxTokens?: number
}

const DEFAULT_CONFIG: AIConfig = {
  model: 'llama-3.3-70b-versatile',
  temperature: 0.7,
  maxTokens: 4000,
}

/**
 * Call Groq API with a prompt
 */
export async function callGroq(
  prompt: string,
  config: AIConfig = {}
): Promise<string> {
  try {
    const finalConfig = { ...DEFAULT_CONFIG, ...config }
    const groq = getGroqClient()

    const response = await groq.chat.completions.create({
      model: finalConfig.model!,
      messages: [
        {
          role: 'system',
          content: 'You are an expert ATS Resume Analyzer, Career Coach, and Professional Resume Writer. Provide detailed, actionable, and professional feedback. IMPORTANT: Return ONLY valid JSON with no additional text, explanations, or markdown formatting.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: finalConfig.temperature,
      max_tokens: finalConfig.maxTokens,
      response_format: { type: 'json_object' },
    })

    return response.choices[0]?.message?.content || ''
  } catch (error) {
    console.error('Groq API Error:', error)
    throw new Error('Failed to analyze resume. Please try again.')
  }
}

/**
 * Call Groq API and parse JSON response
 */
export async function callGroqJSON<T>(
  prompt: string,
  config: AIConfig = {}
): Promise<T> {
  try {
    const response = await callGroq(prompt, config)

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
 * Validate Groq API key
 */
export function validateAPIKey(): boolean {
  return !!process.env.GROQ_API_KEY && process.env.GROQ_API_KEY.length > 0
}

export default getGroqClient

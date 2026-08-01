import pdfParse from 'pdf-parse'
import mammoth from 'mammoth'
import { Resume } from '@/types'

/**
 * Parse PDF file to extract text content
 */
export async function parsePDF(buffer: Buffer): Promise<string> {
  try {
    const data = await pdfParse(buffer)
    return data.text
  } catch (error) {
    console.error('PDF parsing error:', error)
    throw new Error('Failed to parse PDF file')
  }
}

/**
 * Parse DOCX file to extract text content
 */
export async function parseDOCX(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer })
    return result.value
  } catch (error) {
    console.error('DOCX parsing error:', error)
    throw new Error('Failed to parse DOCX file')
  }
}

/**
 * Parse TXT file to extract text content
 */
export function parseTXT(buffer: Buffer): string {
  try {
    return buffer.toString('utf-8')
  } catch (error) {
    console.error('TXT parsing error:', error)
    throw new Error('Failed to parse TXT file')
  }
}

/**
 * Main parser that handles all file types
 */
export async function parseResume(
  file: Buffer,
  fileType: string
): Promise<string> {
  const extension = fileType.toLowerCase()

  switch (extension) {
    case 'pdf':
      return await parsePDF(file)
    case 'docx':
    case 'doc':
      return await parseDOCX(file)
    case 'txt':
      return parseTXT(file)
    default:
      throw new Error(`Unsupported file type: ${extension}`)
  }
}

/**
 * Extract structured data from resume text using regex patterns
 */
export function extractResumeData(text: string): Partial<Resume> {
  // Email regex
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi
  const emails = text.match(emailRegex)

  // Phone regex
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g
  const phones = text.match(phoneRegex)

  // LinkedIn regex
  const linkedinRegex = /(linkedin\.com\/in\/[\w-]+)/gi
  const linkedin = text.match(linkedinRegex)

  // GitHub regex
  const githubRegex = /(github\.com\/[\w-]+)/gi
  const github = text.match(githubRegex)

  // Portfolio/website regex
  const websiteRegex = /(https?:\/\/[^\s]+)/gi
  const websites = text.match(websiteRegex)

  // Extract name (usually first line or before email)
  const lines = text.split('\n').filter(line => line.trim())
  const name = lines[0]?.trim() || 'Not found'

  // Skills extraction (common technical skills)
  const commonSkills = [
    'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'PHP',
    'React', 'Angular', 'Vue', 'Node.js', 'Express', 'Django', 'Flask',
    'HTML', 'CSS', 'Sass', 'Tailwind', 'Bootstrap',
    'SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis',
    'Git', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP',
    'REST API', 'GraphQL', 'Microservices',
    'Agile', 'Scrum', 'CI/CD', 'Testing', 'Jest', 'Mocha'
  ]

  const foundSkills = commonSkills.filter(skill =>
    text.toLowerCase().includes(skill.toLowerCase())
  )

  return {
    personalInfo: {
      name,
      email: emails?.[0] || '',
      phone: phones?.[0] || '',
      linkedin: linkedin?.[0] || '',
      portfolio: websites?.find(w => !w.includes('linkedin') && !w.includes('github')) || '',
    },
    skills: foundSkills,
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    languages: [],
  }
}

/**
 * Validate resume content
 */
export function validateResumeContent(text: string): {
  isValid: boolean
  issues: string[]
} {
  const issues: string[] = []

  if (!text || text.trim().length === 0) {
    issues.push('Resume content is empty')
  }

  if (text.length < 100) {
    issues.push('Resume content is too short')
  }

  if (text.length > 50000) {
    issues.push('Resume content is too long')
  }

  // Check for email
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi
  if (!emailRegex.test(text)) {
    issues.push('No email address found')
  }

  return {
    isValid: issues.length === 0,
    issues,
  }
}

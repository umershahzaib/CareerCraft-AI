import { NextRequest, NextResponse } from 'next/server'
import { parseResume, extractResumeData, validateResumeContent } from '@/lib/parsers/resume-parser'
import { getFileExtension } from '@/lib/utils'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ['pdf', 'docx', 'doc', 'txt']

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: 'File size exceeds 5MB limit' },
        { status: 400 }
      )
    }

    // Validate file type
    const extension = getFileExtension(file.name)
    if (!ALLOWED_TYPES.includes(extension)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid file type. Allowed types: ${ALLOWED_TYPES.join(', ')}`,
        },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Parse resume
    const resumeText = await parseResume(buffer, extension)

    // Validate content
    const validation = validateResumeContent(resumeText)
    if (!validation.isValid) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid resume content',
          issues: validation.issues,
        },
        { status: 400 }
      )
    }

    // Extract structured data
    const extractedData = extractResumeData(resumeText)

    return NextResponse.json({
      success: true,
      data: {
        text: resumeText,
        extracted: extractedData,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: extension,
        },
      },
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to process file',
      },
      { status: 500 }
    )
  }
}

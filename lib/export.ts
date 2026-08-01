import jsPDF from 'jspdf'
import { ResumeAnalysis } from '@/types'

/**
 * Export analysis as PDF
 */
export function exportAsPDF(analysis: ResumeAnalysis, resumeText: string): void {
  const doc = new jsPDF()
  let yPosition = 20

  // Title
  doc.setFontSize(20)
  doc.text('Resume Analysis Report', 105, yPosition, { align: 'center' })
  yPosition += 15

  // Overall Score
  doc.setFontSize(16)
  doc.text(`Overall Score: ${analysis.overallScore}/100`, 20, yPosition)
  yPosition += 10

  // ATS Score
  if (analysis.atsScore) {
    doc.text(`ATS Score: ${analysis.atsScore.score}/100`, 20, yPosition)
    yPosition += 10
  }

  // Readability
  doc.text(`Readability: ${analysis.readabilityScore}/100`, 20, yPosition)
  yPosition += 15

  // Strengths
  doc.setFontSize(14)
  doc.text('Strengths:', 20, yPosition)
  yPosition += 8
  doc.setFontSize(10)
  analysis.strengths.forEach((strength) => {
    if (yPosition > 280) {
      doc.addPage()
      yPosition = 20
    }
    const lines = doc.splitTextToSize(`• ${strength}`, 170)
    doc.text(lines, 25, yPosition)
    yPosition += lines.length * 5
  })

  yPosition += 5

  // Weaknesses
  if (yPosition > 250) {
    doc.addPage()
    yPosition = 20
  }
  doc.setFontSize(14)
  doc.text('Areas to Improve:', 20, yPosition)
  yPosition += 8
  doc.setFontSize(10)
  analysis.weaknesses.forEach((weakness) => {
    if (yPosition > 280) {
      doc.addPage()
      yPosition = 20
    }
    const lines = doc.splitTextToSize(`• ${weakness}`, 170)
    doc.text(lines, 25, yPosition)
    yPosition += lines.length * 5
  })

  // Download
  doc.save('resume-analysis-report.pdf')
}

/**
 * Export analysis as JSON
 */
export function exportAsJSON(analysis: ResumeAnalysis, resumeText: string): void {
  const data = {
    analysis,
    resumeText,
    exportDate: new Date().toISOString(),
  }

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'resume-analysis.json'
  link.click()
  URL.revokeObjectURL(url)
}

/**
 * Export analysis as Markdown
 */
export function exportAsMarkdown(analysis: ResumeAnalysis, resumeText: string): void {
  let markdown = '# Resume Analysis Report\n\n'
  markdown += `**Generated:** ${new Date().toLocaleString()}\n\n`
  markdown += '---\n\n'

  // Scores
  markdown += '## Scores\n\n'
  markdown += `- **Overall Score:** ${analysis.overallScore}/100\n`
  if (analysis.atsScore) {
    markdown += `- **ATS Score:** ${analysis.atsScore.score}/100\n`
  }
  markdown += `- **Readability:** ${analysis.readabilityScore}/100\n`
  if (analysis.interviewReadiness) {
    markdown += `- **Interview Readiness:** ${analysis.interviewReadiness}/100\n`
  }
  markdown += '\n'

  // Strengths
  markdown += '## Strengths\n\n'
  analysis.strengths.forEach((strength) => {
    markdown += `- ${strength}\n`
  })
  markdown += '\n'

  // Weaknesses
  markdown += '## Areas to Improve\n\n'
  analysis.weaknesses.forEach((weakness) => {
    markdown += `- ${weakness}\n`
  })
  markdown += '\n'

  // Grammar Issues
  if (analysis.grammarIssues && analysis.grammarIssues.length > 0) {
    markdown += '## Grammar Issues\n\n'
    analysis.grammarIssues.forEach((issue, index) => {
      markdown += `${index + 1}. **${issue.location}**\n`
      markdown += `   - Issue: "${issue.text}"\n`
      markdown += `   - Suggestion: "${issue.suggestion}"\n\n`
    })
  }

  // Formatting Issues
  if (analysis.formattingIssues && analysis.formattingIssues.length > 0) {
    markdown += '## Formatting Issues\n\n'
    analysis.formattingIssues.forEach((issue, index) => {
      markdown += `${index + 1}. **${issue.location}** (${issue.severity})\n`
      markdown += `   - ${issue.issue}\n`
      markdown += `   - Suggestion: ${issue.suggestion}\n\n`
    })
  }

  // Skills
  if (analysis.softSkills || analysis.hardSkills) {
    markdown += '## Skills Analysis\n\n'

    if (analysis.hardSkills) {
      markdown += '### Hard Skills\n\n'
      markdown += '**Identified:**\n'
      analysis.hardSkills.identified.forEach(skill => {
        markdown += `- ${skill}\n`
      })
      if (analysis.hardSkills.missing.length > 0) {
        markdown += '\n**Missing:**\n'
        analysis.hardSkills.missing.forEach(skill => {
          markdown += `- ${skill}\n`
        })
      }
      markdown += '\n'
    }

    if (analysis.softSkills) {
      markdown += '### Soft Skills\n\n'
      markdown += '**Identified:**\n'
      analysis.softSkills.identified.forEach(skill => {
        markdown += `- ${skill}\n`
      })
      if (analysis.softSkills.missing.length > 0) {
        markdown += '\n**Missing:**\n'
        analysis.softSkills.missing.forEach(skill => {
          markdown += `- ${skill}\n`
        })
      }
      markdown += '\n'
    }
  }

  // Section Reviews
  if (analysis.sectionReviews) {
    markdown += '## Section Reviews\n\n'
    Object.entries(analysis.sectionReviews).forEach(([section, review]) => {
      markdown += `### ${section.charAt(0).toUpperCase() + section.slice(1)}\n\n`
      markdown += `**Score:** ${review.score}/100\n\n`
      markdown += `**Feedback:** ${review.feedback}\n\n`
      if (review.suggestions.length > 0) {
        markdown += '**Suggestions:**\n'
        review.suggestions.forEach((suggestion: string) => {
          markdown += `- ${suggestion}\n`
        })
        markdown += '\n'
      }
    })
  }

  // Recruiter Impression
  if (analysis.recruiterImpression) {
    markdown += '## Recruiter Impression\n\n'
    markdown += `**First Impression:** ${analysis.recruiterImpression.firstImpression}\n\n`
    markdown += `**Overall Impression:** ${analysis.recruiterImpression.overallImpression}\n\n`
    markdown += `**Likelihood:** ${analysis.recruiterImpression.likelihood}\n\n`

    if (analysis.recruiterImpression.highlights.length > 0) {
      markdown += '**Highlights:**\n'
      analysis.recruiterImpression.highlights.forEach(highlight => {
        markdown += `- ${highlight}\n`
      })
      markdown += '\n'
    }

    if (analysis.recruiterImpression.concerns.length > 0) {
      markdown += '**Concerns:**\n'
      analysis.recruiterImpression.concerns.forEach(concern => {
        markdown += `- ${concern}\n`
      })
      markdown += '\n'
    }
  }

  markdown += '---\n\n'
  markdown += '*Generated by AI Resume Analyzer*\n'

  const blob = new Blob([markdown], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'resume-analysis.md'
  link.click()
  URL.revokeObjectURL(url)
}

/**
 * Export analysis as plain text
 */
export function exportAsText(analysis: ResumeAnalysis, resumeText: string): void {
  let text = 'RESUME ANALYSIS REPORT\n'
  text += '='.repeat(50) + '\n\n'
  text += `Generated: ${new Date().toLocaleString()}\n\n`

  // Scores
  text += 'SCORES\n'
  text += '-'.repeat(50) + '\n'
  text += `Overall Score: ${analysis.overallScore}/100\n`
  if (analysis.atsScore) {
    text += `ATS Score: ${analysis.atsScore.score}/100\n`
  }
  text += `Readability: ${analysis.readabilityScore}/100\n`
  if (analysis.interviewReadiness) {
    text += `Interview Readiness: ${analysis.interviewReadiness}/100\n`
  }
  text += '\n'

  // Strengths
  text += 'STRENGTHS\n'
  text += '-'.repeat(50) + '\n'
  analysis.strengths.forEach((strength, index) => {
    text += `${index + 1}. ${strength}\n`
  })
  text += '\n'

  // Weaknesses
  text += 'AREAS TO IMPROVE\n'
  text += '-'.repeat(50) + '\n'
  analysis.weaknesses.forEach((weakness, index) => {
    text += `${index + 1}. ${weakness}\n`
  })
  text += '\n'

  text += '='.repeat(50) + '\n'
  text += 'Generated by AI Resume Analyzer\n'

  const blob = new Blob([text], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'resume-analysis.txt'
  link.click()
  URL.revokeObjectURL(url)
}

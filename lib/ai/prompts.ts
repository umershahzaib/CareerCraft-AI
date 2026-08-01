/**
 * AI Prompt Templates for Resume Analysis
 */

export const PROMPTS = {
  /**
   * Prompt 1: Analyze resume professionally
   */
  analyzeResume: (resumeText: string) => `
You are an expert ATS (Applicant Tracking System) Resume Analyzer and Career Coach.

Analyze the following resume comprehensively and provide detailed feedback.

RESUME TEXT:
${resumeText}

Provide a detailed analysis in the following JSON format:
{
  "overallScore": <number 0-100>,
  "strengths": [<array of strings>],
  "weaknesses": [<array of strings>],
  "grammarIssues": [
    {
      "text": "<problematic text>",
      "suggestion": "<correction>",
      "location": "<section name>"
    }
  ],
  "formattingIssues": [
    {
      "issue": "<issue description>",
      "location": "<section>",
      "severity": "high|medium|low",
      "suggestion": "<how to fix>"
    }
  ],
  "readabilityScore": <number 0-100>,
  "sectionReviews": {
    "summary": {
      "score": <number 0-100>,
      "feedback": "<detailed feedback>",
      "suggestions": [<array of strings>]
    },
    "experience": {
      "score": <number 0-100>,
      "feedback": "<detailed feedback>",
      "suggestions": [<array of strings>]
    },
    "education": {
      "score": <number 0-100>,
      "feedback": "<detailed feedback>",
      "suggestions": [<array of strings>]
    },
    "projects": {
      "score": <number 0-100>,
      "feedback": "<detailed feedback>",
      "suggestions": [<array of strings>]
    },
    "certifications": {
      "score": <number 0-100>,
      "feedback": "<detailed feedback>",
      "suggestions": [<array of strings>]
    },
    "skills": {
      "score": <number 0-100>,
      "feedback": "<detailed feedback>",
      "suggestions": [<array of strings>]
    }
  },
  "softSkills": {
    "identified": [<array of strings>],
    "missing": [<array of strings>],
    "suggestions": [<array of strings>]
  },
  "hardSkills": {
    "identified": [<array of strings>],
    "missing": [<array of strings>],
    "suggestions": [<array of strings>]
  },
  "achievementsAnalysis": {
    "quantified": <number>,
    "total": <number>,
    "suggestions": [
      {
        "original": "<original text>",
        "improved": "<improved version>",
        "reason": "<why this is better>"
      }
    ]
  },
  "actionVerbSuggestions": [
    {
      "weak": "<weak verb>",
      "strong": [<array of better verbs>],
      "context": "<where it appears>"
    }
  ],
  "interviewReadiness": <number 0-100>
}

Be thorough, specific, and actionable in your feedback.
`,

  /**
   * Prompt 2: Compare resume with job description
   */
  compareWithJobDescription: (resumeText: string, jobDescription: string) => `
You are an expert ATS Resume Matcher and Career Advisor.

Compare the following resume against the job description and provide a detailed match analysis.

RESUME TEXT:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Provide analysis in the following JSON format:
{
  "skillMatch": {
    "percentage": <number 0-100>,
    "matchedSkills": [<array of matched skills>],
    "missingSkills": [<array of required but missing skills>],
    "additionalSkills": [<array of extra skills candidate has>]
  },
  "keywordAnalysis": {
    "matchedKeywords": [
      {
        "keyword": "<keyword>",
        "count": <number>,
        "importance": "high|medium|low"
      }
    ],
    "missingKeywords": [
      {
        "keyword": "<keyword>",
        "importance": "high|medium|low"
      }
    ],
    "importantKeywords": [
      {
        "keyword": "<keyword>",
        "importance": "high|medium|low"
      }
    ],
    "recommendedKeywords": [
      {
        "keyword": "<keyword>",
        "importance": "high|medium|low"
      }
    ],
    "keywordDensity": <number 0-100>
  },
  "experienceMatch": {
    "score": <number 0-100>,
    "feedback": "<detailed feedback>",
    "gaps": [<array of experience gaps>]
  },
  "educationMatch": {
    "score": <number 0-100>,
    "feedback": "<detailed feedback>"
  },
  "overallCompatibility": <number 0-100>,
  "recommendations": [<array of specific recommendations>]
}

Focus on ATS optimization and job-specific improvements.
`,

  /**
   * Prompt 3: Rewrite resume sections
   */
  rewriteResume: (resumeText: string, jobDescription?: string) => `
You are an expert Resume Writer and ATS Optimization Specialist.

Rewrite the following resume to make it more impactful, ATS-friendly, and professional.

ORIGINAL RESUME:
${resumeText}

${jobDescription ? `TARGET JOB DESCRIPTION:\n${jobDescription}\n` : ''}

Provide the rewritten resume in the following JSON format:
{
  "summary": "<rewritten professional summary>",
  "experience": [
    {
      "company": "<company name>",
      "position": "<job title>",
      "startDate": "<start date>",
      "endDate": "<end date>",
      "description": [<array of improved bullet points>]
    }
  ],
  "skills": [<array of optimized skills>],
  "improvements": [
    {
      "section": "<section name>",
      "type": "added|modified|removed",
      "before": "<original text>",
      "after": "<improved text>",
      "reason": "<why this change was made>"
    }
  ],
  "improvementScore": <number showing % improvement>
}

Guidelines:
- Use strong action verbs
- Quantify achievements with numbers, percentages, or metrics
- Remove weak language and filler words
- Optimize for ATS keywords
- Make it concise and impactful
- Follow industry best practices
`,

  /**
   * Prompt 4: ATS Compatibility Check
   */
  atsCompatibility: (resumeText: string) => `
You are an ATS (Applicant Tracking System) Expert.

Analyze the following resume for ATS compatibility and provide a detailed compatibility report.

RESUME TEXT:
${resumeText}

Provide analysis in the following JSON format:
{
  "atsScore": {
    "score": <number 0-100>,
    "fileFormat": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "fonts": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "sections": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "keywords": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "length": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "contactInfo": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "dateFormatting": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "bulletUsage": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "whiteSpace": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "tables": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "images": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "icons": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "headers": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "footers": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    },
    "columns": {
      "pass": true|false,
      "message": "<message>",
      "suggestion": "<suggestion if failed>"
    }
  },
  "criticalIssues": [<array of critical ATS issues>],
  "recommendations": [<array of ATS optimization recommendations>]
}

Be specific about what passes and what fails ATS systems.
`,

  /**
   * Prompt 5: Recruiter Feedback Simulation
   */
  recruiterFeedback: (resumeText: string, jobDescription?: string) => `
You are a Senior Tech Recruiter with 15+ years of experience.

Review the following resume as if you're screening it for a position${jobDescription ? ' (job description provided)' : ''}.

RESUME TEXT:
${resumeText}

${jobDescription ? `JOB DESCRIPTION:\n${jobDescription}\n` : ''}

Provide honest recruiter feedback in the following JSON format:
{
  "recruiterImpression": {
    "firstImpression": "<what catches attention in first 6 seconds>",
    "overallImpression": "<overall assessment>",
    "likelihood": "High|Medium|Low",
    "concerns": [<array of concerns that might prevent interview>],
    "highlights": [<array of impressive elements>]
  },
  "callToAction": "<whether to interview, call, or reject>",
  "phoneScreenQuestions": [<array of questions recruiter would ask>],
  "redFlags": [<array of potential red flags>],
  "standoutQualities": [<array of qualities that make candidate stand out>],
  "improvementPriority": [
    {
      "priority": "high|medium|low",
      "area": "<area to improve>",
      "impact": "<how this affects candidacy>"
    }
  ]
}

Be honest and realistic about what recruiters actually think when reviewing resumes.
`,
}

export default PROMPTS

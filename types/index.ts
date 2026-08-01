// Resume Data Types
export interface Resume {
  personalInfo: PersonalInfo
  summary?: string
  experience: Experience[]
  education: Education[]
  skills: string[]
  projects: Project[]
  certifications: Certification[]
  languages: Language[]
}

export interface PersonalInfo {
  name: string
  email: string
  phone: string
  location?: string
  linkedin?: string
  portfolio?: string
}

export interface Experience {
  company: string
  position: string
  location?: string
  startDate: string
  endDate: string
  current?: boolean
  description: string[]
  achievements?: string[]
}

export interface Education {
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa?: string
  location?: string
}

export interface Project {
  name: string
  description: string
  technologies: string[]
  link?: string
  highlights?: string[]
}

export interface Certification {
  name: string
  issuer: string
  date: string
  expiryDate?: string
  credentialId?: string
}

export interface Language {
  name: string
  proficiency: 'Native' | 'Fluent' | 'Professional' | 'Intermediate' | 'Basic'
}

// Job Description Types
export interface JobDescription {
  title: string
  company?: string
  description: string
  requirements: string[]
  skills: string[]
  experience?: string
  education?: string
}

// Analysis Types
export interface ResumeAnalysis {
  overallScore: number
  atsScore: ATSScore
  skillMatch: SkillMatch
  strengths: string[]
  weaknesses: string[]
  grammarIssues: GrammarIssue[]
  formattingIssues: FormattingIssue[]
  keywordAnalysis: KeywordAnalysis
  achievementsAnalysis: AchievementsAnalysis
  actionVerbSuggestions: ActionVerbSuggestion[]
  sectionReviews: SectionReviews
  softSkills: SkillAnalysis
  hardSkills: SkillAnalysis
  readabilityScore: number
  recruiterImpression: RecruiterImpression
  interviewReadiness: number
  recommendations?: string[]
}

export interface ATSScore {
  score: number
  fileFormat: ATSCheckItem
  fonts: ATSCheckItem
  sections: ATSCheckItem
  keywords: ATSCheckItem
  length: ATSCheckItem
  contactInfo: ATSCheckItem
  dateFormatting: ATSCheckItem
  bulletUsage: ATSCheckItem
  whiteSpace: ATSCheckItem
  tables: ATSCheckItem
  images: ATSCheckItem
  icons: ATSCheckItem
  headers: ATSCheckItem
  footers: ATSCheckItem
  columns: ATSCheckItem
  criticalIssues?: string[]
  recommendations?: string[]
}

export interface ATSCheckItem {
  pass: boolean
  message: string
  suggestion?: string
}

export interface SkillMatch {
  percentage: number
  matchedSkills: string[]
  missingSkills: string[]
  additionalSkills: string[]
}

export interface GrammarIssue {
  text: string
  suggestion: string
  location: string
}

export interface FormattingIssue {
  issue: string
  location: string
  severity: 'high' | 'medium' | 'low'
  suggestion: string
}

export interface KeywordAnalysis {
  matchedKeywords: KeywordItem[]
  missingKeywords: KeywordItem[]
  importantKeywords: KeywordItem[]
  recommendedKeywords: KeywordItem[]
  keywordDensity: number
}

export interface KeywordItem {
  keyword: string
  count?: number
  importance: 'high' | 'medium' | 'low'
}

export interface AchievementsAnalysis {
  quantified: number
  total: number
  suggestions: AchievementSuggestion[]
}

export interface AchievementSuggestion {
  original: string
  improved: string
  reason: string
}

export interface ActionVerbSuggestion {
  weak: string
  strong: string[]
  context: string
}

export interface SectionReviews {
  summary: SectionReview
  experience: SectionReview
  education: SectionReview
  projects: SectionReview
  certifications: SectionReview
  skills: SectionReview
}

export interface SectionReview {
  score: number
  feedback: string
  suggestions: string[]
}

export interface SkillAnalysis {
  identified: string[]
  missing: string[]
  suggestions: string[]
}

export interface RecruiterImpression {
  firstImpression: string
  overallImpression: string
  likelihood: 'High' | 'Medium' | 'Low'
  concerns: string[]
  highlights: string[]
}

// Optimized Resume
export interface OptimizedResume {
  original: Resume
  optimized: Resume
  changes: ResumeChange[]
  improvementScore: number
}

export interface ResumeChange {
  section: string
  type: 'added' | 'modified' | 'removed'
  before: string
  after: string
  reason: string
}

// Export Types
export type ExportFormat = 'pdf' | 'json' | 'markdown' | 'text'

export interface ExportOptions {
  format: ExportFormat
  includeAnalysis: boolean
  includeSuggestions: boolean
  includeOriginal: boolean
}

// Upload Types
export interface UploadedFile {
  name: string
  size: number
  type: string
  content: string
}

// API Response Types
export interface APIResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface AnalysisProgress {
  stage: 'parsing' | 'analyzing' | 'generating' | 'complete'
  progress: number
  message: string
}

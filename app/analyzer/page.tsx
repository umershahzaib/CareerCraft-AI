"use client"

import { useState } from "react"
import { Header } from "@/components/landing/header"
import { FileUploader } from "@/components/analyzer/file-uploader"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react"
import { ResumeAnalysis } from "@/types"

export default function AnalyzerPage() {
  const [resumeData, setResumeData] = useState<any>(null)
  const [jobDescription, setJobDescription] = useState("")
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFileUpload = (data: any) => {
    setResumeData(data)
    setError(null)
  }

  const handleAnalyze = async () => {
    if (!resumeData) {
      setError("Please upload a resume first")
      return
    }

    setAnalyzing(true)
    setError(null)

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeText: resumeData.text,
          jobDescription: jobDescription.trim() || undefined,
          analysisType: "full",
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Analysis failed")
      }

      const result = await response.json()
      setAnalysis(result.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed")
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-6 sm:py-12">
        <div className="container max-w-7xl px-4">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
              AI Resume Analyzer
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Upload your resume and get instant AI-powered feedback
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              {/* File Upload */}
              <Card>
                <CardHeader>
                  <CardTitle>Upload Resume</CardTitle>
                  <CardDescription>
                    Upload your resume in PDF, DOCX, or TXT format
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <FileUploader
                    onFileSelect={() => {}}
                    onUploadComplete={handleFileUpload}
                    onError={(err) => setError(err)}
                  />
                </CardContent>
              </Card>

              {/* Job Description (Optional) */}
              <Card>
                <CardHeader>
                  <CardTitle>Job Description (Optional)</CardTitle>
                  <CardDescription>
                    Paste the job description to get tailored feedback
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Paste the job description here for targeted analysis..."
                    className="min-h-[150px]"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                  />
                </CardContent>
              </Card>

              {/* Analyze Button */}
              <Button
                size="lg"
                className="w-full"
                onClick={handleAnalyze}
                disabled={!resumeData || analyzing}
              >
                {analyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Resume"
                )}
              </Button>

              {/* Error Alert */}
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Success Alert */}
              {resumeData && !analyzing && !analysis && (
                <Alert>
                  <CheckCircle2 className="h-4 w-4" />
                  <AlertDescription>
                    Resume uploaded successfully! Click "Analyze Resume" to get
                    feedback.
                  </AlertDescription>
                </Alert>
              )}
            </div>

            {/* Info Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>What We Analyze</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>ATS Compatibility (15+ checks)</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Keyword Optimization</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Grammar & Formatting</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Achievement Quantification</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Skills Gap Analysis</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Action Verb Suggestions</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Recruiter Perspective</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Section-by-Section Review</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tips for Best Results</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>✓ Use PDF or DOCX format</p>
                  <p>✓ Include a job description for tailored feedback</p>
                  <p>✓ Ensure your resume is up to date</p>
                  <p>✓ Review all sections of the analysis</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Analysis Results */}
          {analysis && (
            <div className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Analysis Results</CardTitle>
                  <CardDescription>
                    Comprehensive AI-powered feedback on your resume
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="overview">
                    <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 h-auto">
                      <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
                      <TabsTrigger value="ats" className="text-xs sm:text-sm">ATS Score</TabsTrigger>
                      <TabsTrigger value="skills" className="text-xs sm:text-sm">Skills</TabsTrigger>
                      <TabsTrigger value="feedback" className="text-xs sm:text-sm">Feedback</TabsTrigger>
                      <TabsTrigger value="suggestions" className="text-xs sm:text-sm">Suggestions</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4 mt-6">
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                              Overall Score
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="text-3xl font-bold">
                              {analysis.overallScore}/100
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                              ATS Score
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="text-3xl font-bold">
                              {analysis.atsScore?.score || 0}/100
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                              Readability
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="text-3xl font-bold">
                              {analysis.readabilityScore}/100
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base sm:text-lg">Strengths</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {analysis.strengths.map((strength, i) => (
                                <li key={i} className="flex items-start text-xs sm:text-sm">
                                  <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                                  <span>{strength}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base sm:text-lg">Areas to Improve</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {analysis.weaknesses.map((weakness, i) => (
                                <li key={i} className="flex items-start text-xs sm:text-sm">
                                  <AlertCircle className="mr-2 h-4 w-4 shrink-0 text-orange-500 mt-0.5" />
                                  <span>{weakness}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    <TabsContent value="ats" className="mt-6">
                      <div className="space-y-6">
                        {/* ATS Score Overview */}
                        <Card>
                          <CardHeader>
                            <CardTitle>ATS Compatibility Score</CardTitle>
                            <CardDescription>
                              How well your resume will perform in Applicant Tracking Systems
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-center mb-6">
                              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary">
                                {analysis.atsScore?.score || 0}
                                <span className="text-xl sm:text-2xl text-muted-foreground">/100</span>
                              </div>
                            </div>

                            {/* ATS Checks */}
                            {analysis.atsScore && (
                              <div className="space-y-3">
                                {Object.entries(analysis.atsScore).map(([key, value]: [string, any]) => {
                                  if (key === 'score' || !value || typeof value !== 'object') return null
                                  return (
                                    <div key={key} className="flex items-start justify-between p-3 border rounded-lg">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                          {value.pass ? (
                                            <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                          ) : (
                                            <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                                          )}
                                          <span className="font-medium capitalize text-sm sm:text-base">
                                            {key.replace(/([A-Z])/g, ' $1').trim()}
                                          </span>
                                        </div>
                                        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                                          {value.message}
                                        </p>
                                        {!value.pass && value.suggestion && (
                                          <p className="text-xs sm:text-sm text-blue-600 mt-1">
                                            💡 {value.suggestion}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  )
                                })}
                              </div>
                            )}

                            {/* Critical Issues */}
                            {analysis.atsScore?.criticalIssues && analysis.atsScore.criticalIssues.length > 0 && (
                              <div className="mt-6">
                                <h3 className="font-semibold mb-3 text-red-600">Critical Issues</h3>
                                <ul className="space-y-2">
                                  {analysis.atsScore.criticalIssues.map((issue: string, i: number) => (
                                    <li key={i} className="flex items-start text-sm">
                                      <AlertCircle className="mr-2 h-4 w-4 shrink-0 text-red-500 mt-0.5" />
                                      <span>{issue}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Recommendations */}
                            {analysis.atsScore?.recommendations && analysis.atsScore.recommendations.length > 0 && (
                              <div className="mt-6">
                                <h3 className="font-semibold mb-3">Recommendations</h3>
                                <ul className="space-y-2">
                                  {analysis.atsScore.recommendations.map((rec: string, i: number) => (
                                    <li key={i} className="flex items-start text-sm">
                                      <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
                                      <span>{rec}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    <TabsContent value="skills" className="mt-6">
                      <div className="space-y-6">
                        {/* Skill Match (if job description provided) */}
                        {analysis.skillMatch && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Skill Match with Job</CardTitle>
                              <CardDescription>
                                How your skills align with the job requirements
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="flex items-center justify-center mb-6">
                                <div className="text-6xl font-bold text-primary">
                                  {analysis.skillMatch.percentage}
                                  <span className="text-2xl text-muted-foreground">%</span>
                                </div>
                              </div>

                              <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                  <h3 className="font-semibold mb-3 text-green-600">Matched Skills</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {analysis.skillMatch.matchedSkills?.map((skill: string, i: number) => (
                                      <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <h3 className="font-semibold mb-3 text-red-600">Missing Skills</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {analysis.skillMatch.missingSkills?.map((skill: string, i: number) => (
                                      <span key={i} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {analysis.skillMatch.additionalSkills && analysis.skillMatch.additionalSkills.length > 0 && (
                                <div className="mt-4">
                                  <h3 className="font-semibold mb-3 text-blue-600">Additional Skills You Have</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {analysis.skillMatch.additionalSkills.map((skill: string, i: number) => (
                                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        )}

                        {/* Hard Skills */}
                        {analysis.hardSkills && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Hard Skills Analysis</CardTitle>
                              <CardDescription>
                                Technical and professional skills
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-4">
                                <div>
                                  <h3 className="font-semibold mb-3">Identified Skills</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {analysis.hardSkills.identified?.map((skill: string, i: number) => (
                                      <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                {analysis.hardSkills.missing && analysis.hardSkills.missing.length > 0 && (
                                  <div>
                                    <h3 className="font-semibold mb-3 text-orange-600">Consider Adding</h3>
                                    <div className="flex flex-wrap gap-2">
                                      {analysis.hardSkills.missing.map((skill: string, i: number) => (
                                        <span key={i} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                                          {skill}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {analysis.hardSkills.suggestions && analysis.hardSkills.suggestions.length > 0 && (
                                  <div>
                                    <h3 className="font-semibold mb-3">Suggestions</h3>
                                    <ul className="space-y-2">
                                      {analysis.hardSkills.suggestions.map((suggestion: string, i: number) => (
                                        <li key={i} className="flex items-start text-sm">
                                          <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
                                          <span>{suggestion}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        )}

                        {/* Soft Skills */}
                        {analysis.softSkills && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Soft Skills Analysis</CardTitle>
                              <CardDescription>
                                Interpersonal and professional qualities
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-4">
                                <div>
                                  <h3 className="font-semibold mb-3">Identified Skills</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {analysis.softSkills.identified?.map((skill: string, i: number) => (
                                      <span key={i} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                {analysis.softSkills.missing && analysis.softSkills.missing.length > 0 && (
                                  <div>
                                    <h3 className="font-semibold mb-3 text-orange-600">Consider Adding</h3>
                                    <div className="flex flex-wrap gap-2">
                                      {analysis.softSkills.missing.map((skill: string, i: number) => (
                                        <span key={i} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                                          {skill}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {analysis.softSkills.suggestions && analysis.softSkills.suggestions.length > 0 && (
                                  <div>
                                    <h3 className="font-semibold mb-3">Suggestions</h3>
                                    <ul className="space-y-2">
                                      {analysis.softSkills.suggestions.map((suggestion: string, i: number) => (
                                        <li key={i} className="flex items-start text-sm">
                                          <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
                                          <span>{suggestion}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent value="feedback" className="mt-6">
                      <div className="space-y-6">
                        {/* Section Reviews */}
                        {analysis.sectionReviews && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Section-by-Section Review</CardTitle>
                              <CardDescription>
                                Detailed analysis of each resume section
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-6">
                                {Object.entries(analysis.sectionReviews).map(([section, review]: [string, any]) => (
                                  <div key={section} className="border rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-3">
                                      <h3 className="font-semibold capitalize">{section}</h3>
                                      <div className="flex items-center gap-2">
                                        <span className="text-2xl font-bold text-primary">
                                          {review.score}/100
                                        </span>
                                      </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-3">
                                      {review.feedback}
                                    </p>
                                    {review.suggestions && review.suggestions.length > 0 && (
                                      <div>
                                        <p className="text-sm font-medium mb-2">Suggestions:</p>
                                        <ul className="space-y-1">
                                          {review.suggestions.map((suggestion: string, i: number) => (
                                            <li key={i} className="flex items-start text-sm">
                                              <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
                                              <span>{suggestion}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        )}

                        {/* Recruiter Impression */}
                        {analysis.recruiterImpression && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Recruiter Perspective</CardTitle>
                              <CardDescription>
                                How a recruiter might view your resume
                              </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div>
                                <h3 className="font-semibold mb-2">First Impression (6 seconds)</h3>
                                <p className="text-sm text-muted-foreground">
                                  {analysis.recruiterImpression.firstImpression}
                                </p>
                              </div>
                              <div>
                                <h3 className="font-semibold mb-2">Overall Impression</h3>
                                <p className="text-sm text-muted-foreground">
                                  {analysis.recruiterImpression.overallImpression}
                                </p>
                              </div>
                              <div>
                                <h3 className="font-semibold mb-2">Interview Likelihood</h3>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                  analysis.recruiterImpression.likelihood === 'High'
                                    ? 'bg-green-100 text-green-700'
                                    : analysis.recruiterImpression.likelihood === 'Medium'
                                    ? 'bg-yellow-100 text-yellow-700'
                                    : 'bg-red-100 text-red-700'
                                }`}>
                                  {analysis.recruiterImpression.likelihood}
                                </span>
                              </div>
                              {analysis.recruiterImpression.highlights && analysis.recruiterImpression.highlights.length > 0 && (
                                <div>
                                  <h3 className="font-semibold mb-2 text-green-600">Highlights</h3>
                                  <ul className="space-y-1">
                                    {analysis.recruiterImpression.highlights.map((highlight: string, i: number) => (
                                      <li key={i} className="flex items-start text-sm">
                                        <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                                        <span>{highlight}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {analysis.recruiterImpression.concerns && analysis.recruiterImpression.concerns.length > 0 && (
                                <div>
                                  <h3 className="font-semibold mb-2 text-orange-600">Concerns</h3>
                                  <ul className="space-y-1">
                                    {analysis.recruiterImpression.concerns.map((concern: string, i: number) => (
                                      <li key={i} className="flex items-start text-sm">
                                        <AlertCircle className="mr-2 h-4 w-4 shrink-0 text-orange-500 mt-0.5" />
                                        <span>{concern}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        )}

                        {/* Grammar Issues */}
                        {analysis.grammarIssues && analysis.grammarIssues.length > 0 && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Grammar & Language Issues</CardTitle>
                              <CardDescription>
                                Identified grammar and language improvements
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-3">
                                {analysis.grammarIssues.map((issue: any, i: number) => (
                                  <div key={i} className="border rounded-lg p-3">
                                    <div className="flex items-start justify-between">
                                      <div className="flex-1">
                                        <p className="text-sm font-medium text-red-600">
                                          "{issue.text}"
                                        </p>
                                        <p className="text-sm text-green-600 mt-1">
                                          → "{issue.suggestion}"
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                          Location: {issue.location}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        )}

                        {/* Formatting Issues */}
                        {analysis.formattingIssues && analysis.formattingIssues.length > 0 && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Formatting Issues</CardTitle>
                              <CardDescription>
                                Layout and formatting improvements
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-3">
                                {analysis.formattingIssues.map((issue: any, i: number) => (
                                  <div key={i} className="border rounded-lg p-3">
                                    <div className="flex items-start gap-2">
                                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                                        issue.severity === 'high'
                                          ? 'bg-red-100 text-red-700'
                                          : issue.severity === 'medium'
                                          ? 'bg-yellow-100 text-yellow-700'
                                          : 'bg-blue-100 text-blue-700'
                                      }`}>
                                        {issue.severity}
                                      </span>
                                      <div className="flex-1">
                                        <p className="text-sm font-medium">{issue.issue}</p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                          Location: {issue.location}
                                        </p>
                                        <p className="text-sm text-blue-600 mt-1">
                                          💡 {issue.suggestion}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent value="suggestions" className="mt-6">
                      <div className="space-y-6">
                        {/* Achievements Analysis */}
                        {analysis.achievementsAnalysis && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Achievement Quantification</CardTitle>
                              <CardDescription>
                                Make your achievements more impactful with numbers
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="mb-4">
                                <div className="flex items-center gap-4">
                                  <div className="text-center">
                                    <div className="text-3xl font-bold text-primary">
                                      {analysis.achievementsAnalysis.quantified}
                                    </div>
                                    <div className="text-xs text-muted-foreground">Quantified</div>
                                  </div>
                                  <div className="text-2xl text-muted-foreground">/</div>
                                  <div className="text-center">
                                    <div className="text-3xl font-bold">
                                      {analysis.achievementsAnalysis.total}
                                    </div>
                                    <div className="text-xs text-muted-foreground">Total</div>
                                  </div>
                                </div>
                              </div>

                              {analysis.achievementsAnalysis.suggestions && analysis.achievementsAnalysis.suggestions.length > 0 && (
                                <div className="space-y-4 mt-6">
                                  <h3 className="font-semibold">Improvement Suggestions</h3>
                                  {analysis.achievementsAnalysis.suggestions.map((suggestion: any, i: number) => (
                                    <div key={i} className="border rounded-lg p-4 space-y-2">
                                      <div>
                                        <p className="text-sm font-medium text-muted-foreground">Original:</p>
                                        <p className="text-sm">{suggestion.original}</p>
                                      </div>
                                      <div>
                                        <p className="text-sm font-medium text-green-600">Improved:</p>
                                        <p className="text-sm font-medium">{suggestion.improved}</p>
                                      </div>
                                      <div>
                                        <p className="text-sm text-blue-600">
                                          💡 {suggestion.reason}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        )}

                        {/* Action Verb Suggestions */}
                        {analysis.actionVerbSuggestions && analysis.actionVerbSuggestions.length > 0 && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Action Verb Improvements</CardTitle>
                              <CardDescription>
                                Replace weak verbs with stronger alternatives
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-4">
                                {analysis.actionVerbSuggestions.map((verb: any, i: number) => (
                                  <div key={i} className="border rounded-lg p-4">
                                    <div className="flex items-start gap-4">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                          <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm font-medium">
                                            {verb.weak}
                                          </span>
                                          <span className="text-muted-foreground">→</span>
                                          <div className="flex flex-wrap gap-2">
                                            {verb.strong?.map((strong: string, j: number) => (
                                              <span key={j} className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm font-medium">
                                                {strong}
                                              </span>
                                            ))}
                                          </div>
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                          Context: {verb.context}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        )}

                        {/* Keyword Analysis */}
                        {analysis.keywordAnalysis && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Keyword Optimization</CardTitle>
                              <CardDescription>
                                Keywords for ATS and job matching
                              </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div>
                                <div className="flex items-center gap-2 mb-3">
                                  <span className="text-sm font-medium">Keyword Density:</span>
                                  <span className="text-2xl font-bold text-primary">
                                    {analysis.keywordAnalysis.keywordDensity}%
                                  </span>
                                </div>
                              </div>

                              {analysis.keywordAnalysis.matchedKeywords && analysis.keywordAnalysis.matchedKeywords.length > 0 && (
                                <div>
                                  <h3 className="font-semibold mb-3 text-green-600">Matched Keywords</h3>
                                  <div className="space-y-2">
                                    {analysis.keywordAnalysis.matchedKeywords.map((kw: any, i: number) => (
                                      <div key={i} className="flex items-center justify-between p-2 border rounded">
                                        <span className="text-sm font-medium">{kw.keyword}</span>
                                        <div className="flex items-center gap-2">
                                          <span className="text-xs text-muted-foreground">
                                            Count: {kw.count}
                                          </span>
                                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                                            kw.importance === 'high'
                                              ? 'bg-red-100 text-red-700'
                                              : kw.importance === 'medium'
                                              ? 'bg-yellow-100 text-yellow-700'
                                              : 'bg-blue-100 text-blue-700'
                                          }`}>
                                            {kw.importance}
                                          </span>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {analysis.keywordAnalysis.missingKeywords && analysis.keywordAnalysis.missingKeywords.length > 0 && (
                                <div>
                                  <h3 className="font-semibold mb-3 text-red-600">Missing Keywords</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {analysis.keywordAnalysis.missingKeywords.map((kw: any, i: number) => (
                                      <span key={i} className={`px-3 py-1 rounded-full text-sm font-medium ${
                                        kw.importance === 'high'
                                          ? 'bg-red-100 text-red-700'
                                          : kw.importance === 'medium'
                                          ? 'bg-orange-100 text-orange-700'
                                          : 'bg-yellow-100 text-yellow-700'
                                      }`}>
                                        {kw.keyword}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {analysis.keywordAnalysis.recommendedKeywords && analysis.keywordAnalysis.recommendedKeywords.length > 0 && (
                                <div>
                                  <h3 className="font-semibold mb-3 text-blue-600">Recommended Keywords to Add</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {analysis.keywordAnalysis.recommendedKeywords.map((kw: any, i: number) => (
                                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                        {kw.keyword}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        )}

                        {/* Overall Recommendations */}
                        {analysis.recommendations && analysis.recommendations.length > 0 && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Overall Recommendations</CardTitle>
                              <CardDescription>
                                Key actions to improve your resume
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <ul className="space-y-3">
                                {analysis.recommendations.map((rec: string, i: number) => (
                                  <li key={i} className="flex items-start p-3 border rounded-lg">
                                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary font-semibold text-sm mr-3 shrink-0">
                                      {i + 1}
                                    </div>
                                    <span className="text-sm">{rec}</span>
                                  </li>
                                ))}
                              </ul>
                            </CardContent>
                          </Card>
                        )}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

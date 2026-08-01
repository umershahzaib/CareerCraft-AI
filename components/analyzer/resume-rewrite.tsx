"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2, Copy, Download, CheckCircle2, ArrowRight } from "lucide-react"
import { OptimizedResume } from "@/types"

interface ResumeRewriteProps {
  resumeText: string
  jobDescription?: string
  onRewriteComplete?: (result: OptimizedResume) => void
}

export function ResumeRewrite({
  resumeText,
  jobDescription,
  onRewriteComplete,
}: ResumeRewriteProps) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleRewrite = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/rewrite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeText,
          jobDescription: jobDescription || undefined,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Rewrite failed")
      }

      const data = await response.json()
      setResult(data.data)

      if (onRewriteComplete) {
        onRewriteComplete(data.data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to rewrite resume")
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!result) return

    const optimizedText = [
      result.summary || "",
      "",
      "EXPERIENCE",
      ...(result.experience || []).flatMap((exp: any) => [
        `${exp.position} at ${exp.company}`,
        `${exp.startDate} - ${exp.endDate}`,
        ...exp.description,
        "",
      ]),
      "",
      "SKILLS",
      result.skills?.join(", ") || "",
    ].join("\n")

    try {
      await navigator.clipboard.writeText(optimizedText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <div className="space-y-6">
      {!result ? (
        <Card>
          <CardHeader>
            <CardTitle>AI Resume Rewrite</CardTitle>
            <CardDescription>
              Get an optimized version of your resume with improved wording, structure, and
              ATS-friendly formatting
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-lg bg-muted p-4 space-y-2 text-sm">
                <p className="font-medium">What will be optimized:</p>
                <ul className="space-y-1 text-muted-foreground">
                  <li className="flex items-start">
                    <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                    <span>Strong action verbs and power words</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                    <span>Quantified achievements with metrics</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                    <span>ATS-optimized keywords</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                    <span>Concise and impactful wording</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="mr-2 h-4 w-4 shrink-0 text-primary mt-0.5" />
                    <span>Professional formatting and structure</span>
                  </li>
                </ul>
              </div>

              {error && (
                <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-sm text-destructive">
                  {error}
                </div>
              )}

              <Button
                onClick={handleRewrite}
                disabled={loading}
                size="lg"
                className="w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Rewriting Your Resume...
                  </>
                ) : (
                  <>
                    Generate Optimized Resume
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Optimized Resume</CardTitle>
                  <CardDescription>
                    AI-generated improvements to your resume
                  </CardDescription>
                </div>
                <Badge className="text-lg px-4 py-1">
                  +{result.improvementScore || 0}% Improvement
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button onClick={handleCopy} variant="outline">
                  {copied ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy All
                    </>
                  )}
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
                <Button onClick={handleRewrite} variant="ghost">
                  Regenerate
                </Button>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="optimized">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="optimized">Optimized Version</TabsTrigger>
              <TabsTrigger value="changes">Changes Made</TabsTrigger>
            </TabsList>

            <TabsContent value="optimized" className="space-y-6">
              {result.summary && (
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed">{result.summary}</p>
                  </CardContent>
                </Card>
              )}

              {result.experience && result.experience.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Experience</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {result.experience.map((exp: any, index: number) => (
                      <div key={index} className="space-y-2">
                        <div>
                          <h4 className="font-semibold">{exp.position}</h4>
                          <p className="text-sm text-muted-foreground">
                            {exp.company} • {exp.startDate} - {exp.endDate}
                          </p>
                        </div>
                        <ul className="space-y-1">
                          {exp.description.map((item: string, i: number) => (
                            <li key={i} className="text-sm flex items-start">
                              <span className="mr-2">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {result.skills && result.skills.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {result.skills.map((skill: string, index: number) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="changes" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Improvements Made</CardTitle>
                  <CardDescription>
                    {result.improvements?.length || 0} changes to improve your resume
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {result.improvements?.map((change: any, index: number) => (
                      <div
                        key={index}
                        className="rounded-lg border p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{change.section}</Badge>
                          <Badge
                            variant={
                              change.type === "added"
                                ? "default"
                                : change.type === "modified"
                                ? "secondary"
                                : "outline"
                            }
                          >
                            {change.type}
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm">
                          {change.before && (
                            <div>
                              <p className="text-xs font-medium text-muted-foreground mb-1">
                                Before:
                              </p>
                              <p className="text-muted-foreground line-through">
                                {change.before}
                              </p>
                            </div>
                          )}
                          <div>
                            <p className="text-xs font-medium text-muted-foreground mb-1">
                              After:
                            </p>
                            <p className="text-foreground font-medium">
                              {change.after}
                            </p>
                          </div>
                          <p className="text-xs text-muted-foreground italic">
                            Reason: {change.reason}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  )
}

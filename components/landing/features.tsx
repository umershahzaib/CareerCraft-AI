"use client"

import {
  FileSearch,
  Target,
  Zap,
  TrendingUp,
  Award,
  Download,
  RefreshCw,
  Shield,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"

const features = [
  {
    icon: FileSearch,
    title: "ATS Compatibility Check",
    description:
      "Comprehensive analysis of 15+ ATS factors including format, fonts, keywords, and structure to ensure your resume passes automated screening.",
  },
  {
    icon: Target,
    title: "Keyword Optimization",
    description:
      "Identify missing keywords, analyze keyword density, and get recommendations for job-specific terms that recruiters are looking for.",
  },
  {
    icon: Zap,
    title: "Instant AI Analysis",
    description:
      "Get detailed feedback in seconds using advanced AI technology. No waiting, no manual review - just instant, actionable insights.",
  },
  {
    icon: TrendingUp,
    title: "Skill Gap Analysis",
    description:
      "Compare your skills against job requirements. Discover what's missing and get suggestions to make your profile more competitive.",
  },
  {
    icon: Award,
    title: "Achievement Optimizer",
    description:
      "Transform weak bullet points into impactful achievements with metrics and action verbs that grab attention.",
  },
  {
    icon: RefreshCw,
    title: "Resume Rewrite",
    description:
      "Get an AI-optimized version of your resume with improved wording, structure, and formatting for maximum impact.",
  },
  {
    icon: Download,
    title: "Multiple Export Options",
    description:
      "Download your analysis report in PDF, JSON, Markdown, or plain text format for easy sharing and reference.",
  },
  {
    icon: Shield,
    title: "Professional Feedback",
    description:
      "Receive recruiter-perspective feedback simulating what hiring managers see when reviewing your application.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Everything You Need to Perfect Your Resume
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Comprehensive AI-powered analysis to help you land more interviews
          </motion.p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

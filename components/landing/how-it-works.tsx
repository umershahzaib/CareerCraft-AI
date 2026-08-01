"use client"

import { Upload, Brain, FileText, Download } from "lucide-react"
import { motion } from "framer-motion"

const steps = [
  {
    icon: Upload,
    title: "Upload Your Resume",
    description:
      "Simply drag and drop your resume in PDF, DOCX, or TXT format. We support all major file types.",
    step: "01",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description:
      "Our advanced AI analyzes your resume across 50+ checkpoints including ATS compatibility, keywords, and formatting.",
    step: "02",
  },
  {
    icon: FileText,
    title: "Get Detailed Feedback",
    description:
      "Review comprehensive feedback with scores, suggestions, and side-by-side comparisons with optimized versions.",
    step: "03",
  },
  {
    icon: Download,
    title: "Download & Apply",
    description:
      "Export your optimized resume and detailed analysis report. Apply with confidence knowing your resume is ATS-ready.",
    step: "04",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-muted/50 py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            How It Works
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Get your resume analyzed in 4 simple steps
          </motion.p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-border" />
                )}

                <div className="relative">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {step.step}
                  </div>
                </div>

                <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

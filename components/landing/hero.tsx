"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, TrendingUp, Shield } from "lucide-react"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 to-transparent" />

      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 inline-flex items-center rounded-full border bg-background px-4 py-2 text-sm">
              <Sparkles className="mr-2 h-4 w-4 text-primary" />
              <span className="font-medium">AI-Powered Resume Analysis</span>
            </div>
          </motion.div>

          <motion.h1
            className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Get Your Resume{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              ATS-Ready
            </span>{" "}
            in Minutes
          </motion.h1>

          <motion.p
            className="mb-8 text-lg text-muted-foreground sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Upload your resume and receive instant AI-powered feedback on ATS
            compatibility, keyword optimization, and professional improvements.
            Stand out from the competition.
          </motion.p>

          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button size="lg" asChild className="group w-full sm:w-auto">
              <Link href="/analyzer">
                Analyze Your Resume Free
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
              <Link href="#how-it-works">See How It Works</Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="rounded-lg border bg-card p-6">
              <TrendingUp className="mx-auto mb-2 h-8 w-8 text-primary" />
              <div className="text-3xl font-bold">98%</div>
              <div className="text-sm text-muted-foreground">ATS Pass Rate</div>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <Shield className="mx-auto mb-2 h-8 w-8 text-primary" />
              <div className="text-3xl font-bold">50+</div>
              <div className="text-sm text-muted-foreground">Check Points</div>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <Sparkles className="mx-auto mb-2 h-8 w-8 text-primary" />
              <div className="text-3xl font-bold">AI</div>
              <div className="text-sm text-muted-foreground">Powered Analysis</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

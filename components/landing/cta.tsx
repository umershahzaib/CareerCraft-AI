"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function CTA() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <motion.div
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 px-8 py-16 text-center lg:px-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="mb-4 text-3xl font-bold text-primary-foreground sm:text-4xl">
              Ready to Get More Interviews?
            </h2>
            <p className="mb-8 text-lg text-primary-foreground/90">
              Join thousands of job seekers who improved their resumes with our AI-powered analyzer.
              Start your free analysis today!
            </p>
            <Button size="lg" variant="secondary" asChild className="group">
              <Link href="/analyzer">
                Analyze Your Resume Now
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-primary-foreground/10 blur-3xl" />
          <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-primary-foreground/10 blur-3xl" />
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Engineer",
    avatar: "SJ",
    content:
      "This tool helped me identify critical ATS issues I never knew existed. Got 3 interview calls within a week of updating my resume!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Product Manager",
    avatar: "MC",
    content:
      "The AI suggestions were spot-on. It transformed my bland bullet points into achievement-focused statements. Highly recommend!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "UX Designer",
    avatar: "ER",
    content:
      "I was struggling with keyword optimization. This analyzer showed me exactly what was missing and how to fix it. Game changer!",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Data Analyst",
    avatar: "DP",
    content:
      "The recruiter feedback feature gave me insights I would never get otherwise. It's like having a career coach in your pocket.",
    rating: 5,
  },
  {
    name: "Jessica Taylor",
    role: "Marketing Manager",
    avatar: "JT",
    content:
      "Simple, fast, and incredibly useful. The side-by-side comparison helped me see exactly what needed improvement.",
    rating: 5,
  },
  {
    name: "Alex Kumar",
    role: "Full Stack Developer",
    avatar: "AK",
    content:
      "As someone who hates writing resumes, this tool made the process so much easier. The AI rewrite feature saved me hours!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Loved by Job Seekers
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            See what others are saying about our AI Resume Analyzer
          </motion.p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="mb-4 text-muted-foreground">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

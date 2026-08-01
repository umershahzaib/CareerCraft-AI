"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { motion } from "framer-motion"

const faqs = [
  {
    question: "What is an ATS and why is it important?",
    answer:
      "ATS (Applicant Tracking System) is software used by employers to screen resumes. About 75% of resumes are rejected by ATS before reaching human eyes. Our analyzer ensures your resume is ATS-compatible so it gets seen by recruiters.",
  },
  {
    question: "What file formats do you support?",
    answer:
      "We support PDF, DOCX, DOC, and TXT formats. We recommend using PDF or DOCX for best results. Maximum file size is 5MB.",
  },
  {
    question: "Is my data secure and private?",
    answer:
      "Yes! We take privacy seriously. Your resume is processed securely and we don't store your personal information. All uploads are encrypted and automatically deleted after analysis.",
  },
  {
    question: "How accurate is the AI analysis?",
    answer:
      "Our AI is trained on thousands of successful resumes and recruiter feedback. It provides highly accurate analysis based on current hiring best practices and ATS requirements. However, we recommend using it as a guide alongside your own judgment.",
  },
  {
    question: "Can I analyze my resume multiple times?",
    answer:
      "Yes! You can analyze your resume as many times as you want. We recommend re-analyzing after making changes to see how your score improves.",
  },
  {
    question: "Do you provide job-specific analysis?",
    answer:
      "Yes! You can paste a job description and we'll compare your resume against it, identifying missing keywords and skills that match the specific role.",
  },
  {
    question: "What makes this different from other resume tools?",
    answer:
      "Our tool combines ATS compatibility checking, AI-powered feedback, keyword optimization, and resume rewriting all in one place. Plus, our recruiter simulation feature gives you unique insights into how hiring managers view your resume.",
  },
  {
    question: "Can I export the analysis report?",
    answer:
      "Yes! You can export your complete analysis in multiple formats including PDF, JSON, Markdown, and plain text for easy sharing and reference.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Frequently Asked Questions
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Everything you need to know about our AI Resume Analyzer
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

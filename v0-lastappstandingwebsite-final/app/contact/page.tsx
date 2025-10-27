"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({ name: "", email: "", subject: "", message: "" })
        setTimeout(() => setSubmitStatus("idle"), 5000)
      } else {
        setSubmitStatus("error")
        setTimeout(() => setSubmitStatus("idle"), 5000)
      }
    } catch {
      setSubmitStatus("error")
      setTimeout(() => setSubmitStatus("idle"), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="flex flex-col items-center">
      {/* Soft glassy backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
      </div>

      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold">Get in Touch</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Have questions about Papers AI, AgentAmiga, or anything else? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Form */}
            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-white/50 dark:bg-slate-900/50"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-white/50 dark:bg-slate-900/50"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-1">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="bg-white/50 dark:bg-slate-900/50"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="bg-white/50 dark:bg-slate-900/50 min-h-[120px]"
                      placeholder="Tell us more..."
                    />
                  </div>

                  {submitStatus === "success" && (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-300 text-sm">
                      ✓ Thank you! We'll be in touch shortly.
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 text-sm">
                      ✗ Something went wrong. Please try again.
                    </div>
                  )}

                  <Button type="submit" disabled={isSubmitting} className="w-full rounded-full">
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6 flex gap-4">
                  <Mail className="h-6 w-6 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a
                      href="mailto:info.lastappstanding@gmail.com"
                      className="text-slate-600 dark:text-slate-300 hover:text-foreground transition-colors"
                    >
                      info.lastappstanding@gmail.com
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6 flex gap-4">
                  <MapPin className="h-6 w-6 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Address</h3>
                    <p className="text-slate-600 dark:text-slate-300">
                      312 W. 2nd St
                      <br />
                      Casper, WY 82601
                      <br />
                      United States
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Our Products</h3>
                  <div className="space-y-3">
                    <a
                      href="/products#papers-ai"
                      className="block text-slate-600 dark:text-slate-300 hover:text-foreground transition-colors"
                    >
                      → Papers AI
                    </a>
                    <a
                      href="https://agentamiga.com"
                      target="_blank"
                      rel="noreferrer"
                      className="block text-slate-600 dark:text-slate-300 hover:text-foreground transition-colors"
                    >
                      → AgentAmiga
                    </a>
                    <a
                      href="https://papers.support"
                      target="_blank"
                      rel="noreferrer"
                      className="block text-slate-600 dark:text-slate-300 hover:text-foreground transition-colors"
                    >
                      → papers.support
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

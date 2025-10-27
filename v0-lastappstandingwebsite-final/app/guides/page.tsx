import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Code, FileText, MessageSquare } from "lucide-react"

export default function GuidesPage() {
  return (
    <main className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                Guides & Tutorials
              </h1>
              <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                Learn how to make the most of LastAppStanding's AI APIs with our comprehensive guides
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Guides Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Featured Guides</h2>
              <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                Popular tutorials to help you get started quickly
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 w-fit">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="mt-4">Getting Started with Text Generation</CardTitle>
                <CardDescription>Learn how to generate high-quality text with our API</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 dark:text-slate-400">
                  This guide walks you through the process of setting up and using our Text Generation API for content
                  creation, summarization, and more.
                </p>
              </CardContent>
              <CardFooter>
                <Link href="/guides/text-generation-getting-started" className="w-full">
                  <Button variant="outline" className="w-full">
                    Read Guide
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 w-fit">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="mt-4">Building a Chatbot</CardTitle>
                <CardDescription>Create an intelligent conversational assistant</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 dark:text-slate-400">
                  Learn how to build a responsive, context-aware chatbot using our Conversational AI API with this
                  step-by-step tutorial.
                </p>
              </CardContent>
              <CardFooter>
                <Link href="/guides/building-a-chatbot" className="w-full">
                  <Button variant="outline" className="w-full">
                    Read Guide
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 w-fit">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="mt-4">Integrating with React</CardTitle>
                <CardDescription>Add AI capabilities to your React applications</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 dark:text-slate-400">
                  This guide shows you how to integrate LastAppStanding APIs into your React applications for a seamless
                  user experience.
                </p>
              </CardContent>
              <CardFooter>
                <Link href="/guides/react-integration" className="w-full">
                  <Button variant="outline" className="w-full">
                    Read Guide
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* All Guides Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">All Guides</h2>
              <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                Browse our complete collection of tutorials and how-to guides
              </p>
            </div>
          </div>

          {/* Text Generation Guides */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6">Text Generation</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Content Creation Workflows</CardTitle>
                  <CardDescription>Automate content creation with AI</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    Learn how to build efficient content creation workflows using our Text Generation API.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href="/guides/content-creation-workflows" className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Fine-tuning Text Models</CardTitle>
                  <CardDescription>Customize models for your specific needs</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    This guide explains how to fine-tune our text models to better match your specific use case and
                    writing style.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href="/guides/fine-tuning-text-models" className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Multilingual Text Generation</CardTitle>
                  <CardDescription>Generate content in multiple languages</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    Learn how to use our API to generate high-quality text in multiple languages for global
                    applications.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href="/guides/multilingual-text-generation" className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>

          {/* Image Generation Guides */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6">Image Generation</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Creating Product Visualizations</CardTitle>
                  <CardDescription>Generate product images from descriptions</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    This guide shows you how to use our Image Generation API to create realistic product visualizations
                    from text descriptions.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href="/guides/product-visualizations" className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Style Customization</CardTitle>
                  <CardDescription>Control the artistic style of generated images</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    Learn how to customize the artistic style of generated images to match your brand or creative
                    vision.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href="/guides/image-style-customization" className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Image Variations</CardTitle>
                  <CardDescription>Generate variations of existing images</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    This guide explains how to use our API to create variations of existing images for design
                    exploration.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href="/guides/image-variations" className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>

          {/* Integration Guides */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Integrations</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Node.js Integration</CardTitle>
                  <CardDescription>Use our APIs with Node.js applications</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    A comprehensive guide to integrating LastAppStanding APIs into your Node.js backend applications.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href="/guides/nodejs-integration" className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Python Integration</CardTitle>
                  <CardDescription>Use our APIs with Python applications</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    Learn how to integrate LastAppStanding APIs into your Python applications for data science and web
                    development.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href="/guides/python-integration" className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Mobile App Integration</CardTitle>
                  <CardDescription>Add AI capabilities to iOS and Android apps</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    This guide covers how to integrate our APIs into mobile applications for both iOS and Android
                    platforms.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href="/guides/mobile-integration" className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Video Tutorials Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Video Tutorials</h2>
              <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                Watch step-by-step video guides for visual learning
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Getting Started with LastAppStanding</CardTitle>
                <CardDescription>A complete introduction to our platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-md flex items-center justify-center mb-4">
                  <FileText className="h-12 w-12 text-slate-400" />
                </div>
                <p className="text-slate-500 dark:text-slate-400">
                  This video provides a comprehensive overview of the LastAppStanding platform and how to get started.
                </p>
              </CardContent>
              <CardFooter>
                <Link href="/videos/getting-started" className="w-full">
                  <Button variant="outline" className="w-full">
                    Watch Video
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Building a Chatbot in 30 Minutes</CardTitle>
                <CardDescription>Quick start guide to chatbot development</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-md flex items-center justify-center mb-4">
                  <FileText className="h-12 w-12 text-slate-400" />
                </div>
                <p className="text-slate-500 dark:text-slate-400">
                  Follow along as we build a functional chatbot in just 30 minutes using our Conversational AI API.
                </p>
              </CardContent>
              <CardFooter>
                <Link href="/videos/chatbot-in-30-minutes" className="w-full">
                  <Button variant="outline" className="w-full">
                    Watch Video
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Advanced Image Generation Techniques</CardTitle>
                <CardDescription>Master the art of AI image generation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-md flex items-center justify-center mb-4">
                  <FileText className="h-12 w-12 text-slate-400" />
                </div>
                <p className="text-slate-500 dark:text-slate-400">
                  Learn advanced techniques for generating high-quality images with precise control over style and
                  content.
                </p>
              </CardContent>
              <CardFooter>
                <Link href="/videos/advanced-image-generation" className="w-full">
                  <Button variant="outline" className="w-full">
                    Watch Video
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Request a Guide Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Need a Specific Guide?</h2>
              <p className="max-w-[900px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Can't find what you're looking for? Let us know what guide or tutorial you'd like to see next.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/support">
                <Button variant="secondary" className="px-8">
                  Request a Guide
                </Button>
              </Link>
              <Link href="/documentation">
                <Button
                  variant="outline"
                  className="bg-transparent border-white hover:bg-white hover:text-primary px-8"
                >
                  View Documentation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

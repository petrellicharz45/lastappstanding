import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Zap, Shield, FileText } from "lucide-react"

const docs = [
  {
    icon: BookOpen,
    title: "Getting Started",
    description: "Learn how to get started with Papers AI.",
    href: "#getting-started",
  },
  {
    icon: Zap,
    title: "Features",
    description: "Explore all the features Papers AI offers.",
    href: "#features",
  },
  {
    icon: FileText,
    title: "Document Types",
    description: "Learn about the different document types available.",
    href: "/pricing",
  },
  {
    icon: Shield,
    title: "Security",
    description: "How we protect your data and privacy.",
    href: "/security",
  },
]

export default function DocumentationPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">Documentation</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Everything you need to know about Papers AI and our other products.
            </p>
          </div>
        </div>
      </section>

      {/* Documentation Cards */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {docs.map((doc, i) => (
              <Link key={i} href={doc.href} className="hover:shadow-lg transition-shadow cursor-pointer h-full block">
                <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <doc.icon className="h-8 w-8 mb-4" />
                    <h3 className="font-semibold mb-2">{doc.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 flex-grow">{doc.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Getting Started Section */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20" id="getting-started">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold mb-6">Getting Started with Papers AI</h2>
            <div className="space-y-4">
              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">1. Sign Up</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Visit papersai-91423128057.us-east1.run.app and create your account.
                  </p>
                  <Link href="https://papersai-91423128057.us-east1.run.app">
                    <Button variant="outline" className="mt-4 bg-transparent">
                      Sign Up Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">2. Choose Your Document Type</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Select from Literature Review, Journal Article, Conference Paper, Survey, Book Chapter, or Thesis
                    Chapter.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">3. Provide Your Input</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Upload files, enter your topic, and any relevant details to customize your document.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">4. Generate & Download</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Wait for generation (5-15 minutes) and download your publication-ready document in LaTeX or PDF.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20" id="features">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold mb-6">Papers AI Features</h2>
            <div className="space-y-4">
              {/* Example Feature Card - Replace with actual features */}
              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">AI-Powered Document Generation</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Generate high-quality documents in minutes using our advanced AI algorithms.
                  </p>
                </CardContent>
              </Card>

              {/* Add more feature cards here */}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-16">
        <div className="container px-4 md:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-white/70 dark:bg-slate-800/40 p-8 text-center backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold">Need more help?</h2>
            <p className="mt-2 text-slate-700 dark:text-slate-300">Check out our FAQs or contact our support team.</p>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/support/faq">
                <Button className="px-8 rounded-full">FAQs</Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="px-8 rounded-full bg-transparent">
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Zap, Shield, BarChart3 } from "lucide-react"

export default function HomePage() {
  return (
    <main className="flex flex-col items-center">
      {/* Soft glassy backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
      </div>

      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center rounded-full bg-white/60 dark:bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-black/10 dark:ring-white/10">
                ✨ AI-Powered Solutions
              </span>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">Remove Labor, Unlock Potential</h1>
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                LastAppStanding builds AI tools to automate research, writing, and workflows. Explore Papers AI for
                literature reviews and AgentAmiga for intelligent automation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Link href="/products">
                <Button className="px-8 rounded-full" size="lg">
                  Explore Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="px-8 rounded-full bg-transparent" size="lg">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "AI-powered generation in minutes, not hours. Get results instantly.",
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                desc: "Your data is encrypted, secure, and automatically deleted after use.",
              },
              {
                icon: BarChart3,
                title: "Production Ready",
                desc: "LaTeX, JSON, and formatted output suitable for publishing.",
              },
            ].map((f, i) => (
              <Card
                key={i}
                className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl"
              >
                <CardContent className="p-6">
                  <f.icon className="h-8 w-8 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16">
        <div className="container px-4 md:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-white/70 dark:bg-slate-800/40 p-8 text-center backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold">Ready to get started?</h2>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
              Discover how our AI tools can transform your workflow.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/products">
                <Button className="px-8 rounded-full">View Products</Button>
              </Link>
              <Link href="https://papers.support" target="_blank" rel="noreferrer">
                <Button variant="outline" className="px-8 rounded-full bg-transparent">
                  papers.support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

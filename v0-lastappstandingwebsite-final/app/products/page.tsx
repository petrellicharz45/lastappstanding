import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, BookOpen, FileText, Search, Share2, Shield, Zap, Brain } from "lucide-react"

export default function ProductsPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">Our Products</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Discover LastAppStanding's AI-powered solutions for research and automation.
            </p>
          </div>
        </div>
      </section>

      {/* Papers AI Product */}
      <section className="w-full py-12 md:py-24" id="papers-ai">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center rounded-full bg-white/60 dark:bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-black/10 dark:ring-white/10">
                Research Automation
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold">Papers AI</h2>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Removing Labor from Research. Papers AI automates literature reviews, extracts citations and facts from
                PDFs, and turns messy research workflows into actionable, searchable, and shareable knowledge.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="https://papersai-91423128057.us-east1.run.app/" target="_blank" rel="noreferrer">
                  <Button className="px-8 rounded-full">Launch Papers AI</Button>
                </Link>
                <Link href="#papers-demo">
                  <Button variant="outline" className="px-8 rounded-full bg-transparent">
                    Watch Demo
                  </Button>
                </Link>
              </div>

              <ul className="grid sm:grid-cols-2 gap-3">
                {[
                  { icon: BookOpen, text: "Automated literature review" },
                  { icon: FileText, text: "High-fidelity PDF understanding" },
                  { icon: Search, text: "Ask questions across papers" },
                  { icon: Share2, text: "Grounded answers with citations" },
                ].map((f, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 rounded-xl bg-white/60 dark:bg-white/10 px-3 py-2 text-slate-700 dark:text-slate-200 ring-1 ring-black/10 dark:ring-white/10"
                  >
                    <f.icon className="h-4 w-4" />
                    <span className="text-sm">{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="mx-auto w-full max-w-md rounded-2xl bg-white/60 dark:bg-slate-800/40 p-4 backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src="/images/logo-large.png"
                    alt="Papers AI by LastAppStanding"
                    fill
                    priority
                    className="object-contain p-6"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Papers AI How It Works */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-10">
              <h3 className="text-2xl sm:text-4xl font-bold">How Papers AI Works</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Three simple steps to transform your research workflow.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {[
                {
                  title: "Ingest",
                  desc: "Upload PDFs or point at sources. Papers AI parses figures, tables, references, and body text.",
                },
                {
                  title: "Extract",
                  desc: "Pull out key claims, entities, citations, and summaries into structured datasets.",
                },
                {
                  title: "Answer",
                  desc: "Ask complex questions across your corpus. Get grounded answers with citations to sources.",
                },
              ].map((step, i) => (
                <Card
                  key={i}
                  className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl"
                >
                  <CardContent className="p-6">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/60 dark:bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-black/10 dark:ring-white/10">
                      Step {i + 1}
                    </div>
                    <h4 className="mt-4 text-xl font-semibold">{step.title}</h4>
                    <p className="mt-2 text-slate-600 dark:text-slate-300">{step.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Link href="https://papersai-91423128057.us-east1.run.app/" target="_blank" rel="noreferrer">
                <Button className="px-8 rounded-full">Launch Papers AI</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Papers AI Demo Video */}
      <section className="w-full py-12 md:py-24" id="papers-demo">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-4xl font-bold">See Papers AI in Action</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Watch how Papers AI automates literature reviews and answers research questions.
              </p>
            </div>

            <div className="relative rounded-2xl bg-white/60 dark:bg-slate-800/40 p-2 backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
              <div className="relative w-full overflow-hidden rounded-xl aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/MaiFxunIj6g?si=6NLWLykTqhLCoF-w"
                  title="Papers AI Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full border-t my-12" />

      {/* AgentAmiga Product */}
      <section className="w-full py-12 md:py-24" id="agent-amiga">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] items-center">
            <div className="relative order-2 lg:order-1">
              <div className="mx-auto w-full max-w-md rounded-2xl bg-white/60 dark:bg-slate-800/40 p-4 backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center">
                  <Brain className="h-24 w-24 text-slate-400 dark:text-slate-500" />
                </div>
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <span className="inline-flex items-center rounded-full bg-white/60 dark:bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-black/10 dark:ring-white/10">
                Intelligent Automation
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold">AgentAmiga</h2>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                AgentAmiga is an intelligent automation platform by LastAppStanding that powers automated workflows and
                decision-making. Built for teams that want to scale their operations with AI-driven agents.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="https://agentamiga.com" target="_blank" rel="noreferrer">
                  <Button className="px-8 rounded-full">Learn More about AgentAmiga</Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="px-8 rounded-full bg-transparent">
                    Request Demo
                  </Button>
                </Link>
              </div>

              <ul className="grid sm:grid-cols-2 gap-3">
                {[
                  { icon: Zap, text: "Workflow automation" },
                  { icon: Brain, text: "Intelligent decision-making" },
                  { icon: Shield, text: "Enterprise-grade security" },
                  { icon: Check, text: "Custom integrations" },
                ].map((f, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 rounded-xl bg-white/60 dark:bg-white/10 px-3 py-2 text-slate-700 dark:text-slate-200 ring-1 ring-black/10 dark:ring-white/10"
                  >
                    <f.icon className="h-4 w-4" />
                    <span className="text-sm">{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* AgentAmiga Features */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-10">
              <h3 className="text-2xl sm:text-4xl font-bold">AgentAmiga Capabilities</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">Automate complex tasks with intelligent agents.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {[
                {
                  title: "Intelligent Agents",
                  desc: "AI-powered agents that learn and adapt to your workflows.",
                },
                {
                  title: "Process Automation",
                  desc: "Automate repetitive tasks and streamline operations.",
                },
                {
                  title: "Seamless Integration",
                  desc: "Connect with your existing tools and systems effortlessly.",
                },
              ].map((capability, i) => (
                <Card
                  key={i}
                  className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl"
                >
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold mb-2">{capability.title}</h4>
                    <p className="text-slate-600 dark:text-slate-300">{capability.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Link href="https://agentamiga.com" target="_blank" rel="noreferrer">
                <Button className="px-8 rounded-full">Visit AgentAmiga</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-16">
        <div className="container px-4 md:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-white/70 dark:bg-slate-800/40 p-8 text-center backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold">Ready to experience our products?</h2>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
              Choose Papers AI for research automation or AgentAmiga for intelligent workflow automation.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="https://papersai-91423128057.us-east1.run.app/" target="_blank" rel="noreferrer">
                <Button className="px-8 rounded-full">Papers AI</Button>
              </Link>
              <Link href="https://agentamiga.com" target="_blank" rel="noreferrer">
                <Button variant="outline" className="px-8 rounded-full bg-transparent">
                  AgentAmiga
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Check } from "lucide-react"

const documentTypes = [
  {
    type: "Literature Review",
    price: 29.99,
    icon: "📚",
    description: "Comprehensive thematic analysis (40+ pages)",
    features: [
      "Comprehensive thematic analysis (40+ pages)",
      "Systematic search methodology",
      "Extended bibliography (60+ references)",
      "Critical evaluation structure",
      "Research gap identification",
      "Data visualization integration",
      "Professional LaTeX formatting",
    ],
  },
  {
    type: "Journal Article",
    price: 24.99,
    icon: "📄",
    description: "Professional academic format for journal submissions",
    features: [
      "Professional academic format (35+ pages)",
      "Comprehensive methodology section",
      "Statistical analysis integration",
      "Data visualization and tables",
      "Peer-review ready formatting",
      "Extended bibliography (40+ references)",
      "LaTeX ready-to-compile",
    ],
  },
  {
    type: "Conference Paper",
    price: 19.99,
    icon: "🎓",
    description: "Optimized for conference submissions and presentations",
    features: [
      "IEEE conference formatting (8+ pages)",
      "Comprehensive technical content",
      "Algorithm pseudocode included",
      "Performance evaluation section",
      "Professional layout",
      "Presentation-ready content",
      "Bibliography (25+ references)",
    ],
  },
  {
    type: "Survey Paper",
    price: 34.99,
    icon: "📊",
    description: "Comprehensive survey with taxonomy and comparative analysis",
    features: [
      "Comprehensive survey (45+ pages)",
      "Taxonomy development and analysis",
      "Comparative analysis tables",
      "Cross-cutting issues analysis",
      "Future research directions",
      "Extended bibliography (80+ references)",
      "Visual classification diagrams",
    ],
  },
  {
    type: "Book Chapter",
    price: 39.99,
    icon: "📚",
    description: "Educational content with pedagogical structure",
    features: [
      "Comprehensive chapter (50-70 pages)",
      "Pedagogical structure with learning objectives",
      "Case study integration and examples",
      "Review questions and exercises",
      "Further reading suggestions",
      "Educational formatting and visuals",
      "Extended bibliography (40+ references)",
    ],
  },
  {
    type: "Thesis Chapter",
    price: 49.99,
    icon: "🎓",
    description: "Extended academic format for thesis work",
    features: [
      "Extended academic format (40-80 pages)",
      "Doctoral-level methodology section",
      "Comprehensive results and analysis",
      "Research framework and theory",
      "Academic rigor standards",
      "Thesis-specific formatting",
      "Extended bibliography (50+ references)",
    ],
  },
]

const includedFeatures = [
  {
    icon: "🤖",
    title: "AI-Powered Generation",
    desc: "Advanced AI models with chain-of-thought reasoning for high-quality academic content.",
  },
  {
    icon: "📊",
    title: "Data Integration",
    desc: "Upload CSV, Excel, JSON files for automatic table and graph generation in LaTeX.",
  },
  {
    icon: "🔒",
    title: "Privacy & Security",
    desc: "Files automatically deleted after 1 hour. Secure Stripe payment processing.",
  },
  {
    icon: "⚡",
    title: "LaTeX Ready",
    desc: "Complete LaTeX package with article.tex, references.bib, and all assets.",
  },
  {
    icon: "📚",
    title: "Professional Bibliography",
    desc: "Comprehensive BibTeX references with proper academic citations.",
  },
  { icon: "💎", title: "Enterprise Quality", desc: "Publication-ready output suitable for journals and conferences." },
]

const faqs = [
  {
    q: "Why do I need to pay before generation?",
    a: "We require payment upfront to ensure quality service and prevent abuse. This allows us to provide dedicated AI resources for your document generation.",
  },
  {
    q: "Is my payment information secure?",
    a: "Yes! We use Stripe for payment processing, which is trusted by millions of businesses worldwide. We never store your payment information.",
  },
  {
    q: "How long does generation take?",
    a: "Most documents are generated within 5-10 minutes. Complex literature reviews may take up to 15 minutes for optimal quality.",
  },
  {
    q: "What happens to my uploaded files?",
    a: "All files are automatically deleted after 1 hour for your privacy and security. We never store files permanently.",
  },
  {
    q: "What's your refund policy?",
    a: "We offer full refunds within 24 hours if you're not satisfied with the generated document quality. View our full refund policy.",
  },
  {
    q: "Can I use this for my thesis?",
    a: "Our documents are meant to assist your research and writing process. Always follow your institution's guidelines on AI assistance.",
  },
]

export default function PricingPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">Simple, Transparent Pricing</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Choose from our range of document types, each with comprehensive features included.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {documentTypes.map((doc, i) => (
              <Card
                key={i}
                className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-3xl mb-2">{doc.icon}</div>
                      <h3 className="text-xl font-semibold">{doc.type}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{doc.description}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-3xl font-bold">${doc.price}</div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">One-time payment</p>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {doc.features.slice(0, 4).map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="https://papersai-91423128057.us-east1.run.app/" target="_blank" rel="noreferrer">
                    <Button className="w-full rounded-full">Generate {doc.type}</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold">What's Included in Every Document</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                All pricing tiers come with these premium features.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {includedFeatures.map((feature, i) => (
                <Card
                  key={i}
                  className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl"
                >
                  <CardContent className="p-6">
                    <div className="text-3xl mb-3">{feature.icon}</div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">Have questions? We have answers.</p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-black/10 dark:border-white/10">
                  <AccordionTrigger className="hover:text-foreground">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-slate-600 dark:text-slate-300">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full py-16">
        <div className="container px-4 md:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-white/70 dark:bg-slate-800/40 p-8 text-center backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold">Ready to generate your academic paper?</h2>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
              Join researchers worldwide who trust Papers AI for their academic writing needs.
            </p>
            <div className="mt-6 flex justify-center">
              <Link href="https://papersai-91423128057.us-east1.run.app/" target="_blank" rel="noreferrer">
                <Button className="px-8 rounded-full" size="lg">
                  Start Generating
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

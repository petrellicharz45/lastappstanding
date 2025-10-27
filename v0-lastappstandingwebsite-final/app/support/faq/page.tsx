import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    q: "What is Papers AI?",
    a: "Papers AI is an AI-powered tool that automates literature reviews, extracts citations and facts from PDFs, and helps turn messy research workflows into actionable knowledge.",
  },
  {
    q: "What is AgentAmiga?",
    a: "AgentAmiga is an intelligent automation platform for workflow automation and decision-making. Learn more at agentamiga.com.",
  },
  {
    q: "How secure is my data?",
    a: "We use enterprise-grade encryption for all data at rest and in transit. Files are automatically deleted after 1 hour. We never store data permanently.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards and process payments through Stripe, one of the most secure payment processors in the world.",
  },
  {
    q: "Do you offer refunds?",
    a: "Yes, we offer full refunds within 24 hours if you're not satisfied with the generated content quality.",
  },
  {
    q: "Can I use the generated content commercially?",
    a: "Our content is meant to assist your research and writing process. Always follow your institution's and industry's guidelines on AI-generated content usage.",
  },
  {
    q: "How long does generation take?",
    a: "Most documents are generated within 5-10 minutes. Complex literature reviews may take up to 15 minutes for optimal quality.",
  },
  {
    q: "Do you have an API?",
    a: "Currently, Papers AI is available through our web app. Contact us at info.lastappstanding@gmail.com to discuss integration possibilities.",
  },
]

export default function FAQPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">Frequently Asked Questions</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Find answers to common questions about our products and services.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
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
    </main>
  )
}

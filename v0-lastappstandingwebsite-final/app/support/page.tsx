import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, HelpCircle, Mail, FileText } from "lucide-react"

export default function SupportPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">Support Center</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Find answers to common questions or get in touch with our support team.
            </p>
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6 text-center">
                <Search className="h-8 w-8 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">FAQs</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">Browse frequently asked questions.</p>
                <Link href="/support/faq">
                  <Button variant="outline" size="sm" className="w-full rounded-full bg-transparent">
                    View FAQs
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6 text-center">
                <FileText className="h-8 w-8 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Documentation</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">Read our help guides.</p>
                <Link href="/documentation">
                  <Button variant="outline" size="sm" className="w-full rounded-full bg-transparent">
                    Docs
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Email Support</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">Contact our support team.</p>
                <a href="mailto:info.lastappstanding@gmail.com">
                  <Button variant="outline" size="sm" className="w-full rounded-full bg-transparent">
                    Email Us
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6 text-center">
                <HelpCircle className="h-8 w-8 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Contact</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">Send us a message directly.</p>
                <Link href="/contact">
                  <Button variant="outline" size="sm" className="w-full rounded-full bg-transparent">
                    Contact Form
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold">Quick Links</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {[
                { title: "Papers AI Support", href: "https://papers.support" },
                { title: "AgentAmiga", href: "https://agentamiga.com" },
                { title: "Privacy Policy", href: "/privacy-policy" },
                { title: "Terms of Service", href: "/terms" },
                { title: "Security", href: "/security" },
                { title: "Compliance", href: "/compliance" },
              ].map((link, i) => (
                <Link
                  key={i}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <span className="text-slate-700 dark:text-slate-200 font-medium">{link.title} →</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

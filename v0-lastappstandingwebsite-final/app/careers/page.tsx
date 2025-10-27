import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function CareersPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">Careers at LastAppStanding</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Join our team and help build the future of AI-powered research and automation.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold mb-8 text-center">Why Join LastAppStanding?</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { title: "Mission-Driven", desc: "Work on products that remove labor and empower researchers." },
                { title: "Innovative Team", desc: "Collaborate with talented engineers and thinkers." },
                { title: "Remote-First", desc: "Work from anywhere in the world." },
                { title: "Growing Company", desc: "Be part of a fast-growing AI company." },
              ].map((reason, i) => (
                <Card
                  key={i}
                  className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl"
                >
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">{reason.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">{reason.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold mb-8 text-center">Open Positions</h2>
            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6 text-center">
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  We're currently hiring! Check back soon for open positions or email us about opportunities.
                </p>
                <Link href="mailto:info.lastappstanding@gmail.com">
                  <Button className="rounded-full">Get in Touch</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}

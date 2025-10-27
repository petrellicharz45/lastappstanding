import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">About LastAppStanding</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              We're building AI tools that remove labor from research, writing, and automation. Our mission is to
              empower teams with intelligent solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">Our Mission</h2>
              <p className="text-slate-600 dark:text-slate-300">
                At LastAppStanding, we believe that AI should remove tedious labor, not replace human creativity. We
                build tools that researchers, writers, and organizations can trust to handle repetitive tasks while they
                focus on what matters most.
              </p>
              <p className="text-slate-600 dark:text-slate-300">
                Our products, Papers AI and AgentAmiga, are designed with enterprise-grade security, transparency, and
                ease of use at their core.
              </p>
            </div>
            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="text-4xl font-bold">2017</div>
                  <p className="text-slate-600 dark:text-slate-300">
                    Founded with a vision to revolutionize how teams work with AI.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold">Our Products</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2">Papers AI</h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    Automate literature reviews, extract citations, and turn research into actionable knowledge. Remove
                    labor from research.
                  </p>
                  <Link href="/products#papers-ai" className="text-primary hover:underline">
                    Learn more →
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2">AgentAmiga</h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    Intelligent workflow automation for teams. Build custom agents that handle repetitive tasks with
                    enterprise security.
                  </p>
                  <Link
                    href="https://agentamiga.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline"
                  >
                    Learn more →
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold">Meet the Team</h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {[
                {
                  name: "Furqan Y. Khan",
                  role: "Founder & CEO",
                  image: "/images/team-furqan.jpg",
                },
                {
                  name: "Eric Smith",
                  role: "Co-Founder & CTO",
                  image: "/images/team-eric.jpg",
                },
              ].map((member, i) => (
                <Card
                  key={i}
                  className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl overflow-hidden"
                >
                  <div className="relative h-64 w-full">
                    <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold">{member.name}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{member.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold">Our Values</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                { title: "Transparency", desc: "We're open about how our AI works and how your data is handled." },
                { title: "Security", desc: "Enterprise-grade protection for your data, always encrypted and secure." },
                {
                  title: "User-Centric",
                  desc: "Built for real users with real problems. Your feedback drives our roadmap.",
                },
              ].map((value, i) => (
                <Card
                  key={i}
                  className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl"
                >
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{value.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="w-full py-16">
        <div className="container px-4 md:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-white/70 dark:bg-slate-800/40 p-8 text-center backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold">Interested in working with us?</h2>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
              Get in touch to learn more about our products or join our team.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/contact">
                <button className="px-8 py-2 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition-opacity">
                  Contact Us
                </button>
              </Link>
              <Link href="/careers">
                <button className="px-8 py-2 rounded-full border border-foreground text-foreground font-medium hover:bg-foreground/10 transition-colors">
                  View Careers
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

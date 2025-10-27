import { Card, CardContent } from "@/components/ui/card"
import { Shield, Lock, Eye, AlertCircle } from "lucide-react"

export default function SecurityPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">Security at LastAppStanding</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Your data security is our top priority. Learn how we protect your information.
            </p>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Lock,
                title: "Encryption",
                desc: "All data encrypted at rest and in transit using industry-standard protocols.",
              },
              {
                icon: Shield,
                title: "Secure Servers",
                desc: "Enterprise-grade infrastructure with redundancy and monitoring.",
              },
              {
                icon: Eye,
                title: "Access Controls",
                desc: "Multi-factor authentication and role-based access management.",
              },
              {
                icon: AlertCircle,
                title: "Monitoring",
                desc: "24/7 security monitoring and regular penetration testing.",
              },
            ].map((feature, i) => (
              <Card
                key={i}
                className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl"
              >
                <CardContent className="p-6">
                  <feature.icon className="h-8 w-8 mb-4" />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Security Info */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Data Protection</h2>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  We employ industry-standard encryption (TLS 1.3) for all data in transit. Data at rest is encrypted
                  using AES-256 encryption. All uploads are automatically deleted after 1 hour.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Payment Security</h2>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  We use Stripe for payment processing, which is PCI DSS compliant. We never store your payment
                  information on our servers.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Regular Audits</h2>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  We conduct regular security audits and penetration testing to identify and address vulnerabilities.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Incident Response</h2>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  We maintain a security incident response plan and will notify users of any security breaches within 72
                  hours as required by law.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="w-full py-16">
        <div className="container px-4 md:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-white/70 dark:bg-slate-800/40 p-8 text-center backdrop-blur-xl ring-1 ring-black/10 dark:ring-white/10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold">Security Questions?</h2>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
              Contact our security team at security@lastappstanding.com
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

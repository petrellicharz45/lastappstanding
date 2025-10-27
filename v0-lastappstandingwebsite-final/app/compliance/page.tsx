import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function CompliancePage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">Compliance & Standards</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              LastAppStanding is committed to maintaining the highest standards of compliance and security.
            </p>
          </div>
        </div>
      </section>

      {/* Compliance Standards */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { standard: "GDPR", description: "General Data Protection Regulation compliant" },
                { standard: "CCPA", description: "California Consumer Privacy Act compliant" },
                { standard: "SOC 2", description: "Service Organization Control certification" },
                { standard: "ISO 27001", description: "Information security management system" },
                { standard: "PCI DSS", description: "Payment Card Industry Data Security Standard" },
                { standard: "HIPAA", description: "Health Insurance Portability and Accountability Act ready" },
              ].map((item, i) => (
                <Card
                  key={i}
                  className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl"
                >
                  <CardContent className="p-6 flex gap-4">
                    <CheckCircle className="h-6 w-6 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold">{item.standard}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Policy Details */}
      <section className="w-full py-12 md:py-24 bg-white/40 dark:bg-slate-900/20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Data Residency</h2>
                <p className="text-slate-600 dark:text-slate-300">
                  Your data is stored in secure, compliant data centers. We support EU data residency for GDPR
                  compliance.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Data Processing</h2>
                <p className="text-slate-600 dark:text-slate-300">
                  We maintain Data Processing Agreements (DPA) compliant with GDPR and other regulations. Your data is
                  never sold or shared with third parties without explicit consent.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Audits & Certifications</h2>
                <p className="text-slate-600 dark:text-slate-300">
                  We undergo regular third-party security audits and maintain current certifications. Audit reports are
                  available upon request for enterprise customers.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Business Continuity</h2>
                <p className="text-slate-600 dark:text-slate-300">
                  We maintain comprehensive disaster recovery and business continuity plans to ensure service
                  availability and data protection.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}

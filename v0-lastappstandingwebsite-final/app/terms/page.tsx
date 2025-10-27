import { Card, CardContent } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <main className="flex flex-col items-center">
      {/* Soft glassy backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
      </div>

      {/* Hero Section */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-slate-600 dark:text-slate-300 mb-8">Last updated: January 2025</p>

            <div className="space-y-8">
              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">1. Agreement to Terms</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    By accessing and using the LastAppStanding website and services, you accept and agree to be bound by
                    the terms and provision of this agreement. If you do not agree to abide by the above, please do not
                    use this service.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">2. Use License</h2>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    Permission is granted to temporarily download one copy of the materials (information or software) on
                    LastAppStanding's website for personal, non-commercial transitory viewing only. This is the grant of
                    a license, not a transfer of title, and under this license you may not:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300">
                    <li>Modify or copy the materials</li>
                    <li>Use the materials for any commercial purpose or for any public display</li>
                    <li>Attempt to decompile or reverse engineer any software contained on the website</li>
                    <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                    <li>Attempt to gain unauthorized access to any portion of the website</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">3. Disclaimer</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    The materials on LastAppStanding's website are provided on an 'as is' basis. LastAppStanding makes
                    no warranties, expressed or implied, and hereby disclaims and negates all other warranties
                    including, without limitation, implied warranties or conditions of merchantability, fitness for a
                    particular purpose, or non-infringement of intellectual property or other violation of rights.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">4. Limitations</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    In no event shall LastAppStanding or its suppliers be liable for any damages (including, without
                    limitation, damages for loss of data or profit, or due to business interruption) arising out of the
                    use or inability to use the materials on LastAppStanding's website.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">5. Accuracy of Materials</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    The materials appearing on LastAppStanding's website could include technical, typographical, or
                    photographic errors. LastAppStanding does not warrant that any of the materials on the website are
                    accurate, complete, or current.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">6. Modifications</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    LastAppStanding may revise these terms of service for the website at any time without notice. By
                    using this website, you are agreeing to be bound by the then current version of these terms of
                    service.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">7. Governing Law</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    These terms and conditions are governed by and construed in accordance with the laws of the State of
                    Wyoming, United States, and you irrevocably submit to the exclusive jurisdiction of the courts in
                    that location.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

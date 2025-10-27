import { Card, CardContent } from "@/components/ui/card"

export default function PrivacyPolicyPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-slate-600 dark:text-slate-300 mb-8">Last updated: January 2025</p>

            <div className="space-y-8">
              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    LastAppStanding ("we," "our," or "us") operates the website and provides services including Papers
                    AI and AgentAmiga. This Privacy Policy explains how we collect, use, disclose, and safeguard your
                    information.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    We collect information in the following ways:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300">
                    <li>
                      <strong>Personal Information:</strong> Name, email address, contact information
                    </li>
                    <li>
                      <strong>Payment Information:</strong> Processed securely through Stripe
                    </li>
                    <li>
                      <strong>User-Generated Content:</strong> Documents, uploads, and queries you provide
                    </li>
                    <li>
                      <strong>Usage Data:</strong> How you interact with our services
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">We use your information to:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300">
                    <li>Provide and improve our services</li>
                    <li>Process your payments and send receipts</li>
                    <li>Send you updates and support communications</li>
                    <li>Comply with legal obligations</li>
                    <li>Prevent fraud and enhance security</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">4. Data Retention</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    Uploaded files and documents are automatically deleted after 1 hour. Personal account information is
                    retained as long as your account is active and for a reasonable period after deletion for compliance
                    purposes.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">5. Security</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    We implement appropriate security measures including encryption, secure servers, and regular
                    security audits. However, no method of transmission over the internet is 100% secure.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    You have the right to access, correct, or delete your personal information. To exercise these
                    rights, contact us at info.lastappstanding@gmail.com.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">7. Contact Us</h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    If you have questions about this Privacy Policy, please contact us at:
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 mt-4">
                    <strong>Email:</strong> info.lastappstanding@gmail.com
                    <br />
                    <strong>Address:</strong> 312 W. 2nd St, Casper, WY 82601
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

import Link from "next/link"
import Image from "next/image"
import { Github, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t bg-background">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-5">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative h-8 w-8">
                <Image
                  src="/images/logo.png"
                  alt="LastAppStanding Logo"
                  fill
                  className="object-contain rounded-[6px]"
                />
              </div>
              <span className="font-bold">LastAppStanding</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Building AI-powered tools to remove labor from research and automation.
            </p>
            <div className="text-sm text-muted-foreground">
              <span>Contact: </span>
              <a className="hover:text-foreground transition-colors" href="mailto:info.lastappstanding@gmail.com">
                info.lastappstanding@gmail.com
              </a>
            </div>
            <div className="flex space-x-4">
              <Link href="https://twitter.com" target="_blank" rel="noreferrer">
                <Twitter className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="https://github.com" target="_blank" rel="noreferrer">
                <Github className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="https://linkedin.com" target="_blank" rel="noreferrer">
                <Linkedin className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            <div className="text-sm font-semibold">Products</div>
            <nav className="flex flex-col space-y-2">
              <Link
                href="/products#papers-ai"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Papers AI
              </Link>
              <Link
                href="/products#agent-amiga"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                AgentAmiga
              </Link>
              <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
              <Link
                href="https://papers.support"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                papers.support
              </Link>
            </nav>
          </div>

          <div className="flex flex-col space-y-4">
            <div className="text-sm font-semibold">Company</div>
            <nav className="flex flex-col space-y-2">
              <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About Us
              </Link>
              <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Blog
              </Link>
              <Link href="/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Careers
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          <div className="flex flex-col space-y-4">
            <div className="text-sm font-semibold">Support</div>
            <nav className="flex flex-col space-y-2">
              <Link href="/support" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Support Center
              </Link>
              <Link
                href="/support/faq"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                FAQs
              </Link>
              <Link
                href="/documentation"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Help Guides
              </Link>
              <Link
                href="https://agentamiga.com"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                AgentAmiga
              </Link>
            </nav>
          </div>

          <div className="flex flex-col space-y-4">
            <div className="text-sm font-semibold">Legal</div>
            <nav className="flex flex-col space-y-2">
              <Link
                href="/privacy-policy"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link href="/security" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Security
              </Link>
              <Link
                href="/compliance"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Compliance
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center text-sm text-muted-foreground md:text-left">
              &copy; {currentYear} LastAppStanding, Inc. All rights reserved. |{" "}
              <Link
                href="https://papers.support"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground transition-colors"
              >
                papers.support
              </Link>{" "}
              |{" "}
              <Link
                href="https://agentamiga.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground transition-colors"
              >
                AgentAmiga
              </Link>
            </p>
            <div className="text-center text-sm text-muted-foreground md:text-right">
              312 W. 2nd St, Casper, WY 82601
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

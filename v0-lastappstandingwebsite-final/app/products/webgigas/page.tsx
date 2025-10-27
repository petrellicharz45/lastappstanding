import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Rocket } from "lucide-react"

export default function WebgigasPage() {
  return (
    <main className="flex flex-col items-center">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container px-4 md:px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-black/5 dark:bg-white/10 px-3 py-1 text-xs font-medium">
            <Rocket className="h-4 w-4" />
            <span>Coming Soon</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Webgigas</h1>
          <p className="max-w-2xl mx-auto text-slate-600 md:text-lg dark:text-slate-300">
            Our next research-focused experience is on its way. Webgigas will further streamline how teams discover,
            organize, and act on knowledge.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link href="/products">
              <Button variant="outline">Back to Papers AI</Button>
            </Link>
            <Link href="/contact">
              <Button>Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

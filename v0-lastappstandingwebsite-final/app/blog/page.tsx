import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Academic Research",
    excerpt: "Exploring how AI is transforming literature reviews and academic writing.",
    date: "January 15, 2025",
    category: "Research",
  },
  {
    id: 2,
    title: "Automation Best Practices for Teams",
    excerpt: "Learn how to implement intelligent automation in your workflows.",
    date: "January 10, 2025",
    category: "Automation",
  },
  {
    id: 3,
    title: "Papers AI: Removing Labor from Research",
    excerpt: "An introduction to how Papers AI simplifies academic research.",
    date: "January 5, 2025",
    category: "Product",
  },
]

export default function BlogPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold">Blog</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Insights on AI, research, and automation from the LastAppStanding team.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="bg-white/70 dark:bg-slate-800/40 border-black/10 dark:border-white/10 backdrop-blur-xl hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-white/60 dark:bg-white/10 ring-1 ring-black/10 dark:ring-white/10">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-500">{post.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">{post.excerpt}</p>
                  <Link href="#" className="text-primary hover:underline text-sm font-medium">
                    Read more →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

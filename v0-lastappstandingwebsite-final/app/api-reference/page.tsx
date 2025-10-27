import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, FileText, Terminal } from "lucide-react"

export default function ApiReferencePage() {
  return (
    <main className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                API Reference
              </h1>
              <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                Complete reference documentation for LastAppStanding's API endpoints
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/documentation">
                <Button variant="outline" className="px-8">
                  Documentation
                </Button>
              </Link>
              <Link href="/support">
                <Button variant="outline" className="px-8">
                  Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* API Overview Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-start">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">API Overview</h2>
                <p className="text-slate-500 dark:text-slate-400">
                  LastAppStanding provides RESTful APIs that allow you to integrate our AI capabilities into your
                  applications. All API requests are made to endpoints beginning with:
                </p>
                <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md overflow-x-auto text-sm mt-4">
                  <code>https://api.lastappstanding.com/v1/</code>
                </pre>
                <p className="text-slate-500 dark:text-slate-400 mt-4">
                  All API requests require authentication using your API key, which should be included in the
                  Authorization header.
                </p>
              </div>
              <div className="space-y-2 mt-6">
                <h3 className="text-xl font-bold">Authentication</h3>
                <p className="text-slate-500 dark:text-slate-400">
                  To authenticate your API requests, include your API key in the Authorization header:
                </p>
                <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md overflow-x-auto text-sm mt-4">
                  <code>Authorization: Bearer YOUR_API_KEY</code>
                </pre>
              </div>
              <div className="space-y-2 mt-6">
                <h3 className="text-xl font-bold">Response Format</h3>
                <p className="text-slate-500 dark:text-slate-400">
                  All API responses are returned in JSON format and include a standard structure with status codes and
                  error messages when applicable.
                </p>
              </div>
            </div>
            <div className="flex flex-col space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Base URL</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">All API requests should be made to:</p>
                  <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md overflow-x-auto text-sm mt-4">
                    <code>https://api.lastappstanding.com/v1/</code>
                  </pre>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Rate Limits</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    API rate limits vary by subscription plan. Rate limit information is included in the response
                    headers:
                  </p>
                  <ul className="space-y-2 text-slate-500 dark:text-slate-400 mt-4">
                    <li>
                      • <code>X-RateLimit-Limit</code>: Total requests allowed in the current period
                    </li>
                    <li>
                      • <code>X-RateLimit-Remaining</code>: Requests remaining in the current period
                    </li>
                    <li>
                      • <code>X-RateLimit-Reset</code>: Time when the rate limit will reset (Unix timestamp)
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Error Handling</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500 dark:text-slate-400">
                    Error responses include a status code, error type, and message:
                  </p>
                  <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md overflow-x-auto text-sm mt-4">
                    <code>{`{
  "error": {
    "type": "authentication_error",
    "message": "Invalid API key provided",
    "code": 401
  }
}`}</code>
                  </pre>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* API Endpoints Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">API Endpoints</h2>
              <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                Detailed reference for all available API endpoints
              </p>
            </div>
          </div>
          <Tabs defaultValue="text" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-4">
                <TabsTrigger value="text">Text</TabsTrigger>
                <TabsTrigger value="image">Image</TabsTrigger>
                <TabsTrigger value="chat">Chat</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="text" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Text Generation API</CardTitle>
                  <CardDescription>Endpoints for generating and manipulating text</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Generate Text</h3>
                      <p className="text-slate-500 dark:text-slate-400 mb-4">Generate text based on a prompt.</p>
                      <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-md">POST</span>
                          <code>/text/generate</code>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium mb-1">Request Body</h4>
                            <pre className="bg-slate-200 dark:bg-slate-700 p-3 rounded-md overflow-x-auto text-sm">
                              <code>{`{
  "prompt": "Write a short story about a robot learning to paint",
  "max_tokens": 150,
  "temperature": 0.7,
  "top_p": 1.0,
  "frequency_penalty": 0.0,
  "presence_penalty": 0.0
}`}</code>
                            </pre>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium mb-1">Response</h4>
                            <pre className="bg-slate-200 dark:bg-slate-700 p-3 rounded-md overflow-x-auto text-sm">
                              <code>{`{
  "id": "gen-123abc456def",
  "object": "text.generation",
  "created": 1679825600,
  "model": "text-davinci-003",
  "choices": [
    {
      "text": "The robot picked up the brush with its mechanical fingers...",
      "index": 0,
      "finish_reason": "length"
    }
  ],
  "usage": {
    "prompt_tokens": 10,
    "completion_tokens": 150,
    "total_tokens": 160
  }
}`}</code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Summarize Text</h3>
                      <p className="text-slate-500 dark:text-slate-400 mb-4">
                        Generate a concise summary of a longer text.
                      </p>
                      <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-md">POST</span>
                          <code>/text/summarize</code>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium mb-1">Request Body</h4>
                            <pre className="bg-slate-200 dark:bg-slate-700 p-3 rounded-md overflow-x-auto text-sm">
                              <code>{`{
  "text": "Long text to be summarized...",
  "max_tokens": 100,
  "temperature": 0.5
}`}</code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end pt-4">
                      <Link href="/api-reference/text">
                        <Button>View Full Text API Reference</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="image" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Image Generation API</CardTitle>
                  <CardDescription>Endpoints for generating and manipulating images</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Generate Image</h3>
                      <p className="text-slate-500 dark:text-slate-400 mb-4">
                        Generate an image based on a text prompt.
                      </p>
                      <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-md">POST</span>
                          <code>/image/generate</code>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium mb-1">Request Body</h4>
                            <pre className="bg-slate-200 dark:bg-slate-700 p-3 rounded-md overflow-x-auto text-sm">
                              <code>{`{
  "prompt": "A futuristic city with flying cars and neon lights",
  "size": "1024x1024",
  "style": "realistic",
  "format": "png"
}`}</code>
                            </pre>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium mb-1">Response</h4>
                            <pre className="bg-slate-200 dark:bg-slate-700 p-3 rounded-md overflow-x-auto text-sm">
                              <code>{`{
  "id": "img-123abc456def",
  "object": "image.generation",
  "created": 1679825600,
  "data": [
    {
      "url": "https://api.lastappstanding.com/v1/images/123abc456def.png",
      "b64_json": null
    }
  ]
}`}</code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end pt-4">
                      <Link href="/api-reference/image">
                        <Button>View Full Image API Reference</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="chat" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Chat API</CardTitle>
                  <CardDescription>Endpoints for conversational AI</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Chat Completion</h3>
                      <p className="text-slate-500 dark:text-slate-400 mb-4">
                        Generate a response in a conversational format.
                      </p>
                      <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-md">POST</span>
                          <code>/chat/complete</code>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium mb-1">Request Body</h4>
                            <pre className="bg-slate-200 dark:bg-slate-700 p-3 rounded-md overflow-x-auto text-sm">
                              <code>{`{
  "messages": [
    { "role": "system", "content": "You are a helpful assistant." },
    { "role": "user", "content": "How do I implement a recommendation system?" }
  ],
  "temperature": 0.7,
  "max_tokens": 500
}`}</code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end pt-4">
                      <Link href="/api-reference/chat">
                        <Button>View Full Chat API Reference</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="code" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Code API</CardTitle>
                  <CardDescription>Endpoints for code generation and analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Generate Code</h3>
                      <p className="text-slate-500 dark:text-slate-400 mb-4">
                        Generate code based on a natural language description.
                      </p>
                      <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-md">POST</span>
                          <code>/code/generate</code>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium mb-1">Request Body</h4>
                            <pre className="bg-slate-200 dark:bg-slate-700 p-3 rounded-md overflow-x-auto text-sm">
                              <code>{`{
  "prompt": "Create a React component that displays a list of items with pagination",
  "language": "javascript",
  "comments": true,
  "max_tokens": 500
}`}</code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end pt-4">
                      <Link href="/api-reference/code">
                        <Button>View Full Code API Reference</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* SDK Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Client Libraries</h2>
              <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                Use our official SDKs to integrate with our APIs more easily
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 w-fit">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="mt-4">JavaScript/TypeScript</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 dark:text-slate-400 mb-4">
                  Our JavaScript SDK supports both browser and Node.js environments.
                </p>
                <Link href="/documentation/javascript-sdk">
                  <Button variant="outline" className="w-full">
                    View SDK Docs
                  </Button>
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 w-fit">
                  <Terminal className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="mt-4">Python</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 dark:text-slate-400 mb-4">
                  Our Python SDK provides a simple interface for all our APIs.
                </p>
                <Link href="/documentation/python-sdk">
                  <Button variant="outline" className="w-full">
                    View SDK Docs
                  </Button>
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 w-fit">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="mt-4">Other Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 dark:text-slate-400 mb-4">
                  We also offer SDKs for Java, Go, Ruby, PHP, and more.
                </p>
                <Link href="/documentation/sdks">
                  <Button variant="outline" className="w-full">
                    View All SDKs
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Need Help with the API?</h2>
              <p className="max-w-[900px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our developer support team is ready to assist you with any API questions or issues.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/support">
                <Button variant="secondary" className="px-8">
                  Contact Support
                </Button>
              </Link>
              <Link href="/documentation">
                <Button
                  variant="outline"
                  className="bg-transparent border-white hover:bg-white hover:text-primary px-8"
                >
                  View Documentation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

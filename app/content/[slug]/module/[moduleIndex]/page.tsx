import { subjects } from "@/lib/data"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, BookOpen, ChevronDown } from "lucide-react"
import ReactMarkdown from "react-markdown"
import { Footer } from "@/components/footer"

export default async function FullModulePage({
  params,
}: {
  params: Promise<{ slug: string; moduleIndex: string }>
}) {
  const { slug, moduleIndex } = await params
  const subject = subjects.find((s) => s.slug === slug)

  if (!subject) {
    notFound()
  }

  const moduleIdx = Number.parseInt(moduleIndex)
  const module = subject.roadmap[moduleIdx]

  if (!module) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <Link
            href={`/content/${slug}`}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Voltar para {subject.title}
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 pt-12 flex-1">
        <div className="max-w-4xl mx-auto">
          {/* Module Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary font-bold border border-primary/20">
                {moduleIdx + 1}
              </div>
              <span className="text-sm text-muted-foreground">{module.items.length} materiais de leitura</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{module.title}</h1>
            <p className="text-xl text-muted-foreground">{module.description}</p>
          </div>

          {/* All Lessons Content */}
          <div className="space-y-12">
            {module.items.map((item, itemIndex) => (
              <article key={itemIndex} className="scroll-mt-20" id={item.slug}>
                {/* Lesson Header */}
                <div className="mb-6 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-orange-500/10 text-orange-400 shrink-0">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-foreground mb-2">{item.title}</h2>
                    <p className="text-sm text-muted-foreground">
                      Tópico {itemIndex + 1} de {module.items.length}
                    </p>
                  </div>
                </div>

                {/* Article Content */}
                <div className="prose prose-invert prose-lg max-w-none">
                  <div className="bg-card/40 border border-white/5 rounded-3xl p-8 md:p-12">
                    <ReactMarkdown
                      components={{
                        h1: ({ children }) => <h1 className="text-3xl font-bold mb-6 text-foreground">{children}</h1>,
                        h2: ({ children }) => (
                          <h2 className="text-2xl font-bold mt-8 mb-4 text-foreground">{children}</h2>
                        ),
                        h3: ({ children }) => (
                          <h3 className="text-xl font-bold mt-6 mb-3 text-foreground">{children}</h3>
                        ),
                        p: ({ children }) => <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>,
                        ul: ({ children }) => (
                          <ul className="list-disc list-inside space-y-2 mb-4 text-muted-foreground">{children}</ul>
                        ),
                        ol: ({ children }) => (
                          <ol className="list-decimal list-inside space-y-2 mb-4 text-muted-foreground">{children}</ol>
                        ),
                        li: ({ children }) => <li className="text-muted-foreground">{children}</li>,
                        code: ({ children, className }) => {
                          const isInline = !className
                          if (isInline) {
                            return (
                              <code className="px-2 py-1 rounded bg-primary/10 text-primary text-sm">{children}</code>
                            )
                          }
                          return (
                            <code className="block p-4 rounded-xl bg-black/40 text-green-400 text-sm overflow-x-auto mb-4">
                              {children}
                            </code>
                          )
                        },
                        a: ({ children, href }) => (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            {children}
                          </a>
                        ),
                      }}
                    >
                      {item.content}
                    </ReactMarkdown>
                  </div>
                </div>

                {/* Divider between lessons (except for the last one) */}
                {itemIndex < module.items.length - 1 && (
                  <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-center">
                    <ChevronDown className="h-6 w-6 text-muted-foreground animate-bounce" />
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Bottom Navigation */}
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row gap-4 justify-between">
            <Link
              href={`/content/${slug}`}
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-all duration-300 font-medium"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para o curso
            </Link>

            {subject.roadmap[moduleIdx + 1] && (
              <Link
                href={`/content/${slug}/module/${moduleIdx + 1}`}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-medium"
              >
                Próxima aula
                <ChevronDown className="ml-2 h-4 w-4 rotate-[-90deg]" />
              </Link>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

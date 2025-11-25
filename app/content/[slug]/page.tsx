import { subjects } from "@/lib/data"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, FileText, ChevronRight, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/footer"

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const subject = subjects.find((s) => s.slug === slug)

  if (!subject) {
    notFound()
  }

  const Icon = subject.icon

  const totalLessons = subject.roadmap.reduce((sum, module) => sum + module.items.length, 0)
  const estimatedHours = Math.ceil(totalLessons * 0.5)

  return (
    <div className="min-h-screen pb-20 flex flex-col">
      {/* Hero Section */}
      <div className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-background pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
          >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Voltar para o início
          </Link>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
              <Icon className="h-16 w-16 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/20">
                  {subject.category}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  {totalLessons} lições
                </span>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />~{estimatedHours}h de conteúdo
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{subject.title}</h1>
              <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">{subject.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap Section */}
      <div className="container mx-auto px-4 flex-1">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {subject.roadmap.map((module, moduleIndex) => (
              <div key={moduleIndex} className="relative pl-8 md:pl-0">
                {/* Module Header */}
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8 relative">
                  <div className="hidden md:flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary font-bold border border-primary/20 z-10">
                    {moduleIndex + 1}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                      <span className="md:hidden flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary text-sm border border-primary/20">
                        {moduleIndex + 1}
                      </span>
                      {module.title}
                    </h2>
                    <p className="text-muted-foreground mt-1">{module.description}</p>
                    <p className="text-sm text-muted-foreground/70 mt-2">
                      {module.items.length} {module.items.length === 1 ? "tópico" : "tópicos"}
                    </p>
                  </div>
                </div>

                {/* Connecting Line (Desktop) */}
                {moduleIndex !== subject.roadmap.length - 1 && (
                  <div className="hidden md:block absolute left-6 top-12 bottom-[-48px] w-px bg-gradient-to-b from-primary/50 to-transparent -z-0" />
                )}

                <div className="mb-4 md:pl-16">
                  <Link href={`/content/${slug}/module/${moduleIndex}`}>
                    <Button
                      variant="outline"
                      className="w-full justify-between bg-primary/10 border-primary/30 hover:bg-primary/20 text-primary"
                    >
                      Ver todo o conteúdo desta aula de uma vez
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>

                {/* Lessons List */}
                <div className="grid gap-4 md:pl-16">
                  {module.items.map((item, itemIndex) => (
                    <Link
                      key={itemIndex}
                      href={`/content/${slug}/${item.slug}`}
                      className="group flex items-center gap-4 p-4 rounded-2xl bg-card/40 border border-white/5 hover:bg-card/80 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
                    >
                      <div className="p-3 rounded-xl bg-orange-500/10 text-orange-400 group-hover:scale-110 transition-transform duration-300">
                        <FileText className="h-5 w-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">Material de Leitura</p>
                      </div>

                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="p-2 rounded-full bg-white/5 text-primary">
                          <ChevronRight className="h-4 w-4" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

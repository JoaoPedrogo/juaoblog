import { ContentGrid } from "@/components/content-grid"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-12 max-w-7xl flex-1">
        <div className="mb-12 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Portal de Conteúdos Educacionais</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Explore os materiais de estudo e encontre o conteúdo que você precisa
          </p>
        </div>

        <ContentGrid />
      </main>

      <Footer />
    </div>
  )
}

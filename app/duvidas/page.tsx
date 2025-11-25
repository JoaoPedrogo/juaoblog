import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { QuestionForm } from "@/components/question-form"

export default function DuvidasPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-12 max-w-3xl flex-1">
        <div className="mb-8 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Tire suas Dúvidas</h1>
          <p className="text-muted-foreground text-lg text-pretty">
            Envie suas perguntas e o professor responderá o mais breve possível
          </p>
        </div>

        <QuestionForm />
      </main>

      <Footer />
    </div>
  )
}

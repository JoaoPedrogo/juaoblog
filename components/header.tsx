import Link from "next/link"
import { GraduationCap, MessageCircle } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-xl bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            Portal do Professor
          </span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            href="/duvidas"
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline">Tire suas Dúvidas</span>
          </Link>
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-purple-400 border-2 border-background" />
        </nav>
      </div>
    </header>
  )
}

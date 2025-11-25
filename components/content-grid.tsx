'use client'

import { useState } from 'react'
import Link from 'next/link'
import { subjects } from '@/lib/data'
import { ArrowRight, PlayCircle, Clock, Search } from 'lucide-react'

export function ContentGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos')
  const [searchQuery, setSearchQuery] = useState('')

  // Extrair categorias únicas
  const categories = ['Todos', ...Array.from(new Set(subjects.map(s => s.category)))]

  // Filtrar conteúdos
  const filteredSubjects = subjects.filter(subject => {
    const matchesCategory = selectedCategory === 'Todos' || subject.category === selectedCategory
    const matchesSearch = subject.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         subject.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-8">
      {/* Search and Filter Section */}
      <div className="space-y-6">
        <div className="relative max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="O que você quer aprender hoje?"
            className="w-full h-14 pl-6 pr-4 rounded-2xl bg-white/5 border border-white/10 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 focus:outline-none text-lg placeholder:text-muted-foreground/50 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-105'
                  : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubjects.map((subject) => {
          const Icon = subject.icon
          const totalLessons = subject.roadmap.reduce((acc, module) => acc + module.items.length, 0)
          
          return (
            <Link 
              key={subject.id} 
              href={`/content/${subject.slug}`}
              className="group relative flex flex-col glass glass-hover rounded-3xl p-6 overflow-hidden"
            >
              {/* Decorative gradient blob */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all duration-500" />

              <div className="relative z-10 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-primary group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-8 w-8" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-muted-foreground">
                    {subject.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {subject.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-6">
                  {subject.description}
                </p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-auto">
                  <div className="flex items-center gap-1">
                    <PlayCircle className="h-3.5 w-3.5" />
                    <span>{totalLessons} aulas</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>~{totalLessons * 15} min</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-6 border-t border-white/10 flex items-center justify-between text-sm font-medium">
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Ver conteúdo
                </span>
                <ArrowRight className="h-4 w-4 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-primary" />
              </div>
            </Link>
          )
        })}
      </div>

      {filteredSubjects.length === 0 && (
        <div className="text-center py-20">
          <div className="inline-flex p-4 rounded-full bg-white/5 mb-4">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-medium text-foreground">Nenhum conteúdo encontrado</h3>
          <p className="text-muted-foreground mt-2">Tente buscar por outro termo ou categoria.</p>
        </div>
      )}
    </div>
  )
}

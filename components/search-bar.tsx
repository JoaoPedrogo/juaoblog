'use client'

import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

export function SearchBar() {
  const [search, setSearch] = useState('')

  return (
    <div className="mb-12 max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Pesquisar conteúdos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-12 h-14 text-lg bg-card border-border"
        />
      </div>
    </div>
  )
}

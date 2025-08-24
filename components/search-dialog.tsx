"use client"

import { useState, useEffect } from "react"
import { Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { searchSuggestions } from "@/lib/api"

interface SearchSuggestion {
  type: "wallpaper" | "category"
  id: string
  title: string
  thumbnail: string
}

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("")
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (query.trim()) {
        setIsLoading(true)
        try {
          const result = await searchSuggestions(query)
          setSuggestions(result.suggestions || [])
        } catch (error) {
          console.error("Search failed:", error)
          setSuggestions([])
        } finally {
          setIsLoading(false)
        }
      } else {
        setSuggestions([])
      }
    }, 300)

    return () => clearTimeout(searchTimeout)
  }, [query])

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    if (suggestion.type === "category") {
      // Scroll to categories section and filter
      const element = document.getElementById("categories")
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      // For wallpapers, scroll to featured section
      const element = document.getElementById("featured")
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
    onOpenChange(false)
    setQuery("")
  }

  const clearSearch = () => {
    setQuery("")
    setSuggestions([])
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0">
        <div className="flex flex-col">
          {/* Search Input */}
          <div className="flex items-center gap-3 p-4 border-b">
            <Search className="h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search wallpapers, categories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border-0 shadow-none focus-visible:ring-0 text-base"
              autoFocus
            />
            {query && (
              <Button variant="ghost" size="icon" onClick={clearSearch}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Search Results */}
          <div className="max-h-96 overflow-y-auto">
            {isLoading && <div className="p-4 text-center text-muted-foreground">Searching...</div>}

            {!isLoading && query && suggestions.length === 0 && (
              <div className="p-4 text-center text-muted-foreground">No results found for "{query}"</div>
            )}

            {!isLoading && suggestions.length > 0 && (
              <div className="p-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={`${suggestion.type}-${suggestion.id}`}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors text-left"
                  >
                    <img
                      src={suggestion.thumbnail || "/placeholder.svg"}
                      alt={suggestion.title}
                      className="w-12 h-12 rounded-md object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{suggestion.title}</p>
                      <p className="text-sm text-muted-foreground capitalize">{suggestion.type}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {!query && (
              <div className="p-4 text-center text-muted-foreground">
                <Search className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Start typing to search wallpapers and categories</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

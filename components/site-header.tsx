"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Search } from "lucide-react"
import { AuthDialog } from "@/components/auth-dialog"
import { UploadDialog } from "@/components/upload-dialog"
import { SearchDialog } from "@/components/search-dialog"

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false) // Close mobile menu after navigation
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <h1
                className="text-2xl font-black font-[family-name:var(--font-heading)] text-foreground cursor-pointer"
                onClick={() => scrollToSection("hero")}
              >
                WallpaperHub
              </h1>

              <nav className="hidden md:flex items-center space-x-6">
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("categories")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Categories
                </button>
                <button
                  onClick={() => scrollToSection("featured")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Featured
                </button>
                <button
                  onClick={() => scrollToSection("creator")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  About
                </button>
              </nav>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)}>
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="outline" onClick={() => setIsAuthOpen(true)}>
                Sign In
              </Button>
              <Button onClick={() => setIsUploadOpen(true)}>Upload</Button>
            </div>

            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden border-t border-border py-4">
              <nav className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-foreground hover:text-primary transition-colors text-left"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("categories")}
                  className="text-foreground hover:text-primary transition-colors text-left"
                >
                  Categories
                </button>
                <button
                  onClick={() => scrollToSection("featured")}
                  className="text-foreground hover:text-primary transition-colors text-left"
                >
                  Featured
                </button>
                <button
                  onClick={() => scrollToSection("creator")}
                  className="text-foreground hover:text-primary transition-colors text-left"
                >
                  About
                </button>
                <div className="flex flex-col space-y-2 pt-4 border-t border-border">
                  <Button variant="ghost" className="w-full justify-start" onClick={() => setIsSearchOpen(true)}>
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" onClick={() => setIsAuthOpen(true)}>
                    Sign In
                  </Button>
                  <Button className="w-full" onClick={() => setIsUploadOpen(true)}>
                    Upload
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      <AuthDialog open={isAuthOpen} onOpenChange={setIsAuthOpen} />
      <UploadDialog open={isUploadOpen} onOpenChange={setIsUploadOpen} />
      <SearchDialog open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  )
}

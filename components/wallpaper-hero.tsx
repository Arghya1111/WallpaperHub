"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Download } from "lucide-react"

const heroWallpapers = [
  {
    id: 1,
    title: "Mountain Sunrise",
    url: "/mountain-sunrise-landscape.png",
    category: "Nature",
  },
  {
    id: 2,
    title: "Abstract Waves",
    url: "/abstract-colorful-waves.png",
    category: "Abstract",
  },
  {
    id: 3,
    title: "Minimal Geometry",
    url: "/minimal-geometric-shapes.png",
    category: "Minimalism",
  },
]

export function WallpaperHero() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroWallpapers.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % heroWallpapers.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + heroWallpapers.length) % heroWallpapers.length)
  }

  return (
    <div className="relative h-[70vh] overflow-hidden rounded-lg">
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />

      {heroWallpapers.map((wallpaper, index) => (
        <div
          key={wallpaper.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={wallpaper.url || "/placeholder.svg"} alt={wallpaper.title} className="w-full h-full object-cover" />
        </div>
      ))}

      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="text-center text-white space-y-6">
          <h1 className="text-5xl md:text-7xl font-black font-[family-name:var(--font-heading)]">Premium Wallpapers</h1>
          <p className="text-xl md:text-2xl font-medium max-w-2xl mx-auto">
            Discover stunning high-quality wallpapers for all your devices
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Download className="mr-2 h-5 w-5" />
            Browse Collection
          </Button>
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 text-white hover:bg-white/20"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 text-white hover:bg-white/20"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {heroWallpapers.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? "bg-white" : "bg-white/50"}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}

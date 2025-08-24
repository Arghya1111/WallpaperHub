"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Heart, Eye } from "lucide-react"
import { WallpaperModal } from "./wallpaper-modal"

const featuredWallpapers = [
  {
    id: 1,
    title: "Ocean Waves",
    url: "/ocean-waves-sunset.png",
    category: "Nature",
    downloads: 1250,
    likes: 89,
  },
  {
    id: 2,
    title: "Neon City",
    url: "/neon-cyberpunk-city.png",
    category: "Abstract",
    downloads: 980,
    likes: 156,
  },
  {
    id: 3,
    title: "Mountain Peak",
    url: "/snow-mountain-peak.png",
    category: "Nature",
    downloads: 2100,
    likes: 203,
  },
  {
    id: 4,
    title: "Geometric Pattern",
    url: "/geometric-pattern-minimal.png",
    category: "Minimalism",
    downloads: 750,
    likes: 67,
  },
  {
    id: 5,
    title: "Forest Path",
    url: "/forest-path-sunlight.png",
    category: "Nature",
    downloads: 1680,
    likes: 134,
  },
  {
    id: 6,
    title: "Abstract Flow",
    url: "/abstract-fluid-flow.png",
    category: "Abstract",
    downloads: 890,
    likes: 98,
  },
]

export function WallpaperGrid() {
  const [selectedWallpaper, setSelectedWallpaper] = useState<(typeof featuredWallpapers)[0] | null>(null)

  return (
    <>
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black font-[family-name:var(--font-heading)] text-foreground mb-4">
              Featured Wallpapers
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hand-picked selection of our most popular and stunning wallpapers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredWallpapers.map((wallpaper) => (
              <Card
                key={wallpaper.id}
                className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={wallpaper.url || "/placeholder.svg"}
                      alt={wallpaper.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                      onClick={() => setSelectedWallpaper(wallpaper)}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-white/90 hover:bg-white text-foreground"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedWallpaper(wallpaper)
                        }}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <h3 className="text-white font-semibold text-lg mb-1">{wallpaper.title}</h3>
                      <div className="flex items-center justify-between text-white/80 text-sm">
                        <span className="bg-primary/80 px-2 py-1 rounded-full text-xs">{wallpaper.category}</span>
                        <div className="flex items-center space-x-3">
                          <span className="flex items-center">
                            <Download className="h-3 w-3 mr-1" />
                            {wallpaper.downloads}
                          </span>
                          <span className="flex items-center">
                            <Heart className="h-3 w-3 mr-1" />
                            {wallpaper.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <WallpaperModal wallpaper={selectedWallpaper} onClose={() => setSelectedWallpaper(null)} />
    </>
  )
}

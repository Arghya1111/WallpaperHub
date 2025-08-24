"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Play, Download, Heart } from "lucide-react"

const videoWallpapers = [
  {
    id: 1,
    title: "Forest Rain",
    category: "Nature",
    duration: "2:30",
    views: "12.5K",
    likes: 892,
    videoUrl: "/placeholder.mp4?height=400&width=600&query=forest rain nature",
    thumbnail: "/forest-rain-thumbnail.png",
  },
  {
    id: 2,
    title: "Neon Cyberpunk",
    category: "Abstract",
    duration: "1:45",
    views: "8.2K",
    likes: 654,
    videoUrl: "/placeholder.mp4?height=400&width=600&query=neon cyberpunk abstract",
    thumbnail: "/neon-cyberpunk-thumbnail.png",
  },
  {
    id: 3,
    title: "Space Galaxy",
    category: "Space",
    duration: "3:15",
    views: "15.7K",
    likes: 1203,
    videoUrl: "/placeholder.mp4?height=400&width=600&query=space galaxy stars",
    thumbnail: "/space-galaxy-thumbnail.png",
  },
  {
    id: 4,
    title: "Underwater Coral",
    category: "Nature",
    duration: "2:00",
    views: "9.8K",
    likes: 743,
    videoUrl: "/placeholder.mp4?height=400&width=600&query=underwater coral reef",
    thumbnail: "/underwater-coral-thumbnail.png",
  },
  {
    id: 5,
    title: "Aurora Borealis",
    category: "Nature",
    duration: "4:20",
    views: "22.1K",
    likes: 1876,
    videoUrl: "/placeholder.mp4?height=400&width=600&query=aurora borealis northern lights",
    thumbnail: "/aurora-borealis-thumbnail.png",
  },
]

export function VideoSlider() {
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null)

  const handleVideoDownload = async (video: (typeof videoWallpapers)[0]) => {
    try {
      console.log(`[v0] Downloading video: ${video.title}`)

      // Create a temporary link to trigger download
      const link = document.createElement("a")
      link.href = video.videoUrl
      link.download = `${video.title.toLowerCase().replace(/\s+/g, "-")}.mp4`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // You could also call an API to track downloads
      // await fetch(`/api/videos/${video.id}/download`, { method: 'POST' })
    } catch (error) {
      console.error("[v0] Download failed:", error)
    }
  }

  const handleLikeToggle = (videoId: number) => {
    console.log(`[v0] Toggling like for video: ${videoId}`)
    // This would typically update the like count in your state/database
  }

  return (
    <section className="py-16 px-4" id="videos">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 font-serif">Video Wallpapers</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bring your desktop to life with stunning animated wallpapers
          </p>
        </div>

        <Carousel className="w-full">
          <CarouselContent className="-ml-2 md:-ml-4">
            {videoWallpapers.map((video) => (
              <CarouselItem key={video.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card
                  className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                  onMouseEnter={() => setHoveredVideo(video.id)}
                  onMouseLeave={() => setHoveredVideo(null)}
                >
                  <CardContent className="p-0 relative">
                    {/* Video/Thumbnail */}
                    <div className="relative aspect-video overflow-hidden">
                      {hoveredVideo === video.id ? (
                        <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
                          <source src={video.videoUrl} type="video/mp4" />
                        </video>
                      ) : (
                        <img
                          src={video.thumbnail || "/placeholder.svg"}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}

                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/90 rounded-full p-3">
                          <Play className="w-6 h-6 text-gray-800 fill-current" />
                        </div>
                      </div>

                      {/* Duration Badge */}
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {video.duration}
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-2 left-2 bg-cyan-500 text-white text-xs px-2 py-1 rounded">
                        {video.category}
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-cyan-600 transition-colors">
                        {video.title}
                      </h3>

                      <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                        <span>{video.views} views</span>
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          <span>{video.likes}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1 bg-cyan-500 hover:bg-cyan-600"
                          onClick={() => handleVideoDownload(video)}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="px-3 bg-transparent"
                          onClick={() => handleLikeToggle(video.id)}
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>
    </section>
  )
}

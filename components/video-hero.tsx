"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

const heroVideos = [
  {
    id: 1,
    title: "Ocean Waves",
    description: "Relaxing ocean waves in 4K",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail: "/ocean-waves-thumbnail.png",
  },
  {
    id: 2,
    title: "Mountain Sunrise",
    description: "Beautiful mountain sunrise timelapse",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnail: "/placeholder-v6atm.png",
  },
  {
    id: 3,
    title: "City Lights",
    description: "Urban cityscape at night",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail: "/city-lights-thumbnail.png",
  },
]

export function VideoHero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroVideos.length)
    }, 8000)

    return () => clearInterval(interval)
  }, [isAutoPlay])

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(console.error)
      } else {
        videoRef.current.pause()
      }
    }
  }, [isPlaying, currentIndex])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + heroVideos.length) % heroVideos.length)
    setIsAutoPlay(false)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % heroVideos.length)
    setIsAutoPlay(false)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const currentVideo = heroVideos[currentIndex]

  return (
    <section className="relative h-[50vh] md:h-[70vh] overflow-hidden bg-black">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          key={currentVideo.id}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={currentVideo.thumbnail}
          onLoadedData={() => {
            if (isPlaying && videoRef.current) {
              videoRef.current.play().catch(console.error)
            }
          }}
        >
          <source src={currentVideo.videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
        <div className="max-w-4xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 font-serif leading-tight">
            {currentVideo.title}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 font-light px-2">{currentVideo.description}</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white w-full sm:w-auto">
              Download Video
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black bg-transparent w-full sm:w-auto"
              onClick={togglePlayPause}
            >
              {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isPlaying ? "Pause" : "Play"}
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 h-10 w-10 md:h-12 md:w-12"
        onClick={goToPrevious}
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 h-10 w-10 md:h-12 md:w-12"
        onClick={goToNext}
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroVideos.map((_, index) => (
          <button
            key={index}
            className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all ${index === currentIndex ? "bg-white" : "bg-white/50"}`}
            onClick={() => {
              setCurrentIndex(index)
              setIsAutoPlay(false)
            }}
          />
        ))}
      </div>
    </section>
  )
}

"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Download, Heart, Share2, X } from "lucide-react"
import { downloadWallpaper } from "@/lib/api"
import { useState } from "react"

interface WallpaperModalProps {
  wallpaper: {
    id: number
    title: string
    url: string
    category: string
    downloads: number
    likes: number
  } | null
  onClose: () => void
}

export function WallpaperModal({ wallpaper, onClose }: WallpaperModalProps) {
  const [isDownloading, setIsDownloading] = useState(false)

  if (!wallpaper) return null

  const handleDownload = async () => {
    if (!wallpaper) return

    setIsDownloading(true)
    try {
      // Call the API to increment download count and get download URL
      const response = await downloadWallpaper(wallpaper.id.toString())

      // Create a temporary link element to trigger download
      const link = document.createElement("a")
      link.href = response.downloadUrl || wallpaper.url
      link.download = `${wallpaper.title.replace(/\s+/g, "-").toLowerCase()}.jpg`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // Update the download count in the UI
      wallpaper.downloads = response.downloads
    } catch (error) {
      console.error("Download failed:", error)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <Dialog open={!!wallpaper} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full p-0 overflow-hidden">
        <div className="relative">
          <img
            src={wallpaper.url || "/placeholder.svg"}
            alt={wallpaper.title}
            className="w-full h-[60vh] object-cover"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-2xl font-bold font-[family-name:var(--font-heading)]">
              {wallpaper.title}
            </DialogTitle>
            <p className="text-muted-foreground">Category: {wallpaper.category}</p>
          </DialogHeader>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span className="flex items-center">
                <Download className="h-4 w-4 mr-1" />
                {wallpaper.downloads} downloads
              </span>
              <span className="flex items-center">
                <Heart className="h-4 w-4 mr-1" />
                {wallpaper.likes} likes
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Heart className="h-4 w-4 mr-2" />
                Like
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button onClick={handleDownload} className="bg-primary hover:bg-primary/90" disabled={isDownloading}>
                <Download className="h-4 w-4 mr-2" />
                {isDownloading ? "Downloading..." : "Download HD"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

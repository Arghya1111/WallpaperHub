export interface Wallpaper {
  id: string
  title: string
  description: string
  imageUrl: string
  thumbnailUrl: string
  category: string
  tags: string[]
  resolution: string
  fileSize: string
  downloads: number
  uploadDate: string
  featured: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  imageUrl: string
  wallpaperCount: number
}

export interface SearchParams {
  query?: string
  category?: string
  resolution?: string
  sortBy?: "newest" | "popular" | "downloads"
  page?: number
  limit?: number
}

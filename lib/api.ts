import type { Wallpaper, Category, SearchParams } from "./types"

const API_BASE = "/api"

export async function fetchWallpapers(params: SearchParams = {}) {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, value.toString())
    }
  })

  const response = await fetch(`${API_BASE}/wallpapers?${searchParams}`)
  if (!response.ok) {
    throw new Error("Failed to fetch wallpapers")
  }

  return response.json()
}

export async function fetchWallpaper(id: string): Promise<Wallpaper> {
  const response = await fetch(`${API_BASE}/wallpapers/${id}`)
  if (!response.ok) {
    throw new Error("Failed to fetch wallpaper")
  }

  return response.json()
}

export async function downloadWallpaper(id: string) {
  const response = await fetch(`${API_BASE}/wallpapers/${id}/download`, {
    method: "POST",
  })
  if (!response.ok) {
    throw new Error("Failed to download wallpaper")
  }

  return response.json()
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${API_BASE}/categories`)
  if (!response.ok) {
    throw new Error("Failed to fetch categories")
  }

  return response.json()
}

export async function fetchFeaturedWallpapers(): Promise<Wallpaper[]> {
  const response = await fetch(`${API_BASE}/wallpapers/featured`)
  if (!response.ok) {
    throw new Error("Failed to fetch featured wallpapers")
  }

  return response.json()
}

export async function searchSuggestions(query: string) {
  const response = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`)
  if (!response.ok) {
    throw new Error("Failed to fetch search suggestions")
  }

  return response.json()
}

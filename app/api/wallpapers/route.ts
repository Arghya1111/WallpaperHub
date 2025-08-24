import { type NextRequest, NextResponse } from "next/server"
import { wallpapers } from "@/lib/wallpaper-data"
import type { SearchParams } from "@/lib/types"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const params: SearchParams = {
    query: searchParams.get("query") || undefined,
    category: searchParams.get("category") || undefined,
    resolution: searchParams.get("resolution") || undefined,
    sortBy: (searchParams.get("sortBy") as "newest" | "popular" | "downloads") || "newest",
    page: Number.parseInt(searchParams.get("page") || "1"),
    limit: Number.parseInt(searchParams.get("limit") || "12"),
  }

  let filteredWallpapers = [...wallpapers]

  // Filter by search query
  if (params.query) {
    const query = params.query.toLowerCase()
    filteredWallpapers = filteredWallpapers.filter(
      (wallpaper) =>
        wallpaper.title.toLowerCase().includes(query) ||
        wallpaper.description.toLowerCase().includes(query) ||
        wallpaper.tags.some((tag) => tag.toLowerCase().includes(query)),
    )
  }

  // Filter by category
  if (params.category) {
    filteredWallpapers = filteredWallpapers.filter((wallpaper) => wallpaper.category === params.category)
  }

  // Filter by resolution
  if (params.resolution) {
    filteredWallpapers = filteredWallpapers.filter((wallpaper) => wallpaper.resolution === params.resolution)
  }

  // Sort wallpapers
  switch (params.sortBy) {
    case "popular":
      filteredWallpapers.sort((a, b) => b.downloads - a.downloads)
      break
    case "downloads":
      filteredWallpapers.sort((a, b) => b.downloads - a.downloads)
      break
    case "newest":
    default:
      filteredWallpapers.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime())
      break
  }

  // Pagination
  const startIndex = ((params.page || 1) - 1) * (params.limit || 12)
  const endIndex = startIndex + (params.limit || 12)
  const paginatedWallpapers = filteredWallpapers.slice(startIndex, endIndex)

  return NextResponse.json({
    wallpapers: paginatedWallpapers,
    total: filteredWallpapers.length,
    page: params.page || 1,
    limit: params.limit || 12,
    totalPages: Math.ceil(filteredWallpapers.length / (params.limit || 12)),
  })
}

import { type NextRequest, NextResponse } from "next/server"
import { wallpapers, categories } from "@/lib/wallpaper-data"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")?.toLowerCase()

  if (!query) {
    return NextResponse.json({ suggestions: [] })
  }

  // Search in wallpaper titles, descriptions, and tags
  const wallpaperSuggestions = wallpapers
    .filter(
      (wallpaper) =>
        wallpaper.title.toLowerCase().includes(query) ||
        wallpaper.description.toLowerCase().includes(query) ||
        wallpaper.tags.some((tag) => tag.toLowerCase().includes(query)),
    )
    .slice(0, 5)
    .map((wallpaper) => ({
      type: "wallpaper",
      id: wallpaper.id,
      title: wallpaper.title,
      thumbnail: wallpaper.thumbnailUrl,
    }))

  // Search in categories
  const categorySuggestions = categories
    .filter(
      (category) => category.name.toLowerCase().includes(query) || category.description.toLowerCase().includes(query),
    )
    .slice(0, 3)
    .map((category) => ({
      type: "category",
      id: category.id,
      title: category.name,
      thumbnail: category.imageUrl,
    }))

  const suggestions = [...categorySuggestions, ...wallpaperSuggestions]

  return NextResponse.json({ suggestions })
}

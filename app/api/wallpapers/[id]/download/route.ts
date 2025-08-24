import { type NextRequest, NextResponse } from "next/server"
import { wallpapers } from "@/lib/wallpaper-data"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const wallpaper = wallpapers.find((w) => w.id === params.id)

  if (!wallpaper) {
    return NextResponse.json({ error: "Wallpaper not found" }, { status: 404 })
  }

  wallpaper.downloads += 1

  return NextResponse.json({
    success: true,
    downloadUrl: wallpaper.imageUrl,
    downloads: wallpaper.downloads,
  })
}

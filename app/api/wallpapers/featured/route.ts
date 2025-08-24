import { NextResponse } from "next/server"
import { wallpapers } from "@/lib/wallpaper-data"

export async function GET() {
  const featuredWallpapers = wallpapers.filter((wallpaper) => wallpaper.featured)

  return NextResponse.json(featuredWallpapers)
}

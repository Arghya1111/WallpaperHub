import { type NextRequest, NextResponse } from "next/server"
import { wallpapers } from "@/lib/wallpaper-data"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const wallpaper = wallpapers.find((w) => w.id === params.id)

  if (!wallpaper) {
    return NextResponse.json({ error: "Wallpaper not found" }, { status: 404 })
  }

  return NextResponse.json(wallpaper)
}

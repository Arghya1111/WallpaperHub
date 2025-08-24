import { NextResponse } from "next/server"
import { categories } from "@/lib/wallpaper-data"

export async function GET() {
  return NextResponse.json(categories)
}

import { SiteHeader } from "@/components/site-header"
import { VideoHero } from "@/components/video-hero"
import { CategoryGrid } from "@/components/category-grid"
import { WallpaperGrid } from "@/components/wallpaper-grid"
import { VideoSlider } from "@/components/video-slider"
import { CreatorSpotlight } from "@/components/creator-spotlight"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main>
        <div id="hero">
          <VideoHero />
        </div>

        <CategoryGrid />

        <div id="featured">
          <WallpaperGrid />
        </div>

        <VideoSlider />

        <div id="creator">
          <CreatorSpotlight />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

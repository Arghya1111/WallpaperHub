"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Code2 } from "lucide-react"

export function CreatorSpotlight() {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="mb-6 md:mb-8">
          <Badge variant="secondary" className="mb-3 md:mb-4">
            Meet the Creator
          </Badge>
          <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-3 md:mb-4">
            Crafted with Passion
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto px-2">
            Every wallpaper on this platform is carefully curated to bring beauty and inspiration to your digital world.
          </p>
        </div>

        <Card className="max-w-sm md:max-w-md mx-auto bg-card/50 backdrop-blur-sm border-border/50 shadow-lg">
          <CardContent className="p-6 md:p-8">
            <div className="relative mb-4 md:mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-xl"></div>
              <Avatar className="w-20 h-20 md:w-24 md:h-24 mx-auto relative border-4 border-background shadow-lg">
                <AvatarImage src="/owner-arghyajyoti.png" alt="Arghyajyoti Ghosh" className="object-cover" />
                <AvatarFallback className="text-xl md:text-2xl font-bold bg-gradient-to-br from-primary to-accent text-primary-foreground">
                  AG
                </AvatarFallback>
              </Avatar>
            </div>

            <div className="space-y-2 md:space-y-3">
              <h3 className="text-lg md:text-xl font-bold font-[family-name:var(--font-heading)] text-foreground">
                Arghyajyoti Ghosh
              </h3>

              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <GraduationCap className="w-4 h-4" />
                <span className="text-xs md:text-sm">IIT Kharagpur</span>
              </div>

              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Code2 className="w-4 h-4" />
                <span className="text-xs md:text-sm">Full Stack Developer</span>
              </div>

              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-3 md:mt-4 px-2 md:px-0">
                Passionate about creating beautiful digital experiences and sharing high-quality visual content with the
                world. Building this platform to make stunning wallpapers accessible to everyone.
              </p>

              <div className="flex flex-wrap gap-1.5 md:gap-2 justify-center mt-3 md:mt-4">
                <Badge variant="outline" className="text-xs">
                  React
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Next.js
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Design
                </Badge>
                <Badge variant="outline" className="text-xs">
                  UI/UX
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

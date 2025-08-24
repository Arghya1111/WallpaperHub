"use client"

import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    name: "Nature",
    count: 1250,
    image: "/forest-landscape.png",
    description: "Breathtaking landscapes and natural beauty",
  },
  {
    name: "Abstract",
    count: 890,
    image: "/abstract-colorful-explosion.png",
    description: "Creative and artistic abstract designs",
  },
  {
    name: "Minimalism",
    count: 650,
    image: "/minimal-clean-design.png",
    description: "Clean and simple aesthetic designs",
  },
  {
    name: "Space",
    count: 420,
    image: "/space-galaxy-stars.png",
    description: "Cosmic wonders and celestial beauty",
  },
  {
    name: "Architecture",
    count: 380,
    image: "/modern-architecture-building.png",
    description: "Stunning architectural photography",
  },
  {
    name: "Animals",
    count: 720,
    image: "/wildlife-nature.png",
    description: "Beautiful wildlife and animal photography",
  },
]

export function CategoryGrid() {
  const handleCategoryClick = (categoryName: string) => {
    // Scroll to featured section and filter by category
    const featuredSection = document.getElementById("featured")
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: "smooth" })
    }

    // Trigger category filter (this would integrate with your wallpaper grid state)
    console.log(`[v0] Filtering by category: ${categoryName}`)

    // You can dispatch an event or use a global state management solution
    window.dispatchEvent(new CustomEvent("filterByCategory", { detail: categoryName }))
  }

  return (
    <section className="py-16 px-4" id="categories">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-[family-name:var(--font-heading)] text-foreground mb-4">
            Browse Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of high-quality wallpapers organized by theme
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              onClick={() => handleCategoryClick(category.name)} // Added click handler
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] mb-1">{category.name}</h3>
                    <p className="text-sm opacity-90 mb-2">{category.description}</p>
                    <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{category.count} wallpapers</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

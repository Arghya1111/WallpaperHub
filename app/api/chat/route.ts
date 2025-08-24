import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Simple rule-based responses for wallpaper assistance
    const response = generateResponse(message.toLowerCase())

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

function generateResponse(message: string): string {
  // Wallpaper categories
  if (message.includes("nature") || message.includes("landscape")) {
    return "I'd recommend checking out our Nature category! We have stunning landscapes, mountains, forests, and ocean views. You can find them in the categories section or search for 'nature wallpapers'."
  }

  if (message.includes("abstract") || message.includes("art")) {
    return "Our Abstract category has amazing artistic wallpapers with vibrant colors and unique patterns. Perfect for a modern, creative look!"
  }

  if (message.includes("space") || message.includes("galaxy") || message.includes("stars")) {
    return "Explore our Space category for breathtaking galaxy, nebula, and cosmic wallpapers. Great for astronomy lovers!"
  }

  if (message.includes("city") || message.includes("urban") || message.includes("architecture")) {
    return "Check out our Urban category for stunning cityscapes, architecture, and street photography wallpapers."
  }

  if (message.includes("animal") || message.includes("wildlife")) {
    return "Our Wildlife category features beautiful animal photography and nature scenes. Perfect for animal lovers!"
  }

  // Download and technical questions
  if (message.includes("download") || message.includes("save")) {
    return "To download a wallpaper, simply click on any image to open it in full view, then click the download button. All wallpapers are free and available in high resolution!"
  }

  if (message.includes("resolution") || message.includes("size") || message.includes("quality")) {
    return "All our wallpapers are available in multiple resolutions including 1920x1080, 2560x1440, and 4K (3840x2160). The download will automatically provide the best quality for your screen."
  }

  if (message.includes("mobile") || message.includes("phone")) {
    return "Yes! Our wallpapers work great on mobile devices. We have portrait-oriented wallpapers specifically optimized for phones and tablets."
  }

  // Upload and contribution
  if (message.includes("upload") || message.includes("submit") || message.includes("contribute")) {
    return "You can upload your own wallpapers by clicking the 'Upload' button in the header. Make sure your images are high quality and follow our community guidelines."
  }

  // Search and browsing
  if (message.includes("search") || message.includes("find")) {
    return "You can search for wallpapers using the search bar in the header, browse by categories, or check out our featured wallpapers on the homepage. What type of wallpaper are you looking for?"
  }

  if (message.includes("popular") || message.includes("trending") || message.includes("best")) {
    return "Check out our featured wallpapers section on the homepage for the most popular and trending wallpapers. These are updated regularly based on downloads and user favorites."
  }

  // Account and features
  if (message.includes("account") || message.includes("sign in") || message.includes("login")) {
    return "You can sign in or create an account using the 'Sign In' button in the header. This allows you to upload wallpapers, save favorites, and track your downloads."
  }

  // General help
  if (message.includes("help") || message.includes("how") || message.includes("?")) {
    return "I'm here to help! You can browse wallpapers by category, search for specific types, download in multiple resolutions, and even upload your own. What would you like to know more about?"
  }

  // Greetings
  if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
    return "Hello! I'm here to help you find the perfect wallpapers. You can browse our categories like Nature, Abstract, Space, Urban, and Wildlife, or tell me what you're looking for!"
  }

  if (message.includes("thank") || message.includes("thanks")) {
    return "You're welcome! Feel free to ask if you need help finding specific wallpapers or have any questions about downloading or uploading."
  }

  // Default response
  return "I can help you find wallpapers, explain how to download them, or answer questions about our categories and features. Try asking about specific types like 'nature wallpapers' or 'how to download'!"
}

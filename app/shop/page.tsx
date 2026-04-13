"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ArrowLeft, 
  Search, 
  Heart, 
  Plus, 
  ShoppingBag, 
  Palette,
  Check,
  X,
  Star,
  Zap,
  Flame,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart, type Product } from "@/features/cart/cart-context"
import { useTheme } from "@/features/theme/theme-context"
import { ThemeMenu } from "@/features/theme/theme-menu"
import { CartSheet } from "@/features/cart/cart-sheet"

const allProducts: Product[] = [
  { id: 1, name: "Tanjiro Patch", price: 299, image: "/images/products-showcase.png", category: "parches", badge: "BESTSELLER", description: "Parche bordado de Tanjiro Kamado del anime Demon Slayer. Perfecto para tu mochila o chaqueta. Material de alta calidad con acabados vibrantes.", anime: "Demon Slayer", sizes: ["3x3", "4x4", "5x5"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Rojo", hex: "#dc2626" }] },
  { id: 2, name: "Nezuko Patch", price: 299, image: "/images/products-showcase.png", category: "parches", badge: "NEW", description: "Parche bordado de Nezuko Kamado con su típico bambú. Alta calidad y colores vibrantes que capturan su esencia.", anime: "Demon Slayer", sizes: ["3x3", "4x4", "5x5"], colors: [{ name: "Rosa", hex: "#ec4899" }, { name: "Negro", hex: "#1a1a1a" }] },
  { id: 3, name: "Zenitsu Thunder", price: 349, image: "/images/products-showcase.png", category: "parches", description: "Parche del Rayo Zenitsu en modo Thunder. Un must para fans del anime.", anime: "Demon Slayer", sizes: ["3x3", "4x4", "5x5"], colors: [{ name: "Amarillo", hex: "#eab308" }, { name: "Negro", hex: "#1a1a1a" }] },
  { id: 4, name: "Inosuke Boar", price: 349, image: "/images/products-showcase.png", category: "parches", description: "Parche de Inosuke con su máscara de jabalí. ¡Alma salvaje!", anime: "Demon Slayer", sizes: ["3x3", "4x4", "5x5"], colors: [{ name: "Verde", hex: "#22c55e" }, { name: "Negro", hex: "#1a1a1a" }] },
  { id: 5, name: "Muzan Patch", price: 399, image: "/images/products-showcase.png", category: "parches", badge: "LIMITED", description: "Parche del temible Muzan Kibutsuji. Edición limitada para coleccionistas.", anime: "Demon Slayer", sizes: ["4x4", "5x5"], colors: [{ name: "Púrpura", hex: "#7c3aed" }, { name: "Negro", hex: "#1a1a1a" }] },
  { id: 6, name: "Rengoku Fire", price: 399, image: "/images/products-showcase.png", category: "parches", description: "Parche del Pilar de la Llama Rengoku. El más kuat.", anime: "Demon Slayer", sizes: ["3x3", "4x4", "5x5"], colors: [{ name: "Rojo", hex: "#dc2626" }, { name: "Dorado", hex: "#fbbf24" }] },
  { id: 7, name: "Shinobu Butterfly", price: 349, image: "/images/products-showcase.png", category: "parches", description: "Parche de Shinobu Kochou con su estilo de mariposa.", anime: "Demon Slayer", sizes: ["3x3", "4x4", "5x5"], colors: [{ name: "Morado", hex: "#a855f7" }, { name: "Rosa", hex: "#ec4899" }] },
  { id: 8, name: "Tomiooka Tsugumi", price: 299, image: "/images/products-showcase.png", category: "parches", description: "Parche de Tsugumi de JJK. Técnicas de maldición garantizadas.", anime: "Jujutsu Kaisen", sizes: ["3x3", "4x4", "5x5"], colors: [{ name: "Azul", hex: "#3b82f6" }, { name: "Negro", hex: "#1a1a1a" }] },
  
  { id: 9, name: "Neon Tokyo Hoodie", price: 899, originalPrice: 1199, image: "/images/products-showcase.png", category: "hoodies", badge: "SALE", description: "Hoodie exclusivo inspirado en las luces de neón de Tokyo. Tela premium suave al toque. Cálido y cómodo.", anime: "Original", sizes: ["S", "M", "L", "XL", "2XL"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Gris", hex: "#6b7280" }, { name: "Azul", hex: "#1e3a8a" }] },
  { id: 10, name: "Cyber Demon Hoodie", price: 999, image: "/images/products-showcase.png", category: "hoodies", badge: "NEW", description: "Hoodie cyberpunk con diseños demoniacos. Para los que aman lo oscuro.", anime: "Original", sizes: ["S", "M", "L", "XL", "2XL"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Púrpura", hex: "#7c3aed" }] },
  { id: 11, name: "Samurai Spirit Hoodie", price: 949, image: "/images/products-showcase.png", category: "hoodies", description: "Hoodie con espíritu samurai. Honra y estilo en uno.", anime: "Original", sizes: ["S", "M", "L", "XL", "2XL"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Rojo", hex: "#dc2626" }, { name: "Blanco", hex: "#fafafa" }] },
  { id: 12, name: "Akatsuki Cloud Hoodie", price: 1099, originalPrice: 1399, image: "/images/products-showcase.png", category: "hoodies", badge: "LIMITED", description: "Hoodie de la organización Akatsuki. Edición super limitada.", anime: "Naruto", sizes: ["S", "M", "L", "XL"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Rojo", hex: "#dc2626" }] },
  { id: 13, name: "Shibuya Nights Hoodie", price: 899, image: "/images/products-showcase.png", category: "hoodies", description: "Hoodie de las noches de Shibuya. Vibras urbanas.", anime: "Jujutsu Kaisen", sizes: ["S", "M", "L", "XL", "2XL"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Azul", hex: "#1e3a8a" }] },
  { id: 14, name: "Spirit Detective", price: 949, image: "/images/products-showcase.png", category: "hoodies", badge: "BESTSELLER", description: "Hoodie del Detective Espiritual. Para cazadores de demons.", anime: "Detective Conan", sizes: ["S", "M", "L", "XL", "2XL"], colors: [{ name: "Azul", hex: "#1e40af" }, { name: "Negro", hex: "#1a1a1a" }] },
  { id: 15, name: "Purple Demon Hoodie", price: 999, image: "/images/products-showcase.png", category: "hoodies", description: "Hoodie del Demonio Púrpura Sukuna. Potencia maldita.", anime: "Jujutsu Kaisen", sizes: ["S", "M", "L", "XL", "2XL"], colors: [{ name: "Púrpura", hex: "#7c3aed" }, { name: "Negro", hex: "#1a1a1a" }] },
  { id: 16, name: "Flame Hashira Hoodie", price: 1099, image: "/images/products-showcase.png", category: "hoodies", description: "Hoodie del Pilar de las Llamas. El más kuat.", anime: "Demon Slayer", sizes: ["S", "M", "L", "XL", "2XL"], colors: [{ name: "Rojo", hex: "#dc2626" }, { name: "Negro", hex: "#1a1a1a" }, { name: "Dorado", hex: "#fbbf24" }] },
  
  { id: 17, name: "Demon Slayer Tee", price: 449, image: "/images/products-showcase.png", category: "playeras", description: "Playera de Demon Slayer. Nichirin Sword en el pecho. Algodón suave premium.", anime: "Demon Slayer", sizes: ["XS", "S", "M", "L", "XL", "2XL"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Blanco", hex: "#fafafa" }, { name: "Rojo", hex: "#dc2626" }] },
  { id: 18, name: "One Piece Crew Tee", price: 449, image: "/images/products-showcase.png", category: "playeras", badge: "NEW", description: "Playera de la tripulación de Luffy. ¡Vamos a buscar el One Piece!", anime: "One Piece", sizes: ["XS", "S", "M", "L", "XL", "2XL"], colors: [{ name: "Azul", hex: "#1e40af" }, { name: "Negro", hex: "#1a1a1a" }, { name: "Dorado", hex: "#fbbf24" }] },
  { id: 19, name: "JJK Cursed Tee", price: 499, image: "/images/products-showcase.png", category: "playeras", description: "Playera de técnicas malditas. Domain Expansion! premium cotton.", anime: "Jujutsu Kaisen", sizes: ["XS", "S", "M", "L", "XL", "2XL"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Púrpura", hex: "#7c3aed" }] },
  { id: 20, name: "Attack on Titan Tee", price: 449, image: "/images/products-showcase.png", category: "playeras", description: "Playera de Attack on Titan. ¡Shingeki no Kyojin!", anime: "Attack on Titan", sizes: ["XS", "S", "M", "L", "XL", "2XL"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Blanco", hex: "#fafafa" }] },
  { id: 21, name: "My Hero Academia", price: 449, image: "/images/products-showcase.png", category: "playeras", badge: "NEW", description: "Playera de My Hero Academia. Plus Ultra! premium quality.", anime: "My Hero Academia", sizes: ["XS", "S", "M", "L", "XL", "2XL"], colors: [{ name: "Rojo", hex: "#dc2626" }, { name: "Azul", hex: "#1e40af" }, { name: "Negro", hex: "#1a1a1a" }] },
  { id: 22, name: "Dragon Ball Z Tee", price: 499, image: "/images/products-showcase.png", category: "playeras", description: "Playera clásica de DBZ. ¡Kamehameha! premium cotton.", anime: "Dragon Ball Z", sizes: ["XS", "S", "M", "L", "XL", "2XL"], colors: [{ name: "Naranja", hex: "#f97316" }, { name: "Negro", hex: "#1a1a1a" }, { name: "Amarillo", hex: "#eab308" }] },
  { id: 23, name: "Naruto Classic Tee", price: 449, image: "/images/products-showcase.png", category: "playeras", description: "Playera clásica de Naruto. Believe it! orange quality.", anime: "Naruto", sizes: ["XS", "S", "M", "L", "XL", "2XL"], colors: [{ name: "Naranja", hex: "#f97316" }, { name: "Negro", hex: "#1a1a1a" }, { name: "Azul", hex: "#1e40af" }] },
  { id: 24, name: "Tokyo Revengers Tee", price: 449, image: "/images/products-showcase.png", category: "playeras", description: "Playera de Tokyo Revengers. Gang wars anime style.", anime: "Tokyo Revengers", sizes: ["XS", "S", "M", "L", "XL", "2XL"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Rojo", hex: "#dc2626" }, { name: "Blanco", hex: "#fafafa" }] },
  
  { id: 25, name: "Sharingan Pin Set", price: 199, image: "/images/products-showcase.png", category: "accesorios", description: "Set de pines con Sharingan. three-tomoe completo.", anime: "Naruto", sizes: ["Unitalla"], colors: [{ name: "Rojo", hex: "#dc2626" }, { name: "Azul", hex: "#3b82f6" }, { name: "Amarillo", hex: "#eab308" }] },
  { id: 26, name: "Straw Hat Keychain", price: 149, image: "/images/products-showcase.png", category: "accesorios", description: "Llavero del Sombrero de Paja. Para el próximo Rey de los Piratas.", anime: "One Piece", sizes: ["Unitalla"], colors: [{ name: "Dorado", hex: "#fbbf24" }, { name: "Negro", hex: "#1a1a1a" }] },
  { id: 27, name: "Akatsuki Cloud Bag", price: 599, image: "/images/products-showcase.png", category: "accesorios", badge: "NEW", description: "Bolsa con diseño Akatsuki. Lleva a los tuyos contigo.", anime: "Naruto", sizes: ["Unitalla"], colors: [{ name: "Negro", hex: "#1a1a1a" }, { name: "Rojo", hex: "#dc2626" }] },
  { id: 28, name: "Hashira Sticker Pack", price: 99, image: "/images/products-showcase.png", category: "accesorios", description: "Pack de stickers de los Hashiras. Para tu laptop.", anime: "Demon Slayer", sizes: ["Unitalla"], colors: [{ name: "Multicolor", hex: "#multiple" }] },
  { id: 29, name: "Ninja Headband", price: 249, image: "/images/products-showcase.png", category: "accesorios", description: "Bandana de ninja. Oculta tu identidad.", anime: "Naruto", sizes: ["Unitalla"], colors: [{ name: "Rojo", hex: "#dc2626" }, { name: "Negro", hex: "#1a1a1a" }, { name: "Azul", hex: "#1e40af" }] },
  { id: 30, name: "Demon Slayer Earrings", price: 179, image: "/images/products-showcase.png", category: "accesorios", badge: "BESTSELLER", description: "Aretes estilo Demon Slayer. Para fans.", anime: "Demon Slayer", sizes: ["Unitalla"], colors: [{ name: "Plateado", hex: "#cbd5e1" }, { name: "Dorado", hex: "#fbbf24" }] },
  { id: 31, name: "Pochita Plush Keychain", price: 199, image: "/images/products-showcase.png", category: "accesorios", description: "Llavero de peluche de Pochita. ¡Tan cute! soft plush.", anime: "Chainsaw Man", sizes: ["Unitalla"], colors: [{ name: "Gris", hex: "#6b7280" }, { name: "Rosa", hex: "#ec4899" }] },
  { id: 32, name: "Kame Sennin Bottle", price: 249, image: "/images/products-showcase.png", category: "accesorios", description: "Botella estilo Maestro Tortuga. Con Ki.", anime: "Dragon Ball", sizes: ["500ml", "750ml"], colors: [{ name: "Verde", hex: "#22c55e" }, { name: "Azul", hex: "#3b82f6" }] },
]

const categoryLabels: Record<string, string> = {
  parches: "Parches",
  hoodies: "Hoodies",
  playeras: "Playeras",
  accesorios: "Accesorios",
}

const categories = [
  { id: "all", name: "Todo", count: allProducts.length },
  { id: "parches", name: "Parches", count: allProducts.filter(p => p.category === "parches").length },
  { id: "hoodies", name: "Hoodies", count: allProducts.filter(p => p.category === "hoodies").length },
  { id: "playeras", name: "Playeras", count: allProducts.filter(p => p.category === "playeras").length },
  { id: "accesorios", name: "Accesorios", count: allProducts.filter(p => p.category === "accesorios").length },
]

interface ProductCardProps {
  product: Product
  index: number
  onAdd: () => void
  isAdded: boolean
  onViewDetail: (product: Product) => void
}

function ProductCard({ product, index, onAdd, isAdded, onViewDetail }: ProductCardProps) {
  const { addItem } = useCart()

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(product)
    onAdd()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      whileHover={{ y: -5 }}
      onClick={() => onViewDetail(product)}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl cursor-pointer"
      style={{ boxShadow: 'var(--shadow-card-hover)' }}
    >
      {product.badge && (
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-xs font-bold tracking-wide rounded-full ${
            product.badge === "SALE" ? "bg-red-500 text-white" :
            product.badge === "NEW" ? "bg-green-500 text-white" :
            product.badge === "LIMITED" ? "bg-amber-500 text-black" :
            "bg-primary text-primary-foreground"
          }`}
        >
          {product.badge}
        </motion.div>
      )}

      <button 
        className="absolute top-3 right-3 z-10 w-9 h-9 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 border border-border"
      >
        <Heart className="w-4 h-4 text-muted-foreground hover:text-red-500" />
      </button>

      <div className="aspect-square relative overflow-hidden bg-muted" style={{ boxShadow: 'var(--shadow-image)' }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Button 
            onClick={handleAdd}
            className="w-[85%] bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold tracking-wide"
            size="sm"
          >
            <AnimatePresence mode="wait">
              {isAdded ? (
                <motion.span 
                  key="added"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center gap-1"
                >
                  <Check className="w-4 h-4" /> AGREGADO
                </motion.span>
              ) : (
                <motion.span key="add">
                  <Plus className="w-4 h-4 mr-1 inline" /> AGREGAR
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </motion.div>
      </div>

      <div className="p-4">
        <h3 className="text-foreground font-medium text-sm truncate">{product.name}</h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-foreground font-bold text-lg">${product.price}</span>
          {product.originalPrice && (
            <span className="text-muted-foreground text-sm line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function MerchPage() {
  const { addItem, count: cartCount, setIsOpen: setCartOpen } = useCart()
  const { theme } = useTheme()
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [addedProduct, setAddedProduct] = useState<number | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({
    all: null,
    parches: null,
    hoodies: null,
    playeras: null,
    accesorios: null,
  })

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250

      const categorySections = ["parches", "hoodies", "playeras", "accesorios"]
      
      for (const cat of categorySections) {
        const section = sectionRefs.current[cat]
        if (section) {
          const { offsetTop, offsetHeight } = section
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveCategory(cat)
            return
          }
        }
      }
      
      if (window.scrollY < 400) {
        setActiveCategory("all")
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToCategory = (categoryId: string) => {
    if (categoryId === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      const section = sectionRefs.current[categoryId]
      if (section) {
        const offset = 160
        window.scrollTo({ top: section.offsetTop - offset, behavior: "smooth" })
      }
    }
    setActiveCategory(categoryId)
  }

  const handleAddToCart = (productId: number) => {
    setAddedProduct(productId)
    setTimeout(() => setAddedProduct(null), 1500)
  }

  const filteredProducts = searchQuery 
    ? allProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : allProducts

  const groupedProducts = {
    all: filteredProducts,
    parches: filteredProducts.filter(p => p.category === "parches"),
    hoodies: filteredProducts.filter(p => p.category === "hoodies"),
    playeras: filteredProducts.filter(p => p.category === "playeras"),
    accesorios: filteredProducts.filter(p => p.category === "accesorios"),
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-display text-2xl tracking-wider">
                NEON<span className="text-primary">THREADS</span>
              </span>
            </Link>

            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-full text-sm w-48 lg:w-64 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setThemeMenuOpen(true)}
              >
                <Palette className="w-5 h-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCartOpen(true)}
                className="relative"
              >
                <ShoppingBag className="w-5 h-5" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-bold"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          </div>

          {/* Category Navigation - Cambia al hacer scroll */}
          <nav className="flex items-center gap-2 pb-3 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-500 ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {cat.name}
                <span className="ml-1.5 text-xs opacity-60">({cat.count})</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-36 pb-32 px-4 max-w-7xl mx-auto">
        {/* Mobile Search */}
        <div className="md:hidden mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-secondary/50 border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        {/* All Products (Hero) */}
        <section 
          ref={(el) => { sectionRefs.current.all = el }}
          className="mb-12 scroll-mt-32"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-wide">
              Tienda
            </h2>
            <span className="text-muted-foreground text-sm">
              {groupedProducts.all.length} productos
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {groupedProducts.all.slice(0, 8).map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAdd={() => handleAddToCart(product.id)}
                isAdded={addedProduct === product.id}
                onViewDetail={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        {/* Parches */}
        <section 
          ref={(el) => { sectionRefs.current.parches = el }}
          className="mb-16 scroll-mt-32"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-wide">
              Parches
            </h2>
            <span className="text-muted-foreground text-sm">
              {groupedProducts.parches.length} productos
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {groupedProducts.parches.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAdd={() => handleAddToCart(product.id)}
                isAdded={addedProduct === product.id}
                onViewDetail={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        {/* Hoodies */}
        <section 
          ref={(el) => { sectionRefs.current.hoodies = el }}
          className="mb-16 scroll-mt-32"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-wide">
              Hoodies
            </h2>
            <span className="text-muted-foreground text-sm">
              {groupedProducts.hoodies.length} productos
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {groupedProducts.hoodies.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAdd={() => handleAddToCart(product.id)}
                isAdded={addedProduct === product.id}
                onViewDetail={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        {/* Playeras */}
        <section 
          ref={(el) => { sectionRefs.current.playeras = el }}
          className="mb-16 scroll-mt-32"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-wide">
              Playeras
            </h2>
            <span className="text-muted-foreground text-sm">
              {groupedProducts.playeras.length} productos
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {groupedProducts.playeras.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAdd={() => handleAddToCart(product.id)}
                isAdded={addedProduct === product.id}
                onViewDetail={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        {/* Accesorios */}
        <section 
          ref={(el) => { sectionRefs.current.accesorios = el }}
          className="mb-16 scroll-mt-32"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-wide">
              Accesorios
            </h2>
            <span className="text-muted-foreground text-sm">
              {groupedProducts.accesorios.length} productos
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {groupedProducts.accesorios.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAdd={() => handleAddToCart(product.id)}
                isAdded={addedProduct === product.id}
                onViewDetail={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        {groupedProducts.all.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              No se encontraron productos para "{searchQuery}"
            </p>
          </div>
        )}
      </main>

      {/* Floating Cart Button (Mobile) */}
      {cartCount > 0 && (
        <motion.button
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-auto bg-primary text-primary-foreground rounded-2xl p-4 flex items-center justify-between md:justify-center gap-4 shadow-2xl shadow-primary/30 z-40"
        >
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5" />
            <span className="font-bold">Ver Carrito</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-primary-foreground/20 px-3 py-1 rounded-full text-sm font-bold">
              {cartCount}
            </span>
          </div>
        </motion.button>
      )}

      {/* Theme Menu */}
      <ThemeMenu isOpen={themeMenuOpen} onClose={() => setThemeMenuOpen(false)} />

      {/* Cart Sheet (Bottom Drawer) */}
      <CartSheet />

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0, y: 50 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border-2 border-border rounded-3xl max-w-5xl w-full max-h-[95vh] overflow-hidden shadow-2xl relative"
            >
              {/* Animated glow effects */}
              <motion.div
                animate={{ 
                  boxShadow: ["0 0 20px rgba(251,191,36,0.3)", "0 0 40px rgba(251,191,36,0.5)", "0 0 20px rgba(251,191,36,0.3)"]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-3xl pointer-events-none"
              />
              
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative aspect-square md:aspect-auto md:min-h-[500px] overflow-hidden">
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    fill
                    className="object-cover"
                  />
                  <motion.div
                    initial={{ x: -100, opacity: 0, rotate: -10 }}
                    animate={{ x: 0, opacity: 1, rotate: 0 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="absolute top-4 left-4 px-4 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm rounded-full shadow-lg"
                  >
                    ✨ {selectedProduct.anime || 'Original'}
                  </motion.div>
                  {selectedProduct.badge && (
                    <motion.div
                      initial={{ x: 100, opacity: 0, rotate: 10 }}
                      animate={{ x: 0, opacity: 1, rotate: 0 }}
                      transition={{ delay: 0.4, type: "spring" }}
                      className={`absolute top-4 right-4 px-4 py-1.5 font-bold text-sm rounded-full shadow-lg ${
                        selectedProduct.badge === "SALE" ? "bg-gradient-to-r from-red-500 to-red-600 text-white" :
                        selectedProduct.badge === "NEW" ? "bg-gradient-to-r from-green-500 to-green-600 text-white" :
                        selectedProduct.badge === "LIMITED" ? "bg-gradient-to-r from-amber-400 to-amber-600 text-black" :
                        "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground"
                      }`}
                    >
                      {selectedProduct.badge}
                    </motion.div>
                  )}
                </div>
                
                <div className="p-6 md:p-8 flex flex-col relative overflow-y-auto max-h-[95vh] md:max-h-[600px]">
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="absolute top-4 right-4 w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:bg-secondary/80 transition-colors z-10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {selectedProduct.badge && (
                        <span className={`px-2.5 py-1 text-xs font-bold tracking-wide rounded-full ${
                          selectedProduct.badge === "SALE" ? "bg-red-500 text-white" :
                          selectedProduct.badge === "NEW" ? "bg-green-500 text-white" :
                          selectedProduct.badge === "LIMITED" ? "bg-amber-500 text-black" :
                          "bg-primary text-primary-foreground"
                        }`}>
                          {selectedProduct.badge}
                        </span>
                      )}
                      <span className="text-sm text-muted-foreground uppercase tracking-wider">
                        {selectedProduct.category}
                      </span>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-bold mb-2 font-[family:var(--font-orbitron)]">
                      {selectedProduct.name}
                    </h2>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl font-bold text-primary">${selectedProduct.price}</span>
                      {selectedProduct.originalPrice && (
                        <span className="text-lg text-muted-foreground line-through">
                          ${selectedProduct.originalPrice}
                        </span>
                      )}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-muted-foreground mb-6 flex-grow"
                  >
                    {selectedProduct.description}
                  </motion.div>
                  
                  {/* Tallas */}
                  {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.25 }}
                      className="mb-5"
                    >
                      <label className="text-sm font-bold text-foreground mb-2 block">
                        TAMAÑO
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sizes.map((size) => (
                          <button
                            key={size}
                            className="px-4 py-2 border border-border rounded-lg font-medium text-sm hover:border-primary hover:bg-primary/10 transition-all duration-300"
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                  
                  {/* Colores */}
                  {selectedProduct.colors && selectedProduct.colors.length > 0 && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mb-5"
                    >
                      <label className="text-sm font-bold text-foreground mb-2 block">
                        COLOR
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {selectedProduct.colors.map((color) => (
                          <button
                            key={color.name}
                            className="group flex items-center gap-2 px-3 py-2 border border-border rounded-lg hover:border-primary transition-all duration-300"
                          >
                            <span 
                              className="w-5 h-5 rounded-full border-2 border-white/20 shadow-inner"
                              style={{ 
                                backgroundColor: color.hex === '#multiple' 
                                  ? 'linear-gradient(45deg, #f97316, #eab308, #22c55e, #3b82f6, #a855f7)' 
                                  : color.hex 
                              }}
                            />
                            <span className="text-sm">{color.name}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                  
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.35 }}
                    className="flex flex-wrap gap-3 mb-6"
                  >
                    <div className="flex items-center gap-2 text-sm bg-secondary/50 px-3 py-1.5 rounded-full">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span>Premium Quality</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm bg-secondary/50 px-3 py-1.5 rounded-full">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      <span>Fast Shipping</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm bg-secondary/50 px-3 py-1.5 rounded-full">
                      <Sparkles className="w-4 h-4 text-pink-500" />
                      <span>Anime Official</span>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex gap-3 mt-auto"
                  >
                    <Button
                      onClick={() => {
                        addItem(selectedProduct)
                        setAddedProduct(selectedProduct.id)
                        setTimeout(() => setAddedProduct(null), 1500)
                      }}
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-4 text-lg font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      {addedProduct === selectedProduct.id ? (
                        <span className="flex items-center justify-center gap-2">
                          <Check className="w-5 h-5" /> AGREGADO
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <ShoppingBag className="w-5 h-5" /> AGREGAR AL CARRITO
                        </span>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-14 h-14 rounded-xl hover:bg-secondary"
                    >
                      <Heart className="w-5 h-5" />
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside handlers */}
      {themeMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setThemeMenuOpen(false)} />
      )}
    </div>
  )
}

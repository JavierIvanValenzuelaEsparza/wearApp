"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { 
  ShoppingBag, 
  Palette, 
  Instagram, 
  Mail,
  ArrowRight, 
  Sparkles, 
  Star, 
  Zap, 
  Crown,
  Menu,
  X,
  Twitter,
  Youtube,
  ImageIcon,
  Flame,
  Hexagon,
  Diamond
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/features/theme/theme-context"
import { useCart, type Product } from "@/features/cart/cart-context"
import { ThemeMenu } from "@/features/theme/theme-menu"
import { CartSheet } from "@/features/cart/cart-sheet"

const products: Product[] = [
  { id: 1, name: "Tokyo Nights Hoodie", price: 899, originalPrice: 1199, image: "/images/spiderman.jpg", badge: "SALE" },
  { id: 2, name: "Cyber Demon Hoodie", price: 999, image: "/images/spiderman.jpg", badge: "NEW" },
  { id: 3, name: "Samurai Spirit Hoodie", price: 949, image: "/images/spiderman.jpg" },
  { id: 4, name: "Akatsuki Cloud Hoodie", price: 1099, image: "/images/spiderman.jpg", badge: "LIMITED" },
]

const featuredDrop = {
  name: "Tokyo Nights",
  price: 1499,
  originalPrice: 1999,
  description: "Exclusive collaboration inspired by the neon-lit streets of Shibuya. Only 100 pieces worldwide with unique numbered tags.",
  features: ["Premium cotton blend", "3D embroidery", "Glow in the dark details", "Numbered collector tag"],
}

function ProductImage({ src, alt }: { src: string, alt: string }) {
  const [error, setError] = useState(false)

  if (error || !src) {
    return (
      <div className="absolute inset-0 bg-secondary flex items-center justify-center">
        <ImageIcon className="w-12 h-12 text-muted-foreground/30" />
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      onError={() => setError(true)}
      unoptimized
    />
  )
}

export default function LandingPage() {
  const { theme } = useTheme()
  const isDarkMode = !theme.startsWith('light')
  const { addItem, count: cartCount, setIsOpen: setCartOpen } = useCart()
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [addedProduct, setAddedProduct] = useState<number | null>(null)
  const [activeSection, setActiveSection] = useState("hero")

  const heroRef = useRef<HTMLElement>(null)
  const productsRef = useRef<HTMLElement>(null)
  const featuredRef = useRef<HTMLElement>(null)
  const aboutRef = useRef<HTMLElement>(null)

  const { scrollY } = useScroll()
  const headerBlur = useTransform(scrollY, [0, 100], [0, 1])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 300
      
      const sections = [
        { ref: aboutRef, id: "about" },
        { ref: featuredRef, id: "featured" },
        { ref: productsRef, id: "products" },
        { ref: heroRef, id: "hero" },
      ]
      
      for (const section of sections) {
        if (section.ref.current) {
          const { offsetTop, offsetHeight } = section.ref.current
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section.id)
            return
          }
        }
      }
    }
    
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleAddToCart = (product: Product) => {
    addItem(product)
    setAddedProduct(product.id)
    setTimeout(() => setAddedProduct(null), 1500)
  }

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "products", label: "Collection" },
    { id: "featured", label: "Drops" },
    { id: "about", label: "About" },
  ]

  return (
    <main className={`min-h-screen text-foreground overflow-x-hidden ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
      {/* Fixed Header */}
      <motion.header 
        style={{ backdropFilter: `blur(${headerBlur})` }}
        className={`fixed top-0 left-0 right-0 z-50 border-b border-border transition-all duration-500 ${isDarkMode ? 'bg-black/90' : 'bg-white/90'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <Sparkles className={`w-7 h-7 ${isDarkMode ? 'text-primary' : 'text-black'}`} />
              <span className={`text-2xl sm:text-3xl tracking-wider font-display ${isDarkMode ? '' : 'text-black'}`}>
                NEON<span className={isDarkMode ? 'text-primary' : 'text-black'}>THREADS</span>
              </span>
            </motion.div>

            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? isDarkMode ? "bg-primary text-primary-foreground" : "bg-black text-white"
                      : isDarkMode ? "text-muted-foreground hover:text-foreground hover:bg-secondary/50" : "text-gray-600 hover:text-black hover:bg-gray-100"
                  }`}
                  onClick={(e) => {
                    const el = document.getElementById(item.id)
                    if (el) el.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setThemeMenuOpen(true)}
                className="hover:bg-secondary transition-colors"
              >
                <Palette className="w-5 h-5" />
              </Button>

              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden sm:flex text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <Button 
                variant="ghost" 
                size="icon" 
                className="relative hover:bg-secondary transition-colors"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingBag className="w-5 h-5" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-bold"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>

              <Button 
                variant="ghost" 
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 lg:hidden"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-64 bg-background border-l border-border"
            >
              <div className="p-4 flex justify-end">
                <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <nav className="p-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      const el = document.getElementById(item.id)
                      if (el) el.scrollIntoView({ behavior: "smooth" })
                      setMobileMenuOpen(false)
                    }}
                    className="w-full text-left px-4 py-3 rounded-xl text-lg font-medium transition-all"
                  >
                    {item.label}
                  </button>
                ))}
                <Link 
                  href="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-left px-4 py-3 rounded-xl text-lg font-medium bg-primary text-primary-foreground"
                >
                  Shop All
                </Link>
              </nav>
            </motion.div>
            <div className="absolute inset-0" onClick={() => setMobileMenuOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section - Profesional con showcase de productos */}
      <section 
        ref={heroRef}
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Background profesional */}
        <div className={`absolute inset-0 ${isDarkMode ? 'bg-black' : 'bg-white'}`} />
        
        {/* Grid lines */}
        <div className="absolute inset-0">
          <div className={`absolute top-0 left-1/4 right-0 h-px bg-gradient-to-r from-transparent ${isDarkMode ? 'via-primary/20' : 'via-gray-200'} to-transparent`} />
          <div className={`absolute top-0 left-2/4 right-0 h-px bg-gradient-to-r from-transparent ${isDarkMode ? 'via-primary/20' : 'via-gray-200'} to-transparent`} />
          <div className={`absolute top-0 left-3/4 right-0 h-px bg-gradient-to-r from-transparent ${isDarkMode ? 'via-primary/20' : 'via-gray-200'} to-transparent`} />
          <div className={`absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent ${isDarkMode ? 'via-primary/10' : 'via-gray-100'} to-transparent`} />
          <div className={`absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent ${isDarkMode ? 'via-primary/10' : 'via-gray-100'} to-transparent`} />
          <div className={`absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent ${isDarkMode ? 'via-primary/10' : 'via-gray-200'} to-transparent`} />
          <div className={`absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent ${isDarkMode ? 'via-primary/10' : 'via-gray-200'} to-transparent`} />
          <div className={`absolute left-2/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent ${isDarkMode ? 'via-primary/10' : 'via-gray-200'} to-transparent`} />
          <div className={`absolute left-3/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent ${isDarkMode ? 'via-primary/10' : 'via-gray-200'} to-transparent`} />
        </div>

        {/* Ambient glow */}
        {isDarkMode && (
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-3xl"
          />
        )}
        {!isDarkMode && (
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-200/30 to-pink-200/30 rounded-full blur-3xl"
          />
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              {/* Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 ${isDarkMode ? 'bg-white/10' : 'bg-black/10'}`}
              >
                <Zap className={`w-4 h-4 ${isDarkMode ? 'text-white' : 'text-black'}`} />
                <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>Streetwear for the next generation</span>
              </motion.div>

              {/* Title */}
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-none mb-6 font-[family:var(--font-orbitron)]"
              >
                <span className={`block ${isDarkMode ? 'text-white' : 'text-black'}`}>NEON</span>
                <span className={`block ${isDarkMode ? 'text-white' : 'text-black'}`}>
                  THREADS
                </span>
              </motion.h1>
              
              {/* Description */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className={`text-lg max-w-lg mx-auto lg:mx-0 mb-8 font-[family:var(--font-zen)] ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
              >
                Premium streetwear inspired by anime aesthetics and Japanese street culture. 
                Express yourself with limited edition drops.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <Link href="/shop">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 text-lg font-bold bg-black text-white rounded-full flex items-center gap-2 shadow-lg"
                  >
                    SHOP NOW
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-4 text-lg font-bold border rounded-full flex items-center gap-2 ${isDarkMode ? 'border-gray-700 hover:bg-gray-800 text-white' : 'border-gray-300 hover:bg-gray-100 text-black'}`}
                  onClick={() => document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <Crown className="w-5 h-5 text-amber-500" />
                  VIEW DROPS
                </motion.button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex justify-center lg:justify-start gap-8 mt-10"
              >
                {[
                  { value: "500+", label: "Customers", icon: Diamond },
                  { value: "50+", label: "Designs", icon: Hexagon },
                  { value: "100%", label: "Premium", icon: Flame },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="text-center"
                  >
                    <stat.icon className={`w-5 h-5 mx-auto mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`} />
                    <p className={`text-2xl font-[family:var(--font-russo)] ${isDarkMode ? 'text-white' : 'text-black'}`}>{stat.value}</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right - Product Showcase */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="grid grid-cols-2 gap-4">
                {/* Main product */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="col-span-2 aspect-[4/3] rounded-3xl overflow-hidden border border-border bg-card relative"
                  style={{ boxShadow: 'var(--shadow-image)' }}
                >
                  <ProductImage src="/images/spiderman.jpg" alt="Featured Hoodie" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs font-bold text-white">FEATURED</p>
                    <p className="text-lg font-bold text-white">Tokyo Nights Hoodie</p>
                    <p className="font-bold text-white">$899 <span className="text-white/70 line-through text-sm">$1199</span></p>
                  </div>
                </motion.div>

                {products.slice(1, 3).map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="aspect-square rounded-2xl overflow-hidden border border-border bg-card relative"
                    style={{ boxShadow: 'var(--shadow-image)' }}
                  >
                    <ProductImage src={product.image} alt={product.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-sm font-bold truncate text-white">{product.name}</p>
                      <p className="font-bold text-sm text-white">${product.price}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute -top-4 -right-4 px-4 py-2 bg-amber-500 text-black font-bold text-sm rounded-full"
              >
                NEW DROP
              </motion.div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-8 -left-8 w-32 h-32 border-2 border-primary/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-12 w-20 h-20 border-2 border-red-500/20 rounded-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section 
        ref={productsRef}
        id="products"
        className="py-20 sm:py-32 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-10"
          >
            <h2 className="text-4xl sm:text-5xl tracking-wide font-[family:var(--font-russo)]">
              COLECCION
            </h2>
            <Link href="/shop">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2 text-sm font-bold rounded-full flex items-center gap-2 border-2 border-current transition-all hover:shadow-md"
                style={{ color: isDarkMode ? '#ffffff' : '#0f0f0f' }}
              >
                Ver Todo ({products.length})
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl"
                style={{ boxShadow: 'var(--shadow-card-hover)' }}
              >
                {product.badge && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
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
                  <Star className="w-4 h-4 text-muted-foreground hover:text-amber-500" />
                </button>

                <div className="aspect-square relative overflow-hidden bg-muted" style={{ boxShadow: 'var(--shadow-image)' }}>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <ProductImage src={product.image} alt={product.name} />
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end justify-center pb-4"
                  >
                    <Button 
                      onClick={() => handleAddToCart(product)}
                      className="w-[85%] bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold tracking-wide"
                      size="sm"
                    >
                      <AnimatePresence mode="wait">
                        {addedProduct === product.id ? (
                          <motion.span 
                            key="added"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="flex items-center gap-1"
                          >
                            <Star className="w-4 h-4" /> AGREGADO
                          </motion.span>
                        ) : (
                          <motion.span key="add">
                            <ShoppingBag className="w-4 h-4 mr-1 inline" /> AGREGAR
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
            ))}
          </div>
        </div>
      </section>

      {/* Featured Drop Section */}
      <section 
        ref={featuredRef}
        id="featured"
        className="py-20 sm:py-32 px-4 sm:px-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-red-500/10" />
        
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center"
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden"
              style={{ boxShadow: 'var(--shadow-image)' }}
            >
              <ProductImage src="/images/spiderman.jpg" alt={featuredDrop.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.3 }}
                className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-black font-bold text-sm rounded-full flex items-center gap-1"
              >
                <Crown className="w-4 h-4" /> LIMITED EDITION
              </motion.div>

              <motion.div
                animate={{ 
                  boxShadow: ["0 0 20px rgba(251,191,36,0.3)", "0 0 40px rgba(251,191,36,0.5)", "0 0 20px rgba(251,191,36,0.3)"]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-3xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 text-amber-500 font-bold text-sm rounded-full"
              >
                <Zap className="w-4 h-4" /> FEATURED DROP
              </motion.div>
              
              <h2 className="text-4xl sm:text-6xl font-[family:var(--font-orbitron)] tracking-wide">
                TOKYO<span className="text-primary">NIGHTS</span>
              </h2>
              
              <p className="text-muted-foreground text-lg leading-relaxed">
                {featuredDrop.description}
              </p>

              <div className="flex flex-wrap gap-4">
                {featuredDrop.features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <Star className="w-4 h-4 text-amber-500" />
                    <span className="text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center gap-6 pt-4">
                <motion.span 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  className="text-4xl font-[family:var(--font-russo)] text-primary"
                >
                  ${featuredDrop.price}
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-xl text-muted-foreground line-through"
                >
                  ${featuredDrop.originalPrice}
                </motion.span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full flex items-center gap-2 shadow-lg shadow-primary/25"
              >
                <ShoppingBag className="w-5 h-5" />
                GRAB YOURS NOW
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section 
        ref={aboutRef}
        id="about"
        className="py-20 sm:py-32 px-4 sm:px-6 border-t border-border"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl tracking-wide font-[family:var(--font-russo)] mb-6">
                ABOUT <span className="text-primary">US</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6 font-[family:var(--font-zen)]">
                Born from the streets of Tokyo and the passion of anime culture. 
                NEON THREADS combines premium streetwear aesthetics with the vibrant energy 
                of Japanese animation to create something truly unique.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8 font-[family:var(--font-zen)]">
                Every piece tells a story, every design captures a moment. We don't just make clothes - 
                we create wearable art that speaks to the soul of the next generation.
              </p>
              
              <div className="flex gap-8 mb-8">
                {[
                  { value: "500+", label: "Clientes" },
                  { value: "50+", label: "Disenos" },
                  { value: "100%", label: "Premium" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <p className="text-4xl text-primary font-[family:var(--font-russo)]">{stat.value}</p>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-3">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden border border-border bg-muted"
              style={{ boxShadow: 'var(--shadow-image)' }}
            >
              <ProductImage src="/images/spiderman.jpg" alt="About Us" />
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" 
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 sm:py-16 px-4 sm:px-6 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-7 h-7 text-primary" />
                <span className="text-2xl tracking-wider font-display">
                  NEON<span className="text-primary">THREADS</span>
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                Premium streetwear inspired by anime aesthetics and Japanese street culture.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button 
                      onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" })}
                      className="hover:text-foreground transition-colors text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <Link href="/shop" className="hover:text-foreground transition-colors">
                    Shop All
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Contact</h3>
              <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  <Instagram className="w-4 h-4" /> @neonthreads
                </a>
                <a 
                  href="mailto:hello@neonthreads.com" 
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  <Mail className="w-4 h-4" /> hello@neonthreads.com
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">2024 NEON THREADS. Made with passion.</p>
            <p className="text-sm text-muted-foreground">Streetwear for the next generation</p>
          </div>
        </div>
      </footer>

      {/* Theme Menu */}
      <ThemeMenu isOpen={themeMenuOpen} onClose={() => setThemeMenuOpen(false)} />

      {/* Cart Sheet */}
      <CartSheet />

      {themeMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setThemeMenuOpen(false)} />
      )}
    </main>
  )
}

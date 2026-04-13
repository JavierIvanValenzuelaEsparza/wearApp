"use client"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Check, Heart, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/features/cart/cart-context"

interface ProductCardProps {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  badge?: string
  onAddToCart: () => void
  isAdded?: boolean
  index?: number
}

export function ProductCard({ id, name, price, originalPrice, image, badge, onAddToCart, isAdded, index = 0 }: ProductCardProps) {
  const { addItem } = useCart()

  const handleAdd = () => {
    addItem({ id, name, price, originalPrice, image, badge })
    onAddToCart()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
      style={{ boxShadow: 'var(--shadow-card-hover)' }}
    >
      {badge && (
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 + 0.2 }}
          className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-xs font-bold tracking-wide rounded-full ${
            badge === "SALE" ? "bg-red-500 text-white" :
            badge === "NEW" ? "bg-green-500 text-white" :
            badge === "LIMITED" ? "bg-amber-500 text-black" :
            "bg-primary text-primary-foreground"
          }`}
        >
          {badge}
        </motion.div>
      )}

      <button 
        className="absolute top-3 right-3 z-10 w-9 h-9 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 border border-border"
      >
        <Heart className="w-4 h-4 text-muted-foreground hover:text-red-500" />
      </button>

      <div className="aspect-square relative overflow-hidden bg-secondary">
        <Image
          src={image}
          alt={name}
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
        <h3 className="text-foreground font-medium text-sm truncate">{name}</h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-foreground font-bold text-lg">${price}</span>
          {originalPrice && (
            <span className="text-muted-foreground text-sm line-through">${originalPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

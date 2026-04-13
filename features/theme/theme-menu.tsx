"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Palette, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme, themes } from "./theme-context"

interface ThemeMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function ThemeMenu({ isOpen, onClose }: ThemeMenuProps) {
  const { theme, setTheme } = useTheme()

  const darkThemes = themes.filter(t => t.isDark)
  const lightThemes = themes.filter(t => !t.isDark)

  const handleSelect = (themeId: string) => {
    setTheme(themeId)
    onClose()
  }

  const ThemePreview = ({ t, isSelected }: { t: typeof darkThemes[0], isSelected: boolean }) => (
    <button
      onClick={() => handleSelect(t.id)}
      className={`relative p-0.5 rounded-2xl transition-all duration-300 ${
        isSelected 
          ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-105" 
          : "hover:scale-105 hover:ring-1 hover:ring-muted-foreground/30"
      }`}
    >
      <div 
        className="aspect-square rounded-xl overflow-hidden flex flex-col border border-border/20"
        style={{ backgroundColor: t.bg }}
      >
        <div className="flex-1 flex items-center justify-center">
          <span 
            className="font-display text-xl"
            style={{ color: t.color }}
          >
            A
          </span>
        </div>
        <div 
          className="h-2"
          style={{ backgroundColor: t.color }}
        />
      </div>
      <span className="block text-xs mt-2 text-center text-muted-foreground truncate">
        {t.name}
      </span>
    </button>
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-background rounded-t-3xl max-h-[75vh] flex flex-col"
          >
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-muted-foreground/30 rounded-full" />
            </div>

            <div className="flex items-center justify-between px-6 pb-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-primary" />
                <h2 className="font-display text-xl">Elige tu Estilo</h2>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-6">
                <div>
                  <p className="text-xs text-muted-foreground mb-3 flex items-center gap-2">
                    <Moon className="w-3 h-3" /> Modo Oscuro
                  </p>
                  <div className="grid grid-cols-4 gap-3">
                    {darkThemes.map((t) => (
                      <ThemePreview key={t.id} t={t} isSelected={theme === t.id} />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-3 flex items-center gap-2">
                    <Sun className="w-3 h-3" /> Modo Claro
                  </p>
                  <div className="grid grid-cols-4 gap-3">
                    {lightThemes.map((t) => (
                      <ThemePreview key={t.id} t={t} isSelected={theme === t.id} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

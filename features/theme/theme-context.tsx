"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface ThemeContextType {
  theme: string
  setTheme: (theme: string) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const themes = [
  { id: "dark-red", name: "Rojo Oscuro", color: "#dc2626", bg: "#050505", isDark: true },
  { id: "dark-cyan", name: "Cyan Oscuro", color: "#06b6d4", bg: "#050c0f", isDark: true },
  { id: "dark-orange", name: "Naranja Oscuro", color: "#f97316", bg: "#0c0805", isDark: true },
  { id: "dark-pink", name: "Rosa Oscuro", color: "#ec4899", bg: "#0f0814", isDark: true },
  { id: "dark-blue", name: "Azul Oscuro", color: "#3b82f6", bg: "#050a14", isDark: true },
  { id: "dark-green", name: "Verde Oscuro", color: "#22c55e", bg: "#050f08", isDark: true },
  { id: "dark-yellow", name: "Amarillo Oscuro", color: "#eab308", bg: "#0f0c05", isDark: true },
  { id: "light", name: "Blanco Limpio", color: "#0f0f0f", bg: "#ffffff", isDark: false },
  { id: "light-blue", name: "Azul Claro", color: "#2563eb", bg: "#f8fafc", isDark: false },
  { id: "light-pink", name: "Rosa Claro", color: "#ec4899", bg: "#fdf2f8", isDark: false },
  { id: "light-green", name: "Verde Claro", color: "#22c55e", bg: "#f0fdf4", isDark: false },
  { id: "light-orange", name: "Naranja Claro", color: "#f97316", bg: "#fff7ed", isDark: false },
  { id: "light-cyan", name: "Cyan Claro", color: "#06b6d4", bg: "#ecfeff", isDark: false },
  { id: "light-yellow", name: "Amarillo Claro", color: "#eab308", bg: "#fefce8", isDark: false },
]

interface ThemeProviderProps {
  children: ReactNode
  initialTheme?: string
}

export function ThemeProvider({ children, initialTheme = "dark-red" }: ThemeProviderProps) {
  const [theme, setThemeState] = useState(initialTheme)

  useEffect(() => {
    const saved = localStorage.getItem("theme")
    if (saved) {
      setThemeState(saved)
      document.documentElement.setAttribute("data-theme", saved)
    } else {
      document.documentElement.setAttribute("data-theme", initialTheme)
    }
  }, [initialTheme])

  const setTheme = (newTheme: string) => {
    setThemeState(newTheme)
    document.documentElement.setAttribute("data-theme", newTheme)
    localStorage.setItem("theme", newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
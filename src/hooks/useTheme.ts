
import { useCallback, useEffect, useState } from "react"

type Theme = "light" | "dark"

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme")

    return savedTheme === "dark" ? "dark" : "light"
  })

  useEffect(() => {
    localStorage.setItem("theme", theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) =>
      prev === "light" ? "dark" : "light"
    )
  }, [])

  return {
    theme,
    toggleTheme
  }
}
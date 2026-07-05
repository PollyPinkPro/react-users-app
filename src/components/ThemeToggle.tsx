type ThemeToggleProps = {
  theme: string
  toggleTheme: () => void
}

export default function ThemeToggle({
  theme,
  toggleTheme
}: ThemeToggleProps) {
  return (
    <button
      className="theme-btn"
      onClick={toggleTheme}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  )
}
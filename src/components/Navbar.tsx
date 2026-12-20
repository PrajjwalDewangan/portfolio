import { motion } from 'framer-motion'
import { Command, FileText, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { NAV_LINKS } from '@/data/portfolio'
import { cn } from '@/lib/utils'

interface NavbarProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onOpenResume: () => void
  onOpenCommand: () => void
}

export function Navbar({
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenCommand,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('#about')
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setScrolled(scrollY > 16)

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0)

      if (scrollY < 120) {
        setActiveSection('#about')
        return
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection('#contact')
        return
      }

      const sectionIds = NAV_LINKS.map((l) => l.href.slice(1))
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 180) {
            setActiveSection(`#${sectionIds[i]}`)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-border/70 bg-background/82 backdrop-blur-xl shadow-xs'
          : 'border-b border-transparent bg-background/45 backdrop-blur-md'
      )}
    >
      {/* Top scroll progress indicator */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Desktop Navigation with Spring Layout Pill */}
        <nav className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-accent/90 border border-border/60"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Mobile quick label */}
        <a
          href="#hero"
          className="md:hidden font-mono text-xs font-semibold tracking-wider uppercase text-muted-foreground"
        >
          PD // AI Engineer
        </a>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex gap-1.5 font-mono text-[11px] text-muted-foreground hover:text-foreground"
            title="Open Quick Command Palette (Ctrl+K)"
          >
            <Command className="size-3" />
            <span>K</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title={
              theme === 'dark'
                ? 'Switch to light paper mode'
                : 'Switch to dark obsidian mode'
            }
          >
            {theme === 'dark' ? (
              <Sun className="size-4 text-amber-400" />
            ) : (
              <Moon className="size-4 text-indigo-600" />
            )}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={onOpenResume}
            className="font-medium"
          >
            <FileText className="size-3.5" />
            <span>Resume</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border/70 bg-background/95 backdrop-blur-xl px-4 py-4">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  activeSection === link.href
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

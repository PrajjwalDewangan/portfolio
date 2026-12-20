import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Copy,
  FileText,
  Github,
  Hash,
  Linkedin,
  Moon,
  Search,
  Sun,
} from 'lucide-react'
import { toast } from 'sonner'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { NAV_LINKS, PROFILE } from '@/data/portfolio'
import { cn } from '@/lib/utils'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onOpenResume: () => void
}

interface CommandItem {
  id: string
  group: 'Navigation' | 'Actions' | 'Social'
  label: string
  hint?: string
  icon: typeof Hash
  action: () => void
}

export function CommandPalette({
  open,
  onOpenChange,
  theme,
  onToggleTheme,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIdx, setSelectedIdx] = useState(0)

  const items: CommandItem[] = [
    ...NAV_LINKS.map((link) => ({
      id: `nav-${link.href}`,
      group: 'Navigation' as const,
      label: `Jump to ${link.label}`,
      hint: link.href,
      icon: Hash,
      action: () => {
        onOpenChange(false)
        const el = document.querySelector(link.href)
        el?.scrollIntoView({ behavior: 'smooth' })
      },
    })),
    {
      id: 'action-resume',
      group: 'Actions',
      label: 'Open Resume Preview / PDF',
      hint: 'ATS View',
      icon: FileText,
      action: () => {
        onOpenChange(false)
        onOpenResume()
      },
    },
    {
      id: 'action-theme',
      group: 'Actions',
      label: theme === 'dark' ? 'Switch to Light Paper Theme' : 'Switch to Dark Obsidian Theme',
      hint: 'Theme',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => {
        onToggleTheme()
        onOpenChange(false)
      },
    },
    {
      id: 'action-copy-email',
      group: 'Actions',
      label: 'Copy Email Address',
      hint: PROFILE.email,
      icon: Copy,
      action: () => {
        navigator.clipboard?.writeText(PROFILE.email)
        toast.success('Email copied to clipboard')
        onOpenChange(false)
      },
    },
    {
      id: 'social-github',
      group: 'Social',
      label: 'Open GitHub Profile',
      hint: 'External',
      icon: Github,
      action: () => {
        window.open(PROFILE.github, '_blank', 'noopener,noreferrer')
        onOpenChange(false)
      },
    },
    {
      id: 'social-linkedin',
      group: 'Social',
      label: 'Open LinkedIn Profile',
      hint: 'External',
      icon: Linkedin,
      action: () => {
        window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer')
        onOpenChange(false)
      },
    },
  ]

  const filtered = query.trim()
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.group.toLowerCase().includes(query.toLowerCase()) ||
          (item.hint && item.hint.toLowerCase().includes(query.toLowerCase()))
      )
    : items

  useEffect(() => {
    setSelectedIdx(0)
  }, [query, open])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIdx((prev) => (prev + 1) % Math.max(1, filtered.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIdx((prev) =>
        (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length)
      )
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault()
      filtered[selectedIdx].action()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden gap-0">
        <DialogTitle className="sr-only">Command Palette</DialogTitle>
        <div className="flex items-center gap-2.5 border-b border-border pl-4 pr-12 py-3.5">
          <Search className="size-4 text-muted-foreground shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Jump to section, toggle theme, open resume..."
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
          />
          <kbd className="hidden sm:inline-block rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground font-mono">
              No matching commands for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map((item, idx) => {
                const Icon = item.icon
                const isSelected = idx === selectedIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={item.action}
                    className={cn(
                      'flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer',
                      isSelected
                        ? 'bg-primary/12 text-foreground'
                        : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={cn(
                          'size-4',
                          isSelected ? 'text-primary' : 'text-muted-foreground'
                        )}
                      />
                      <span className="font-medium">{item.label}</span>
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                      {item.hint}
                      {item.group === 'Social' && (
                        <ArrowUpRight className="size-3" />
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

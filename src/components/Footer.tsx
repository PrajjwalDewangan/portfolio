import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-muted/20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span>&copy; 2026</span>
          <span className="font-semibold text-foreground">{PROFILE.name}</span>
          <span className="text-border">&bull;</span>
          <span>AI Engineer</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Github className="size-4" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Linkedin className="size-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Mail className="size-4" />
            <span>Email</span>
          </a>
          <a
            href="#hero"
            className="inline-flex items-center gap-1 font-mono text-xs transition-colors hover:text-foreground"
          >
            <span>Top</span>
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}

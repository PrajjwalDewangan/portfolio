import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Compass,
  ExternalLink,
  Github,
} from 'lucide-react'
import { useState } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { PROJECTS, type ProjectItem } from '@/data/portfolio'
import { cn } from '@/lib/utils'

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'RAG & LLMs',
  'Deep Learning',
  'Data & BI',
  'Clinical AI',
]

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProjectItem['category']
  >('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  return (
    <section id="projects" className="border-b border-border/60 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-2">
          <SectionHeading
            index="01"
            eyebrow="Selected Work"
            title="Featured Projects"
            italicWord="Featured"
            description="Production LLM systems, hybrid retrieval pipelines, published deep learning research, and data workflows—structured by challenge, architecture, and measured outcome."
          />

          {/* Spring Filter Pills */}
          <div className="flex flex-wrap gap-1.5 pb-12">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'relative rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    isSelected
                      ? 'border-primary/40 text-primary-foreground'
                      : 'border-border/70 bg-card/60 text-muted-foreground hover:text-foreground hover:border-foreground/20'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>

        <motion.div layout className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard className="group">
                  <div className="p-6 sm:p-8">
                    {/* Project Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-primary">
                          0{idx + 1}
                        </span>
                        <span className="text-border">/</span>
                        <Badge variant="accent" className="font-mono text-[11px]">
                          {project.category}
                        </Badge>
                        <Badge variant="emerald" className="font-mono text-[11px]">
                          {project.highlightMetric}
                        </Badge>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {project.date}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem]">
                          {project.title}
                        </h3>
                        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                          {project.summary}
                        </p>
                      </div>

                      {project.liveLink && (
                        <Button size="sm" className="shrink-0 group/live" asChild>
                          <a
                            href={project.liveLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="size-3.5" />
                            <span>{project.liveLink.label}</span>
                            <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
                          </a>
                        </Button>
                      )}
                    </div>

                    {/* Detailed Key Metrics Strip */}
                    <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {project.keyMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-border/65 bg-background/60 px-3.5 py-2.5"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            {m.label}
                          </div>
                          <div className="mt-0.5 font-mono text-xs font-semibold text-foreground">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Problem -> Architecture -> Outcome */}
                    <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                      {/* Left: Challenge + Outcome */}
                      <div className="space-y-4 lg:col-span-5">
                        <div className="rounded-xl border border-border/70 bg-muted/30 p-4">
                          <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            <Compass className="size-3.5 text-primary" />
                            <span>The Challenge</span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                            {project.challenge}
                          </p>
                        </div>

                        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4">
                          <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="size-3.5" />
                            <span>Measured Outcome</span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                            {project.outcome}
                          </p>
                        </div>
                      </div>

                      {/* Right: Engineering Breakdown */}
                      <div className="lg:col-span-7">
                        <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                          Architecture &amp; Implementation
                        </div>
                        <ul className="space-y-3">
                          {project.bullets.map((bullet) => (
                            <li
                              key={bullet.label}
                              className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                            >
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/75" />
                              <span>
                                <strong className="font-semibold text-foreground">
                                  {bullet.label}:
                                </strong>{' '}
                                {bullet.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 bg-muted/25 px-6 py-4 sm:px-8">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="font-mono text-[11px]"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.id === 'mahabharata-rag' && (
                        <Button variant="ghost" size="sm" asChild>
                          <a href="#architecture">
                            <span>Inspect Pipeline</span>
                            <ArrowDownRight className="size-3.5" />
                          </a>
                        </Button>
                      )}
                      {project.liveLink && (
                        <Button variant="outline" size="sm" asChild>
                          <a
                            href={project.liveLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="size-3.5" />
                            <span>{project.liveLink.label}</span>
                          </a>
                        </Button>
                      )}
                      <Button
                        variant="secondary"
                        size="sm"
                        className="group/btn"
                        asChild
                      >
                        <a
                          href={project.link.href}
                          target={project.link.external ? '_blank' : undefined}
                          rel={
                            project.link.external
                              ? 'noopener noreferrer'
                              : undefined
                          }
                        >
                          {project.link.external ? (
                            <Github className="size-3.5" />
                          ) : (
                            <Briefcase className="size-3.5" />
                          )}
                          <span>{project.link.label}</span>
                          <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

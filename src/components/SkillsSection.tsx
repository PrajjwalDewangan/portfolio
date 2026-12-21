import { AnimatePresence, motion } from 'framer-motion'
import { Brain, Code2, Compass, Layers } from 'lucide-react'
import { useState } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { TOOL_CATEGORIES, type ToolCategory } from '@/data/portfolio'
import { cn } from '@/lib/utils'

const CATEGORY_ICONS: Record<ToolCategory['id'], typeof Code2> = {
  languages: Code2,
  frameworks: Layers,
  aiml: Brain,
  concepts: Compass,
}

const FILTER_OPTIONS: Array<{ id: 'all' | ToolCategory['id']; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'aiml', label: 'AI / ML' },
  { id: 'concepts', label: 'Concepts' },
]

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<'all' | ToolCategory['id']>(
    'all'
  )

  const visibleCategories =
    activeFilter === 'all'
      ? TOOL_CATEGORIES
      : TOOL_CATEGORIES.filter((cat) => cat.id === activeFilter)

  return (
    <section id="tools" className="border-b border-border/60 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-2">
          <SectionHeading
            index="04"
            eyebrow="Technical Stack"
            title="Tools Behind the Work"
            italicWord="Tools"
            description="The languages, frameworks, AI/ML stack, and engineering concepts used across my production systems and research."
          />

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-1.5 pb-12">
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeFilter === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveFilter(opt.id)}
                  className={cn(
                    'relative rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    isSelected
                      ? 'border-primary/40 text-primary-foreground'
                      : 'border-border/70 bg-card/60 text-muted-foreground hover:text-foreground hover:border-foreground/20'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tools-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          layout
          className={cn(
            'grid grid-cols-1 gap-6',
            activeFilter === 'all' ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id]
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SpotlightCard className="h-full">
                    <div className="p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4 border-b border-border/60 pb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex size-9 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                            <Icon className="size-4" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold tracking-tight text-foreground">
                              {category.title}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {category.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs text-muted-foreground">
                          {category.items.length} items
                        </span>
                      </div>

                      <div
                        className={cn(
                          'mt-4 grid gap-2.5',
                          activeFilter === 'all'
                            ? 'grid-cols-1'
                            : 'grid-cols-1 md:grid-cols-2'
                        )}
                      >
                        {category.items.map((item) => (
                          <div
                            key={item.name}
                            className="rounded-lg border border-border/60 bg-background/60 px-3.5 py-2.5 transition-colors hover:border-primary/35 hover:bg-background/90"
                          >
                            <div className="text-sm font-semibold text-foreground">
                              {item.name}
                            </div>
                            <div className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                              {item.context}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

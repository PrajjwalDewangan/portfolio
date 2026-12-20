import { motion } from 'framer-motion'
import { Building2, MapPin } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { EXPERIENCES } from '@/data/portfolio'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-border/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Work History"
          italicWord="History"
          description="Hands-on work across healthcare AI systems and programmatic advertising analytics."
        />

        <div className="relative space-y-6 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-border/80 sm:before:left-[19px]">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-10 sm:pl-12"
            >
              {/* Timeline Node */}
              <span
                className={
                  exp.current
                    ? 'absolute left-[9px] top-7 flex size-3.5 items-center justify-center rounded-full border-2 border-primary bg-background ring-4 ring-primary/15 sm:left-[13px]'
                    : 'absolute left-[10px] top-7 size-3 rounded-full border-2 border-muted-foreground/60 bg-background sm:left-[14px]'
                }
              />

              <SpotlightCard>
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <Badge variant="emerald" className="font-mono text-[10px]">
                            Current
                          </Badge>
                        )}
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5 font-medium text-foreground/90">
                          <Building2 className="size-3.5 text-primary" />
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs">
                          <MapPin className="size-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-muted-foreground">
                      {exp.date}
                    </span>
                  </div>

                  {exp.impactHighlights && exp.impactHighlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exp.impactHighlights.map((highlight) => (
                        <Badge
                          key={highlight}
                          variant="accent"
                          className="font-mono text-[11px]"
                        >
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                    {exp.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="font-mono text-[11px]"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

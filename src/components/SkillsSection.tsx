import { motion } from 'framer-motion'
import { Brain, Cloud, Code2, Search, Server, Wrench } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { SKILL_GROUPS } from '@/data/portfolio'

const GROUP_ICONS: Record<string, typeof Brain> = {
  'ai-llms': Brain,
  retrieval: Search,
  backend: Server,
  data: Cloud,
  languages: Code2,
  tools: Wrench,
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border/60 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Capabilities"
          title="Technical Stack"
          italicWord="Stack"
          description="Languages, retrieval engines, evaluation tooling, and cloud infrastructure used across my projects."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard className="h-full">
                  <div className="p-6">
                    <div className="mb-4 flex items-center gap-2.5">
                      <div className="flex size-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                        <Icon className="size-4" />
                      </div>
                      <h3 className="font-semibold tracking-tight text-foreground">
                        {group.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="font-normal text-xs py-1 px-2.5 transition-colors hover:border-primary/40 hover:text-foreground"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

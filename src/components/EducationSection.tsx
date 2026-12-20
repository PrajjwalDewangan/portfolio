import { motion } from 'framer-motion'
import { Award, CheckCircle2, GraduationCap } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { CERTIFICATIONS, EDUCATION } from '@/data/portfolio'

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-border/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Education & Certifications"
          italicWord="Certifications"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Formal Education */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <GraduationCap className="size-4 text-primary" />
              <span>Formal Education</span>
            </div>

            <SpotlightCard className="flex-1">
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="accent" className="font-mono text-xs">
                      {EDUCATION.period}
                    </Badge>
                    <Badge variant="emerald" className="font-mono text-xs">
                      GPA: {EDUCATION.gpa}
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
                    {EDUCATION.institution}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-foreground/90">
                    {EDUCATION.degree}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {EDUCATION.specialization}
                  </p>
                </div>

                <div className="mt-8 border-t border-border/60 pt-4 font-mono text-xs text-muted-foreground">
                  Pune, India &bull; Honors Track in Artificial Intelligence &amp; Machine Learning
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Award className="size-4 text-primary" />
              <span>Certifications</span>
            </div>

            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <SpotlightCard key={cert.title}>
                  <div className="flex items-start justify-between gap-4 p-5">
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {cert.issuer}
                      </p>
                      <p className="mt-2 font-mono text-xs text-muted-foreground">
                        {cert.date}
                      </p>
                    </div>
                    {cert.verified && (
                      <Badge
                        variant="emerald"
                        className="shrink-0 font-mono text-[10px]"
                      >
                        <CheckCircle2 className="size-3" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { CERTIFICATIONS, EDUCATION, PUBLICATIONS } from '@/data/portfolio'

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-border/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education & Research"
          title="Education, Publications & Certifications"
          italicWord="Publications"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Formal Education + Published Research */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <GraduationCap className="size-4 text-primary" />
                <span>Formal Education</span>
              </div>

              <SpotlightCard>
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="accent" className="font-mono text-xs">
                      {EDUCATION.period}
                    </Badge>
                    <Badge variant="emerald" className="font-mono text-xs">
                      GPA: {EDUCATION.gpa}
                    </Badge>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {EDUCATION.institution}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-foreground/90">
                    {EDUCATION.degree}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {EDUCATION.specialization}
                  </p>
                </div>
              </SpotlightCard>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <BookOpen className="size-4 text-primary" />
                <span>Peer-Reviewed Publication</span>
              </div>

              {PUBLICATIONS.map((pub) => (
                <SpotlightCard key={pub.doi}>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="accent" className="font-mono text-[11px]">
                        {pub.journal}
                      </Badge>
                      <span className="font-mono text-xs text-muted-foreground">
                        {pub.year}
                      </span>
                    </div>

                    <h4 className="mt-3 text-base font-bold leading-snug text-foreground">
                      {pub.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {pub.authors}
                    </p>

                    <a
                      href={pub.doi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary hover:underline"
                    >
                      <span>View Published Paper (DOI)</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>

          {/* Right: Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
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

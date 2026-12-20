import { motion } from 'framer-motion'

interface SectionHeadingProps {
  index?: string
  eyebrow: string
  title: string
  italicWord?: string
  description?: string
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  italicWord,
  description,
}: SectionHeadingProps) {
  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title
    }
    const [before, after] = title.split(italicWord)
    return (
      <>
        {before}
        <span className="editorial-italic font-normal text-primary">
          {italicWord}
        </span>
        {after}
      </>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-2xl"
    >
      <div className="flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {index && (
          <span className="rounded border border-border/80 bg-muted/60 px-1.5 py-0.5 text-primary">
            {index}
          </span>
        )}
        <span>{eyebrow}</span>
        <span className="h-px flex-1 max-w-[72px] bg-border/80" />
      </div>

      <h2 className="mt-3.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
        {renderTitle()}
      </h2>

      {description && (
        <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-[1.02rem]">
          {description}
        </p>
      )}
    </motion.div>
  )
}

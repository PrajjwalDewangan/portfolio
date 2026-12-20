import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Database,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { KineticCounter } from '@/components/KineticCounter'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { METRICS, PROFILE } from '@/data/portfolio'
import { cn } from '@/lib/utils'

interface HeroProps {
  onOpenResume: () => void
}

const TELEMETRY_NODES = [
  { label: 'Multi-Query Reformulation', value: '3 variants', status: 'active' },
  { label: 'ChromaDB Dense + BM25 Sparse', value: '13,800 chunks', status: 'active' },
  { label: 'Reciprocal Rank Fusion (k=60)', value: '34 merged', status: 'active' },
  { label: 'Cross-Encoder Reranker', value: '0.968 top-1', status: 'active' },
  { label: 'LLM-as-a-Judge Faithfulness', value: '0.96 / 1.0', status: 'verified' },
]

const MARQUEE_ITEMS = [
  'HYBRID RAG PIPELINES',
  'CHROMADB + BM25',
  'RECIPROCAL RANK FUSION',
  'CROSS-ENCODER RERANKING',
  'LLM-AS-A-JUDGE EVALUATION',
  'CLINICAL BIOMARKER AI',
  'SNOWFLAKE CORTEX ANALYST',
  'DBT DATA MODELING',
  'FASTAPI + DOCKER',
  'LLAMA 3.1 • GROQ',
]

export function Hero({ onOpenResume }: HeroProps) {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [pulseIndex, setPulseIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % TELEMETRY_NODES.length)
    }, 1400)
    return () => clearInterval(interval)
  }, [])

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email)
    setCopiedEmail(true)
    toast.success('Email copied to clipboard')
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border/60"
    >
      {/* Ambient architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,#000_55%,transparent_100%)] opacity-55 dark:opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[460px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-primary/20 via-indigo-500/12 to-cyan-500/15 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 pt-14 pb-14 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
        {/* Editorial Issue Bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
        >
          <div className="flex items-center gap-3">
            <span className="text-foreground font-semibold">PORTFOLIO // 2026</span>
            <span className="text-border">/</span>
            <span>AI &amp; RETRIEVAL SYSTEMS</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium normal-case tracking-normal text-emerald-700 dark:text-emerald-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {PROFILE.availability}
          </div>
        </motion.div>

        <div
          id="about"
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
        >
          {/* Left Column: Oversized Editorial Display */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden pb-3 -mb-3">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl font-bold tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.6rem] leading-[1.1] lg:leading-[1.08]"
              >
                Prajjwal{' '}
                <span className="editorial-italic font-normal text-primary pr-1">
                  Dewangan
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-xl font-medium tracking-tight text-muted-foreground sm:text-2xl"
            >
              Engineering{' '}
              <span className="editorial-italic text-[1.15em] text-foreground">
                deterministic
              </span>{' '}
              LLM &amp; Hybrid RAG systems built for production.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[1.02rem]"
            >
              I architect production-grade{' '}
              <span className="font-medium text-foreground">
                LLM applications
              </span>
              ,{' '}
              <span className="font-medium text-foreground">
                hybrid retrieval (RAG)
              </span>{' '}
              pipelines, and end-to-end data workflows across structured and
              unstructured corpora. Currently engineering clinical decision
              support systems at{' '}
              <span className="font-medium text-foreground">Healthigrity</span>,
              translating laboratory biomarker panels into grounded risk
              classifications and patient-ready insights.
            </motion.p>

            {/* Primary Kinetic Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button size="lg" className="group" asChild>
                <a href="#projects">
                  <span>View Projects</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <a href="#architecture">
                  <Layers className="size-4" />
                  <span>RAG Pipeline</span>
                </a>
              </Button>
              <Button variant="outline" size="lg" onClick={onOpenResume}>
                <FileText className="size-4" />
                <span>Resume</span>
              </Button>
            </motion.div>

            {/* Direct Links Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-muted-foreground"
            >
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
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground cursor-pointer"
              >
                <Mail className="size-4" />
                <span>{PROFILE.email}</span>
                {copiedEmail ? (
                  <Check className="size-3.5 text-emerald-500" />
                ) : (
                  <Copy className="size-3 opacity-60" />
                )}
              </button>
              <a
                href={`tel:${PROFILE.phoneRaw}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Phone className="size-4" />
                <span>{PROFILE.phone}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Live Kinetic System Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="shadow-2xl shadow-black/8 dark:shadow-black/40">
              <div className="flex items-center justify-between border-b border-border/70 bg-muted/40 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-rose-500/75" />
                  <span className="size-2.5 rounded-full bg-amber-500/75" />
                  <span className="size-2.5 rounded-full bg-emerald-500/75" />
                  <span className="ml-1.5 font-mono text-[11px] font-medium text-muted-foreground">
                    rag_pipeline.spec
                  </span>
                </div>
                <Badge variant="accent" className="font-mono text-[10px]">
                  <Sparkles className="size-3" />
                  Live Trace
                </Badge>
              </div>

              <div className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Active Architecture
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      Hybrid Retrieval + Judge Harness
                    </p>
                  </div>
                  <div className="flex size-9 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                    <Cpu className="size-4" />
                  </div>
                </div>

                <div className="space-y-2">
                  {TELEMETRY_NODES.map((node, idx) => {
                    const isPulsing = idx === pulseIndex
                    return (
                      <div
                        key={node.label}
                        className={cn(
                          'flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition-all duration-300',
                          isPulsing
                            ? 'border-primary/50 bg-primary/10 shadow-xs translate-x-0.5'
                            : 'border-border/60 bg-background/60'
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={cn(
                              'size-1.5 rounded-full transition-colors',
                              isPulsing ? 'bg-primary animate-pulse' : 'bg-muted-foreground/40'
                            )}
                          />
                          <span className="font-mono text-[10px] text-muted-foreground">
                            0{idx + 1}
                          </span>
                          <span className="truncate font-medium text-foreground/90">
                            {node.label}
                          </span>
                        </div>
                        <span
                          className={
                            node.status === 'verified'
                              ? 'shrink-0 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400'
                              : 'shrink-0 font-mono text-[11px] text-primary'
                          }
                        >
                          {node.value}
                        </span>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between rounded-lg border border-border/60 bg-muted/35 px-3 py-2.5 text-[11px] font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Database className="size-3.5 text-primary" />
                    Llama-3.1-8B • Groq
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="size-3.5" />
                    0 Hallucinations
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Kinetic Counter Metrics Grid */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 + i * 0.07 }}
            >
              <SpotlightCard className="h-full bg-card/60">
                <div className="p-5">
                  <div className="font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    <KineticCounter value={metric.value} />
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-foreground/90">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {metric.sublabel}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Kinetic Marquee Ticker */}
      <div className="border-t border-border/60 bg-muted/25 py-3 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8 font-mono text-[11px] font-medium tracking-[0.16em] text-muted-foreground">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span className="transition-colors hover:text-foreground">{item}</span>
              <span className="size-1 rounded-full bg-primary/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  GitMerge,
  Layers,
  Loader2,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import {
  PIPELINE_STAGES,
  RAG_SIMULATIONS,
  type RagSimulationCase,
} from '@/data/portfolio'
import { cn } from '@/lib/utils'

const STAGE_ICONS = [Sparkles, Search, GitMerge, Layers, CheckCircle2]

function synthesizeCustomCase(rawQuery: string): RagSimulationCase {
  const clean = rawQuery.trim()
  const keywords = clean
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 3)
    .slice(0, 3)
  const focus = keywords.length > 0 ? keywords.join(' ') : clean
  return {
    id: 'custom-query',
    label: 'Custom Query',
    query: clean,
    variants: [
      `${focus} contextual evidence`,
      `Primary citations regarding ${focus}`,
      `Detailed breakdown of ${clean.toLowerCase()}`,
    ],
    denseCount: 20,
    sparseCount: 20,
    mergedCount: 33,
    top1Source: 'Retrieved Corpus Chunk #4,812 (Semantic + BM25 Match)',
    crossEncoderScore: 0.947,
    generation: `Synthesized a grounded, citation-backed answer for "${clean}" strictly constrained to top-5 cross-encoder reranked passages with zero extrapolated claims.`,
    faithfulness: 0.96,
    relevance: 0.95,
    latencyMs: 404,
  }
}

export function RagArchitecture() {
  const [activeStage, setActiveStage] = useState(0)
  const [selectedSim, setSelectedSim] = useState<RagSimulationCase>(
    RAG_SIMULATIONS[0]
  )
  const [customInput, setCustomInput] = useState('')
  const [traceStep, setTraceStep] = useState<number>(5)
  const [isRunning, setIsRunning] = useState(false)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  const runLiveTrace = (simCase: RagSimulationCase) => {
    clearTimers()
    setSelectedSim(simCase)
    setIsRunning(true)
    setTraceStep(0)
    setActiveStage(0)

    const delays = [180, 420, 680, 960, 1240]
    delays.forEach((ms, idx) => {
      const id = window.setTimeout(() => {
        setTraceStep(idx + 1)
        setActiveStage(idx)
        if (idx === delays.length - 1) {
          setIsRunning(false)
        }
      }, ms)
      timersRef.current.push(id)
    })
  }

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!customInput.trim()) return
    const generated = synthesizeCustomCase(customInput)
    runLiveTrace(generated)
  }

  return (
    <section
      id="architecture"
      className="border-b border-border/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Architecture Deep Dive"
          title="Inside the Hybrid RAG Pipeline"
          italicWord="Hybrid RAG"
          description="A closer look at how the Mahabharata RAG system combines query expansion, parallel dense + sparse retrieval, RRF fusion, cross-encoder reranking, and LLM-as-a-Judge evaluation."
        />

        {/* Interactive 5-Stage Pipeline Stepper + Detail */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Spring-Animated Stage Selector Rail */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {PIPELINE_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx] ?? Layers
              const isSelected = activeStage === idx
              const isTracingThis = isRunning && traceStep === idx + 1
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={cn(
                    'relative group flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-colors duration-200 cursor-pointer',
                    isSelected
                      ? 'border-primary/45 bg-card/90'
                      : 'border-border/70 bg-card/45 hover:border-border hover:bg-card/80'
                  )}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="active-stage-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="pointer-events-none absolute inset-0 rounded-xl bg-primary/[0.07] ring-1 ring-primary/35"
                    />
                  )}

                  <div
                    className={cn(
                      'relative z-10 mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition-colors',
                      isSelected
                        ? 'border-primary/40 bg-primary text-primary-foreground'
                        : 'border-border bg-muted/60 text-muted-foreground group-hover:text-foreground'
                    )}
                  >
                    {isTracingThis ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Icon className="size-4" />
                    )}
                  </div>
                  <div className="relative z-10 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-muted-foreground">
                        STAGE {stage.num}
                      </span>
                      <span
                        className={cn(
                          'truncate font-mono text-[11px]',
                          isSelected
                            ? 'text-primary font-semibold'
                            : 'text-muted-foreground'
                        )}
                      >
                        {stage.badge}
                      </span>
                    </div>
                    <p
                      className={cn(
                        'mt-1 text-sm font-semibold leading-snug',
                        isSelected ? 'text-foreground' : 'text-foreground/85'
                      )}
                    >
                      {stage.title}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right: Active Stage Deep Dive */}
          <div className="lg:col-span-7 flex flex-col">
            <SpotlightCard className="flex-1">
              <div className="flex h-full flex-col justify-between p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={PIPELINE_STAGES[activeStage].id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Badge variant="accent" className="font-mono text-xs">
                        Stage {PIPELINE_STAGES[activeStage].num} of 05
                      </Badge>
                      <span className="font-mono text-xs font-medium text-muted-foreground">
                        {PIPELINE_STAGES[activeStage].badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      {PIPELINE_STAGES[activeStage].title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[0.98rem]">
                      {PIPELINE_STAGES[activeStage].description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {PIPELINE_STAGES[activeStage].tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="font-mono text-[11px]"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Kinetic Pipeline Progress Rail */}
                <div className="mt-10 border-t border-border/70 pt-5">
                  <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span>PIPELINE EXECUTION PROGRESS</span>
                    <span className="text-foreground font-semibold">
                      {Math.round(
                        ((activeStage + 1) / PIPELINE_STAGES.length) * 100
                      )}
                      %
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {PIPELINE_STAGES.map((stage, i) => (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setActiveStage(i)}
                        aria-label={`Select stage ${stage.num}`}
                        className="group py-1 cursor-pointer"
                      >
                        <div
                          className={cn(
                            'h-1.5 rounded-full transition-all duration-300',
                            i <= activeStage
                              ? 'bg-primary'
                              : 'bg-muted group-hover:bg-muted-foreground/35'
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Interactive Live RAG Test Bench */}
        <SpotlightCard className="mt-8 shadow-xl shadow-black/5 dark:shadow-black/30">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-muted/40 px-5 py-3.5">
            <div className="flex items-center gap-2 font-mono text-xs font-medium text-foreground">
              <Terminal className="size-4 text-primary" />
              <span>Interactive RAG Pipeline Test Bench</span>
              {isRunning && (
                <Badge variant="accent" className="ml-1 font-mono text-[10px]">
                  <Loader2 className="size-3 animate-spin" />
                  Executing Stage 0{Math.min(5, traceStep + 1)}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Zap className="size-3.5 text-amber-500" />
                openai/gpt-oss-120b &bull; Groq SSE Engine
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => runLiveTrace(selectedSim)}
                disabled={isRunning}
                className="h-7 px-2.5 font-mono text-[11px]"
              >
                {isRunning ? (
                  <Loader2 className="size-3 animate-spin" />
                ) : (
                  <RotateCcw className="size-3" />
                )}
                <span>Replay Trace</span>
              </Button>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {/* Preset Query Pills + Custom Query Runner */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between mb-5">
              <div className="flex flex-wrap gap-1.5">
                {RAG_SIMULATIONS.map((sim, idx) => {
                  const isActive = selectedSim.id === sim.id
                  return (
                    <button
                      key={sim.id}
                      type="button"
                      onClick={() => runLiveTrace(sim)}
                      className={cn(
                        'relative rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer',
                        isActive
                          ? 'border-primary/40 text-primary-foreground'
                          : 'border-border/70 bg-background/60 text-muted-foreground hover:text-foreground hover:border-foreground/20'
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="rag-sim-tab"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-primary"
                        />
                      )}
                      <span className="relative z-10">
                        Query {idx + 1}: {sim.label}
                      </span>
                    </button>
                  )
                })}
              </div>

              <form
                onSubmit={handleCustomSubmit}
                className="flex w-full gap-2 lg:w-auto lg:min-w-[310px]"
              >
                <Input
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Try your own query..."
                  className="h-8.5 text-xs font-mono"
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={isRunning || !customInput.trim()}
                  className="h-8.5 px-3 font-mono text-xs"
                >
                  <Play className="size-3" />
                  <span>Run</span>
                </Button>
              </form>
            </div>

            {/* Live Streaming Trace Output */}
            <div className="rounded-xl border border-border/70 bg-background/85 p-4 font-mono text-xs sm:p-5">
              {/* Prompt Header */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-primary font-bold">$</span>
                  <span className="font-sans text-sm font-medium text-foreground">
                    {selectedSim.query}
                  </span>
                </div>
                <Badge variant="outline" className="font-mono text-[11px]">
                  {isRunning ? 'streaming...' : `${selectedSim.latencyMs}ms`}
                </Badge>
              </div>

              {/* Staged Trace Rows */}
              <div className="space-y-3.5">
                {/* Step 1: Query Variants */}
                <motion.div
                  initial={false}
                  animate={{ opacity: traceStep >= 1 ? 1 : 0.25, y: traceStep >= 1 ? 0 : 4 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-1.5 sm:grid-cols-12"
                >
                  <span className="sm:col-span-3 text-muted-foreground font-semibold">
                    01 Query Variants
                  </span>
                  <div className="sm:col-span-9 flex flex-wrap gap-1.5">
                    {selectedSim.variants.map((v) => (
                      <span
                        key={v}
                        className="rounded-md border border-border/70 bg-muted/50 px-2 py-0.5 text-[11px] text-foreground/90"
                      >
                        &ldquo;{v}&rdquo;
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Step 2 & 3: Candidate Pool */}
                <motion.div
                  initial={false}
                  animate={{ opacity: traceStep >= 2 ? 1 : 0.2, y: traceStep >= 2 ? 0 : 4 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-1.5 sm:grid-cols-12"
                >
                  <span className="sm:col-span-3 text-muted-foreground font-semibold">
                    02-03 RRF Pool
                  </span>
                  <span className="sm:col-span-9 text-foreground/90">
                    Dense int8 NumPy ({selectedSim.denseCount}) + SQLite FTS5 (
                    {selectedSim.sparseCount}) &rarr;{' '}
                    <span className="text-primary font-semibold">
                      {selectedSim.mergedCount} unique merged chunks
                    </span>
                  </span>
                </motion.div>

                {/* Step 4: Cross-Encoder Rerank */}
                <motion.div
                  initial={false}
                  animate={{ opacity: traceStep >= 4 ? 1 : 0.2, y: traceStep >= 4 ? 0 : 4 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-1.5 sm:grid-cols-12"
                >
                  <span className="sm:col-span-3 text-muted-foreground font-semibold">
                    04 Rerank Top-1
                  </span>
                  <span className="sm:col-span-9 text-foreground/90">
                    {selectedSim.top1Source}{' '}
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      (Listwise Rerank: {selectedSim.crossEncoderScore.toFixed(3)})
                    </span>
                  </span>
                </motion.div>

                {/* Step 5: Generation */}
                <motion.div
                  initial={false}
                  animate={{ opacity: traceStep >= 5 ? 1 : 0.2, y: traceStep >= 5 ? 0 : 4 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-1.5 sm:grid-cols-12"
                >
                  <span className="sm:col-span-3 text-muted-foreground font-semibold">
                    05 Generation
                  </span>
                  <span className="sm:col-span-9 font-sans text-xs leading-relaxed text-foreground/90">
                    {selectedSim.generation}
                  </span>
                </motion.div>

                {/* Evaluation Score Gauges */}
                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border/60 pt-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-border/60 bg-muted/30 p-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground">
                        LLM-as-a-Judge Faithfulness
                      </span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {traceStep >= 5
                          ? `${selectedSim.faithfulness.toFixed(2)} / 1.0`
                          : 'scoring...'}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width:
                            traceStep >= 5
                              ? `${selectedSim.faithfulness * 100}%`
                              : '0%',
                        }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="rounded-lg border border-border/60 bg-muted/30 p-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground">
                        Answer Relevance Score
                      </span>
                      <span className="font-bold text-primary">
                        {traceStep >= 5
                          ? `${selectedSim.relevance.toFixed(2)} / 1.0`
                          : 'scoring...'}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width:
                            traceStep >= 5
                              ? `${selectedSim.relevance * 100}%`
                              : '0%',
                        }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  )
}

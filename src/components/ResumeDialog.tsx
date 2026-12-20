import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
} from '@/data/portfolio'

interface ResumeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ResumeDialog({ open, onOpenChange }: ResumeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex flex-col max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Prajjwal Dewangan — Resume</DialogTitle>
          <DialogDescription>
            ATS-friendly single-page view. Click Print / Save as PDF to export cleanly.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto bg-muted/40 p-4 sm:p-6">
          <div
            id="resume-print-area"
            className="mx-auto max-w-[780px] rounded-lg border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-9"
          >
            {/* Header */}
            <div className="border-b border-slate-300 pb-4 text-center">
              <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                PRAJJWAL DEWANGAN
              </h1>
              <p className="mt-1.5 text-xs text-slate-600">
                {PROFILE.phone} &bull;{' '}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-indigo-700 hover:underline"
                >
                  {PROFILE.email}
                </a>{' '}
                &bull;{' '}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-700 hover:underline"
                >
                  LinkedIn
                </a>{' '}
                &bull;{' '}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-700 hover:underline"
                >
                  GitHub
                </a>
              </p>
            </div>

            {/* Summary */}
            <div className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                Professional Summary
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {PROFILE.resumeSummary}
              </p>
            </div>

            {/* Technical Skills */}
            <div className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                Technical Skills
              </h2>
              <div className="mt-2 space-y-1 text-xs leading-relaxed text-slate-700">
                <p>
                  <strong className="text-slate-900">Programming:</strong> Python, SQL
                </p>
                <p>
                  <strong className="text-slate-900">AI &amp; LLMs:</strong> RAG Pipelines, Prompt Engineering, LLM Evaluation, Generative AI
                </p>
                <p>
                  <strong className="text-slate-900">Backend &amp; APIs:</strong> FastAPI, REST APIs, API Integration
                </p>
                <p>
                  <strong className="text-slate-900">Retrieval &amp; AI Systems:</strong> Embeddings, Vector Search, ChromaDB, Hybrid Retrieval, Cross-Encoder Reranking
                </p>
                <p>
                  <strong className="text-slate-900">Data &amp; Infrastructure:</strong> PySpark, Databricks, Snowflake, dbt, Docker
                </p>
                <p>
                  <strong className="text-slate-900">Development Tools:</strong> Git, GitHub, Hugging Face Spaces
                </p>
              </div>
            </div>

            {/* Experience */}
            <div className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                Professional Experience
              </h2>
              <div className="mt-2.5 space-y-3">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.company}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-semibold text-slate-900">
                      <span>
                        {exp.role}, {exp.company}
                        {exp.location === 'Bengaluru, India' ? ', Bengaluru' : ''}
                      </span>
                      <span className="font-mono text-[11px] font-normal text-slate-600">
                        {exp.date}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                Projects
              </h2>
              <div className="mt-2.5 space-y-3">
                {PROJECTS.slice(0, 3).map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-semibold text-slate-900">
                      <span>{proj.title} | GitHub</span>
                      <span className="font-mono text-[11px] font-normal text-slate-600">
                        {proj.date}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                      {proj.bullets.map((b) => (
                        <li key={b.label}>
                          <strong className="text-slate-900">{b.label}:</strong> {b.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                Education
              </h2>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs font-semibold text-slate-900">
                <span>{EDUCATION.institution}</span>
                <span className="font-mono text-[11px] font-normal text-slate-600">
                  {EDUCATION.period}
                </span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-700">
                <span>{EDUCATION.degree}</span>
                <span className="font-mono text-[11px]">GPA: {EDUCATION.gpa}</span>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-4">
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                Courses &amp; Certifications
              </h2>
              <div className="mt-2 space-y-1">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-700"
                  >
                    <span>
                      <strong className="text-slate-900">{cert.title}</strong> – {cert.issuer}
                    </span>
                    <span className="font-mono text-[11px] text-slate-600">
                      {cert.date.replace(/^(Issued:|Completed:)\s*/i, '')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={() => window.print()}>
            <Printer className="size-4" />
            <span>Print / Save as PDF</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

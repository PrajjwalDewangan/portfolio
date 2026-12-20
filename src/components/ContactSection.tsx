import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'
import { Input, Label, Textarea } from '@/components/ui/input'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { PROFILE } from '@/data/portfolio'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)

  const handleCopy = (value: string, field: 'email' | 'phone', label: string) => {
    navigator.clipboard?.writeText(value)
    setCopiedField(field)
    toast.success(`${label} copied to clipboard`)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const mailtoSubject = encodeURIComponent(
      `[Portfolio Contact] ${subject.trim()} - ${name.trim()}`
    )
    const mailtoBody = encodeURIComponent(
      `Hello Prajjwal,\n\n${message.trim()}\n\nFrom: ${name.trim()}\nEmail: ${email.trim()}`
    )

    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`
    toast.success('Drafted email. Opening your default mail client...')
    setName('')
    setEmail('')
    setSubject('')
    setMessage('')
  }

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Get in Touch"
          italicWord="Touch"
          description="Open to AI Engineer, LLM Systems, and RAG roles. Reach out directly or send a message below."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
              Whether you are looking to build robust production RAG architectures,
              establish deterministic LLM evaluation harnesses, or scale your AI
              engineering workflows, feel free to connect directly.
            </p>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email', 'Email')}
                className="group flex w-full items-center justify-between rounded-xl border border-border/80 bg-card/70 px-4 py-3.5 text-left text-sm transition-all hover:border-primary/40 hover:bg-card cursor-pointer"
              >
                <span className="flex items-center gap-3 font-medium text-foreground">
                  <Mail className="size-4 text-primary" />
                  <span>{PROFILE.email}</span>
                </span>
                {copiedField === 'email' ? (
                  <Check className="size-4 text-emerald-500" />
                ) : (
                  <Copy className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  handleCopy(PROFILE.phoneRaw, 'phone', 'Phone number')
                }
                className="group flex w-full items-center justify-between rounded-xl border border-border/80 bg-card/70 px-4 py-3.5 text-left text-sm transition-all hover:border-primary/40 hover:bg-card cursor-pointer"
              >
                <span className="flex items-center gap-3 font-medium text-foreground">
                  <Phone className="size-4 text-primary" />
                  <span>{PROFILE.phone}</span>
                </span>
                {copiedField === 'phone' ? (
                  <Check className="size-4 text-emerald-500" />
                ) : (
                  <Copy className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                )}
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between rounded-xl border border-border/80 bg-card/70 px-4 py-3.5 text-sm transition-all hover:border-primary/40 hover:bg-card"
              >
                <span className="flex items-center gap-3 font-medium text-foreground">
                  <Linkedin className="size-4 text-primary" />
                  <span>{PROFILE.linkedinHandle}</span>
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between rounded-xl border border-border/80 bg-card/70 px-4 py-3.5 text-sm transition-all hover:border-primary/40 hover:bg-card"
              >
                <span className="flex items-center gap-3 font-medium text-foreground">
                  <Github className="size-4 text-primary" />
                  <span>{PROFILE.githubHandle}</span>
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </a>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpotlightCard>
              <div className="p-6 sm:p-7">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="contact-name">Name</Label>
                      <Input
                        id="contact-name"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-email">Email</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-subject">Subject</Label>
                    <Input
                      id="contact-subject"
                      placeholder="AI Engineer Role / Project Collaboration"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Hi Prajjwal, I'd like to discuss..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Send className="size-4" />
                    <span>Send Message via Email</span>
                  </Button>
                </form>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

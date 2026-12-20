import { useEffect, useState } from 'react'
import { Toaster } from 'sonner'
import { CommandPalette } from '@/components/CommandPalette'
import { ContactSection } from '@/components/ContactSection'
import { EducationSection } from '@/components/EducationSection'
import { ExperienceSection } from '@/components/ExperienceSection'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Navbar } from '@/components/Navbar'
import { ProjectsSection } from '@/components/ProjectsSection'
import { RagArchitecture } from '@/components/RagArchitecture'
import { ResumeDialog } from '@/components/ResumeDialog'
import { SkillsSection } from '@/components/SkillsSection'

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    const saved = localStorage.getItem('prajjwal_theme')
    return saved === 'light' ? 'light' : 'dark'
  })
  const [resumeOpen, setResumeOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('prajjwal_theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Subtle tactile film-grain overlay */}
      <div
        aria-hidden="true"
        className="editorial-grain pointer-events-none fixed inset-0 z-50 opacity-[0.028] dark:opacity-[0.035]"
      />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ProjectsSection />
        <RagArchitecture />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />

      <ResumeDialog open={resumeOpen} onOpenChange={setResumeOpen} />
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />
      <Toaster theme={theme} position="bottom-right" richColors />
    </div>
  )
}

export default App

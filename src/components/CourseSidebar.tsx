import { useState } from 'react'
import { NavLink, Link } from 'react-router'
import * as Dialog from '@radix-ui/react-dialog'
import { Check, Circle, Compass, LayoutDashboard, Library, Menu, Settings, Wrench, X } from 'lucide-react'
import { lessons } from '@/data/course'
import { useCourse } from '@/state/CourseContext'

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { state, storageError } = useCourse()
  const progress = Math.round((state.completedLessons.length / lessons.length) * 100)
  const mainLinks = [
    { to: '/', label: 'Today', icon: LayoutDashboard, end: true },
    { to: '/tools', label: 'Toolbox', icon: Wrench, end: false },
    { to: '/resources', label: 'Templates & research', icon: Library, end: false },
  ]

  return (
    <div className="flex h-full flex-col bg-primary text-primary-foreground">
      <div className="px-6 pb-6 pt-7">
        <Link to="/" onClick={onNavigate} className="flex min-h-11 items-center gap-3 rounded-md" aria-label="Northstar course home">
          <Compass className="h-7 w-7 text-accent" strokeWidth={1.8} aria-hidden="true" />
          <span>
            <span className="block text-lg font-extrabold leading-none tracking-[-0.04em]">northstar</span>
            <span className="mt-1 block text-[12px] font-medium text-primary-foreground/70">Dream job fieldwork</span>
          </span>
        </Link>
        <div className="mt-7">
          <div className="flex items-end justify-between gap-3">
            <span className="eyebrow text-primary-foreground/75">Course progress</span>
            <span className="text-sm font-bold text-accent">{progress}%</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-primary-foreground/20" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Course completion">
            <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <nav className="px-3" aria-label="Main navigation">
        {mainLinks.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} onClick={onNavigate} className={({ isActive }) => `mb-1 flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'bg-primary-foreground text-primary' : 'text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground'}`}>
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mx-6 my-5 h-px bg-primary-foreground/20" />
      <div className="px-6 pb-2">
        <p className="eyebrow text-primary-foreground/65">Your learning path</p>
      </div>
      <nav className="min-h-0 flex-1 overflow-y-auto px-3 pb-4" aria-label="Course lessons">
        {lessons.map(lesson => {
          const completed = state.completedLessons.includes(lesson.id)
          return (
            <NavLink key={lesson.id} to={`/lesson/${lesson.id}`} onClick={onNavigate} className={({ isActive }) => `group flex min-h-14 items-start gap-3 rounded-lg px-3 py-2.5 ${isActive ? 'bg-primary-foreground/15 text-primary-foreground' : 'text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground'}`}>
              {completed ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-label="Completed" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 opacity-55" aria-hidden="true" />}
              <span>
                <span className="block text-[12px] font-bold uppercase tracking-[0.1em] opacity-70">{String(lesson.number).padStart(2, '0')} · {lesson.phase}</span>
                <span className="mt-0.5 block text-sm font-semibold leading-5">{lesson.title}</span>
              </span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-primary-foreground/20 p-4">
        <Link to="/settings" onClick={onNavigate} className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm font-semibold text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground">
          <Settings className="h-[18px] w-[18px]" aria-hidden="true" /> Data & settings
        </Link>
        <p className="mt-2 px-2 text-[12px] leading-5 text-primary-foreground/60">
          {storageError ? 'Browser storage is unavailable. Export your work to keep it.' : 'Private by default. Saved only in this browser.'}
        </p>
      </div>
    </div>
  )
}

export function DesktopSidebar() {
  return <aside className="fixed inset-y-0 left-0 z-30 hidden w-[280px] lg:block"><SidebarContent /></aside>
}

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button className="quiet-button -ml-2 px-2.5" aria-label="Open course menu"><Menu className="h-6 w-6" /></button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/60 transition-opacity duration-200 data-[state=closed]:opacity-0 data-[state=open]:opacity-100" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-[calc(100%-48px)] max-w-[340px] shadow-2xl transition-transform duration-200 data-[state=closed]:-translate-x-full data-[state=open]:translate-x-0" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">Course navigation</Dialog.Title>
          <Dialog.Close asChild>
            <button className="absolute right-2 top-2 z-10 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20" aria-label="Close course menu"><X className="h-5 w-5" /></button>
          </Dialog.Close>
          <SidebarContent onNavigate={() => setOpen(false)} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

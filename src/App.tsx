import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Share2 } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { CourseProvider } from '@/state/CourseContext'
import { DesktopSidebar, MobileMenu } from '@/components/CourseSidebar'
import Dashboard from '@/pages/Dashboard'
import LessonView from '@/pages/LessonView'
import Tools from '@/pages/Tools'
import Resources from '@/pages/Resources'
import Settings from '@/pages/Settings'
import { lessons } from '@/data/course'
import { copyText } from '@/lib/files'

function AppShell() {
  const location = useLocation()
  const lessonId = location.pathname.startsWith('/lesson/') ? location.pathname.split('/')[2] : null
  const currentLesson = lessons.find(lesson => lesson.id === lessonId)
  const pageName = currentLesson?.title ?? ({ '/': 'Today', '/tools': 'Toolbox', '/resources': 'Templates & research', '/settings': 'Data & settings' } as Record<string, string>)[location.pathname] ?? 'Northstar'

  useEffect(() => {
    document.title = `${pageName} · Northstar`
    if (!lessonId) window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pageName, lessonId])

  const shareCourse = async () => {
    const data = { title: 'Northstar — Dream Job Fieldwork', text: 'A practical, private course for choosing and winning your next role.', url: window.location.href }
    try {
      if (navigator.share) {
        await navigator.share(data)
      } else {
        await copyText(window.location.href)
        toast.success('Course link copied to your clipboard.')
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      try {
        await copyText(window.location.href)
        toast.success('Course link copied to your clipboard.')
      } catch {
        toast.error('Sharing is unavailable. Copy the address from your browser.')
      }
    }
  }

  return (
    <div className="min-h-dvh">
      <DesktopSidebar />
      <div className="min-h-dvh lg:pl-[280px]">
        <header className="no-print sticky top-0 z-20 flex min-h-[72px] items-center justify-between gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-sm md:px-8 lg:px-10">
          <div className="flex min-w-0 items-center gap-2">
            <div className="lg:hidden"><MobileMenu /></div>
            <div className="min-w-0">
              <p className="eyebrow hidden text-muted-foreground md:block">Northstar · Dream job fieldwork</p>
              <p className="truncate text-sm font-extrabold md:mt-0.5">{pageName}</p>
            </div>
          </div>
          <button className="quiet-button shrink-0" onClick={shareCourse}><Share2 className="h-4 w-4" /><span className="hidden sm:inline">Share course</span><span className="sm:hidden">Share</span></button>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/lesson/:lessonId" element={<LessonView />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
      <Toaster position="bottom-center" duration={4000} closeButton toastOptions={{ className: 'font-sans' }} />
    </div>
  )
}

export default function App() {
  return <CourseProvider><AppShell /></CourseProvider>
}

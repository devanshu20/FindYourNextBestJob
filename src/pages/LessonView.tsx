import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Lightbulb, LockKeyhole, Printer } from 'lucide-react'
import { lessons, resourceTemplates } from '@/data/course'
import { useCourse } from '@/state/CourseContext'
import { toast } from 'sonner'

export default function LessonView() {
  const { lessonId } = useParams()
  const lesson = lessons.find(item => item.id === lessonId)
  const { state, setResponse, toggleAction, canCompleteLesson, toggleLessonComplete } = useCourse()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [lessonId])

  if (!lesson) return <Navigate to="/" replace />

  const lessonIndex = lessons.findIndex(item => item.id === lesson.id)
  const previous = lessons[lessonIndex - 1]
  const next = lessons[lessonIndex + 1]
  const completed = state.completedLessons.includes(lesson.id)
  const canComplete = canCompleteLesson(lesson.id)
  const actionCount = lesson.actions.filter((_, index) => state.actions[`${lesson.id}:${index}`]).length
  const noteCount = lesson.fields.filter(field => state.responses[`${lesson.id}:${field.id}`]?.trim()).length
  const missing = (lesson.actions.length - actionCount) + (lesson.fields.length - noteCount)

  const handleComplete = () => {
    if (!canComplete && !completed) return
    toggleLessonComplete(lesson.id)
    toast.success(completed ? 'Module reopened. Your fieldwork is still saved.' : `Module ${lesson.number} complete. Excellent fieldwork.`)
  }

  return (
    <div className="lesson-print mx-auto max-w-[1280px] px-5 py-8 md:px-10 md:py-12 lg:px-14">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
        <Link to={previous ? `/lesson/${previous.id}` : '/'} className="quiet-button -ml-3 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" /> {previous ? 'Previous module' : 'Course home'}
        </Link>
        <button className="quiet-button text-muted-foreground" onClick={() => window.print()}><Printer className="h-4 w-4" /> Print lesson</button>
      </div>

      <header className="grid gap-8 border-b border-border py-10 md:py-14 lg:grid-cols-[1.5fr_0.7fr] lg:gap-14">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold uppercase tracking-[0.13em] text-muted-foreground">
            <span className="text-foreground">Module {String(lesson.number).padStart(2, '0')}</span><span aria-hidden="true">·</span><span>{lesson.week}</span><span aria-hidden="true">·</span><span>{lesson.phase}</span>
          </div>
          <h1 className="mt-5 max-w-[14ch] text-4xl font-extrabold leading-[1.04] md:text-6xl">{lesson.title}</h1>
          <p className="reading-serif mt-5 max-w-[62ch] text-xl text-muted-foreground md:text-2xl">{lesson.subtitle}</p>
        </div>
        <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-1">
          <p className="eyebrow text-muted-foreground">By the end</p>
          <p className="mt-3 text-base font-semibold leading-7">{lesson.outcome}</p>
          <p className="mt-5 text-sm text-muted-foreground">{lesson.duration}</p>
          {completed && <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm font-bold"><CheckCircle2 className="h-4 w-4" /> Module complete</p>}
        </div>
      </header>

      <div className="grid gap-10 py-10 md:py-14 lg:grid-cols-[1fr_260px] lg:gap-16">
        <article className="min-w-0">
          {lesson.sections.map((section, index) => (
            <section key={section.heading} className={index ? 'mt-12 border-t border-border pt-12' : ''} aria-labelledby={`section-${lesson.id}-${index}`}>
              <h2 id={`section-${lesson.id}-${index}`} className="max-w-[24ch] text-2xl font-extrabold leading-tight md:text-3xl">{section.heading}</h2>
              <div className="mt-5 max-w-[70ch]">
                {section.paragraphs.map(paragraph => <p key={paragraph} className="reading-serif mt-4 first:mt-0">{paragraph}</p>)}
                {section.bullets && (
                  <ul className="mt-6 space-y-4">
                    {section.bullets.map(bullet => (
                      <li key={bullet} className="grid grid-cols-[12px_1fr] gap-3 text-base leading-7">
                        <span className="mt-[11px] block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <blockquote className="mt-7 bg-secondary p-6 md:p-7">
                    <Lightbulb className="h-6 w-6 text-foreground" aria-hidden="true" />
                    <p className="reading-serif mt-3 text-xl font-medium">{section.callout}</p>
                  </blockquote>
                )}
              </div>
            </section>
          ))}
        </article>

        <aside className="relative hidden lg:block">
          <div className="sticky top-28 border-t-2 border-foreground pt-5">
            <p className="eyebrow text-muted-foreground">Psychology in practice</p>
            <h2 className="mt-3 text-xl font-extrabold leading-tight">{lesson.concept}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{lesson.conceptDescription}</p>
            <div className="mt-8 border-t border-border pt-5">
              <p className="eyebrow text-muted-foreground">Fieldwork status</p>
              <p className="mt-3 text-sm leading-6"><strong>{actionCount}/{lesson.actions.length}</strong> actions checked</p>
              <p className="mt-1 text-sm leading-6"><strong>{noteCount}/{lesson.fields.length}</strong> field notes written</p>
            </div>
          </div>
        </aside>
      </div>

      <section className="lg:hidden mb-10 bg-secondary p-6" aria-labelledby="psychology-mobile">
        <p className="eyebrow text-muted-foreground">Psychology in practice</p>
        <h2 id="psychology-mobile" className="mt-3 text-xl font-extrabold">{lesson.concept}</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{lesson.conceptDescription}</p>
      </section>

      <section className="bg-primary text-primary-foreground" aria-labelledby="fieldwork-title">
        <div className="p-6 md:p-10 lg:p-12">
          <p className="eyebrow text-accent">Fieldwork · self-attested</p>
          <h2 id="fieldwork-title" className="mt-3 text-3xl font-extrabold md:text-4xl">Do the work. Keep the evidence.</h2>
          <p className="mt-4 max-w-[65ch] text-primary-foreground/75">Check an action only after you have done it. This is your learning record, not a performance for anyone else.</p>

          <fieldset className="mt-8 border-t border-primary-foreground/25 pt-7">
            <legend className="pr-4 text-lg font-extrabold">Action steps</legend>
            <div className="mt-5 space-y-3">
              {lesson.actions.map((action, index) => {
                const id = `action-${lesson.id}-${index}`
                const checked = Boolean(state.actions[`${lesson.id}:${index}`])
                return (
                  <label key={action} htmlFor={id} className={`flex min-h-14 cursor-pointer items-start gap-4 rounded-lg p-3 transition-colors ${checked ? 'bg-primary-foreground/15' : 'hover:bg-primary-foreground/10'}`}>
                    <input id={id} type="checkbox" checked={checked} onChange={() => toggleAction(lesson.id, index)} className="sr-only" />
                    <span className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${checked ? 'border-accent bg-accent text-accent-foreground' : 'border-primary-foreground/50'}`} aria-hidden="true">{checked && <Check className="h-4 w-4" strokeWidth={3} />}</span>
                    <span className={`text-sm leading-6 md:text-base ${checked ? 'text-primary-foreground/70 line-through decoration-primary-foreground/40' : ''}`}>{action}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-8 border-t border-primary-foreground/25 pt-7">
            <h3 className="text-lg font-extrabold">Your field notes</h3>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-primary-foreground/65"><LockKeyhole className="h-4 w-4" /> Autosaved in this browser</p>
            <div className="mt-6 grid gap-6 xl:grid-cols-2">
              {lesson.fields.map(field => (
                <label key={field.id} className="block rounded-xl bg-card p-5 text-card-foreground md:p-6">
                  <span className="block text-base font-extrabold">{field.label}</span>
                  <span className="mt-2 block text-sm leading-6 text-muted-foreground">{field.prompt}</span>
                  <textarea className="field-input mt-4 min-h-36 bg-background" value={state.responses[`${lesson.id}:${field.id}`] ?? ''} onChange={event => setResponse(lesson.id, field.id, event.target.value)} placeholder={field.placeholder} />
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-10" aria-labelledby="exit-title">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <p className="eyebrow text-muted-foreground">Exit criteria</p>
            <h2 id="exit-title" className="mt-3 text-2xl font-extrabold md:text-3xl">Before you move on, can you say…</h2>
            <ul className="mt-5 space-y-3">
              {lesson.exitCriteria.map(criterion => <li key={criterion} className="flex items-start gap-3 text-sm leading-6"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />{criterion}</li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Related templates</p>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {lesson.templateIds.map(id => {
                const template = resourceTemplates.find(item => item.id === id)
                return template ? <Link key={id} to={`/resources?template=${id}`} className="flex min-h-14 items-center justify-between gap-4 py-3 text-sm font-bold hover:text-muted-foreground">{template.title}<ArrowRight className="h-4 w-4 shrink-0 text-accent" /></Link> : null
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="no-print py-8">
        <button className={completed ? 'secondary-button' : 'primary-button'} onClick={handleComplete} disabled={!canComplete && !completed} aria-describedby="completion-help">
          {completed ? <><ArrowLeft className="h-4 w-4" /> Reopen module</> : <><Check className="h-4 w-4" /> Mark module complete</>}
        </button>
        <p id="completion-help" className="mt-3 text-sm text-muted-foreground">
          {completed ? 'You can reopen the module without losing any fieldwork.' : canComplete ? 'Your actions and field notes are ready. Complete when the exit criteria feel true.' : `${missing} ${missing === 1 ? 'item remains' : 'items remain'}: check every action and write every required field note.`}
        </p>
      </div>

      <nav className="no-print grid gap-4 border-t border-border pt-8 md:grid-cols-2" aria-label="Lesson pagination">
        {previous ? <Link to={`/lesson/${previous.id}`} className="secondary-button justify-start"><ArrowLeft className="h-4 w-4" /> {previous.title}</Link> : <span />}
        {next ? <Link to={`/lesson/${next.id}`} className="primary-button md:justify-self-end">Next: {next.title} <ArrowRight className="h-4 w-4" /></Link> : <Link to="/tools" className="primary-button md:justify-self-end">Open your Toolbox <ArrowRight className="h-4 w-4" /></Link>}
      </nav>
    </div>
  )
}

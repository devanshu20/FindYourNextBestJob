import { Link } from 'react-router'
import { ArrowRight, Check, Clock3, LockKeyhole, MoveUpRight } from 'lucide-react'
import { lessons } from '@/data/course'
import { useCourse } from '@/state/CourseContext'

export default function Dashboard() {
  const { state, updateWeeklyPlan } = useCourse()
  const nextLesson = lessons.find(lesson => !state.completedLessons.includes(lesson.id)) ?? lessons[lessons.length - 1]
  const progress = Math.round((state.completedLessons.length / lessons.length) * 100)
  const notes = Object.values(state.responses).filter(value => value.trim()).length
  const actions = Object.values(state.actions).filter(Boolean).length
  const activeOpportunities = state.opportunities.filter(item => item.stage !== 'Closed').length

  const updateOutcome = (index: number, value: string) => {
    const outcomes = [...state.weeklyPlan.outcomes]
    outcomes[index] = value
    updateWeeklyPlan({ outcomes })
  }

  return (
    <div>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-10 md:px-10 md:py-14 lg:grid-cols-[1.5fr_0.7fr] lg:items-end lg:px-14 lg:py-16">
          <div>
            <p className="eyebrow text-accent">The dream job fieldwork course</p>
            <h1 className="mt-5 max-w-[13ch] text-4xl font-extrabold leading-[1.03] md:text-6xl xl:text-7xl">Find work worth moving toward.</h1>
            <p className="mt-6 max-w-[62ch] text-base leading-7 text-primary-foreground/80 md:text-lg">
              A ten-module, self-paced course for choosing your next role through evidence—not fantasy—and building the proof, relationships, and search system to win it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to={`/lesson/${nextLesson.id}`} className="primary-button">
                {state.completedLessons.length ? 'Continue your course' : 'Start with your reality'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-2 text-sm text-primary-foreground/70"><Clock3 className="h-4 w-4" aria-hidden="true" /> 5–7 hours/week · go at your pace</span>
            </div>
          </div>
          <div className="border-t border-primary-foreground/25 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="eyebrow text-primary-foreground/65">Your progress</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-7xl font-extrabold leading-none tracking-[-0.07em] text-accent md:text-8xl">{progress}</span>
              <span className="text-2xl font-bold text-accent">%</span>
            </div>
            <p className="mt-3 text-sm text-primary-foreground/75">{state.completedLessons.length} of {lessons.length} modules complete. Completion is based on fieldwork, not time spent reading.</p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-primary-foreground/20" role="progressbar" aria-label="Overall course progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4">
          {[
            { label: 'Modules complete', value: `${state.completedLessons.length}/${lessons.length}` },
            { label: 'Field notes saved', value: notes },
            { label: 'Actions checked', value: actions },
            { label: 'Active opportunities', value: activeOpportunities },
          ].map((stat, index) => (
            <div key={stat.label} className={`px-5 py-6 md:px-8 ${index % 2 ? 'border-l' : ''} ${index > 1 ? 'border-t md:border-t-0' : ''} ${index === 2 ? 'md:border-l' : ''}`}>
              <p className="text-3xl font-extrabold tracking-[-0.05em]">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-14 lg:px-14">
        <section aria-labelledby="next-up-title" className="grid gap-8 border-b border-border pb-12 lg:grid-cols-[0.8fr_1.5fr] lg:gap-14">
          <div>
            <p className="eyebrow text-muted-foreground">Your next useful move</p>
            <h2 id="next-up-title" className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">Do the fieldwork.<br />Keep the evidence.</h2>
            <p className="mt-4 max-w-[46ch] text-muted-foreground">Each module ends with real-world actions and written decisions. Your responses remain on this device and can be exported at any time.</p>
          </div>
          <div className="bg-secondary p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              <span>{nextLesson.week}</span><span aria-hidden="true">·</span><span>{nextLesson.phase}</span><span aria-hidden="true">·</span><span>{nextLesson.duration}</span>
            </div>
            <h3 className="mt-4 text-2xl font-extrabold md:text-3xl">{nextLesson.number}. {nextLesson.title}</h3>
            <p className="reading-serif mt-3 max-w-[58ch] text-lg">{nextLesson.subtitle}</p>
            <div className="mt-5 flex items-start gap-3 border-t border-foreground/15 pt-5">
              <Check className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="text-sm leading-6"><strong>Outcome:</strong> {nextLesson.outcome}</p>
            </div>
            <Link to={`/lesson/${nextLesson.id}`} className="primary-button mt-6">Open module <MoveUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </section>

        <section aria-labelledby="weekly-title" className="grid gap-8 border-b border-border py-12 lg:grid-cols-[0.8fr_1.5fr] lg:gap-14">
          <div>
            <p className="eyebrow text-muted-foreground">This week</p>
            <h2 id="weekly-title" className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">Make the week small enough to begin.</h2>
            <p className="mt-4 max-w-[46ch] text-muted-foreground">Choose three outcomes, name the obstacle most likely to interrupt you, and rehearse your response. Everything saves automatically.</p>
            <Link to="/lesson/search-campaign" className="quiet-button mt-4 -ml-3 text-sm underline decoration-accent decoration-2 underline-offset-4">Learn the execution method <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="space-y-6">
            <fieldset>
              <legend className="text-sm font-extrabold">Three outcomes—not a page of tasks</legend>
              <div className="mt-3 space-y-3">
                {state.weeklyPlan.outcomes.map((outcome, index) => (
                  <label key={index} className="flex items-center gap-3">
                    <span className="w-5 shrink-0 text-sm font-bold text-muted-foreground">{index + 1}</span>
                    <span className="sr-only">Weekly outcome {index + 1}</span>
                    <input className="field-input" value={outcome} onChange={event => updateOutcome(index, event.target.value)} placeholder={['Complete two practitioner conversations', 'Draft three evidence-based résumé bullets', 'Run one Friday funnel review'][index]} />
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block text-sm font-extrabold">Most likely obstacle
                <textarea className="field-input mt-2 min-h-28 font-normal" value={state.weeklyPlan.obstacle} onChange={event => updateWeeklyPlan({ obstacle: event.target.value })} placeholder="When it is time to send outreach, I start rewriting instead…" />
              </label>
              <label className="block text-sm font-extrabold">My if–then response
                <textarea className="field-input mt-2 min-h-28 font-normal" value={state.weeklyPlan.ifThen} onChange={event => updateWeeklyPlan({ ifThen: event.target.value })} placeholder="If that happens, then I will send one prepared message before editing anything…" />
              </label>
            </div>
          </div>
        </section>

        <section aria-labelledby="route-title" className="py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-muted-foreground">The whole arc</p>
              <h2 id="route-title" className="mt-3 text-3xl font-extrabold md:text-4xl">Discover. Demonstrate. Land.</h2>
            </div>
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><LockKeyhole className="h-4 w-4" aria-hidden="true" /> Private browser storage</span>
          </div>
          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {(['Discover', 'Demonstrate', 'Land'] as const).map(phase => {
              const phaseLessons = lessons.filter(lesson => lesson.phase === phase)
              const done = phaseLessons.filter(lesson => state.completedLessons.includes(lesson.id)).length
              return (
                <div key={phase} className="bg-card p-6 md:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-extrabold">{phase}</h3>
                    <span className="text-sm font-bold text-muted-foreground">{done}/{phaseLessons.length}</span>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {phaseLessons.map(lesson => (
                      <li key={lesson.id}>
                        <Link to={`/lesson/${lesson.id}`} className="group flex min-h-11 items-start gap-3 rounded-md py-1 text-sm leading-5 text-muted-foreground hover:text-foreground">
                          {state.completedLessons.includes(lesson.id) ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" /> : <span className="mt-0.5 w-4 shrink-0 text-xs font-bold">{String(lesson.number).padStart(2, '0')}</span>}
                          <span className="group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">{lesson.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}

import { useMemo, useState, type FormEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import * as AlertDialog from '@radix-ui/react-alert-dialog'
import { ArrowDownUp, CalendarDays, Plus, Trash2, X } from 'lucide-react'
import { opportunityStages, useCourse } from '@/state/CourseContext'
import type { OpportunityStage } from '@/types/course'
import { toast } from 'sonner'

export default function PipelineBoard() {
  const { state, addOpportunity, updateOpportunity, deleteOpportunity } = useCourse()
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState<'All' | OpportunityStage>('All')
  const [sort, setSort] = useState<'recent' | 'followup' | 'fit'>('recent')
  const visible = useMemo(() => {
    const items = state.opportunities.filter(item => filter === 'All' || item.stage === filter)
    return [...items].sort((a, b) => {
      if (sort === 'fit') return b.fit - a.fit
      if (sort === 'followup') return (a.followUp || '9999-12-31').localeCompare(b.followUp || '9999-12-31')
      return b.createdAt.localeCompare(a.createdAt)
    })
  }, [state.opportunities, filter, sort])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const company = String(form.get('company') ?? '').trim()
    const role = String(form.get('role') ?? '').trim()
    if (!company || !role) return
    addOpportunity({
      company,
      role,
      stage: String(form.get('stage') ?? 'Research') as OpportunityStage,
      nextAction: String(form.get('nextAction') ?? '').trim(),
      followUp: String(form.get('followUp') ?? ''),
      fit: Number(form.get('fit') ?? 3),
    })
    event.currentTarget.reset()
    setOpen(false)
    toast.success(`${role} at ${company} added to your pipeline.`)
  }

  return (
    <section aria-labelledby="pipeline-title">
      <div className="grid gap-6 border-b border-border pb-8 lg:grid-cols-[1fr_0.75fr] lg:gap-12">
        <div>
          <p className="eyebrow text-muted-foreground">Tool 02 · Pipeline Board</p>
          <h2 id="pipeline-title" className="mt-3 text-3xl font-extrabold md:text-4xl">Every opportunity needs a next move.</h2>
          <p className="mt-4 max-w-[65ch] text-muted-foreground">Track relationships and applications together. Update the stage, next action, and follow-up date as you learn. Nothing is sent to an employer or a server.</p>
        </div>
        <div className="grid grid-cols-3 self-start border-y border-border py-5">
          <div><p className="text-3xl font-extrabold">{state.opportunities.length}</p><p className="text-xs text-muted-foreground">Total</p></div>
          <div><p className="text-3xl font-extrabold">{state.opportunities.filter(item => item.stage === 'Interview' || item.stage === 'Final round').length}</p><p className="text-xs text-muted-foreground">Interviewing</p></div>
          <div><p className="text-3xl font-extrabold">{state.opportunities.filter(item => item.stage === 'Offer').length}</p><p className="text-xs text-muted-foreground">Offers</p></div>
        </div>
      </div>

      <div className="no-print mt-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">Stage
            <select className="field-input mt-2 min-w-44 bg-card text-sm normal-case tracking-normal" value={filter} onChange={event => setFilter(event.target.value as 'All' | OpportunityStage)}>
              <option value="All">All stages</option>
              {opportunityStages.map(stage => <option key={stage}>{stage}</option>)}
            </select>
          </label>
          <label className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">Sort
            <select className="field-input mt-2 min-w-44 bg-card text-sm normal-case tracking-normal" value={sort} onChange={event => setSort(event.target.value as 'recent' | 'followup' | 'fit')}>
              <option value="recent">Recently added</option><option value="followup">Follow-up date</option><option value="fit">Fit score</option>
            </select>
          </label>
        </div>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild><button className="primary-button"><Plus className="h-4 w-4" /> Add opportunity</button></Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/60 transition-opacity data-[state=closed]:opacity-0 data-[state=open]:opacity-100" />
            <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-32px)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl bg-card p-6 shadow-2xl transition-opacity data-[state=closed]:opacity-0 data-[state=open]:opacity-100 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div><Dialog.Title className="text-2xl font-extrabold">Add an opportunity</Dialog.Title><Dialog.Description className="mt-2 text-sm text-muted-foreground">Start with what you know. You can update every field later.</Dialog.Description></div>
                <Dialog.Close asChild><button className="quiet-button -mr-2 -mt-2 shrink-0 px-2" aria-label="Close add opportunity dialog"><X className="h-5 w-5" /></button></Dialog.Close>
              </div>
              <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-extrabold">Company<input name="company" className="field-input mt-2" required maxLength={80} placeholder="Organization name" /></label>
                  <label className="text-sm font-extrabold">Role<input name="role" className="field-input mt-2" required maxLength={100} placeholder="Role or opportunity" /></label>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-extrabold">Stage<select name="stage" className="field-input mt-2" defaultValue="Research">{opportunityStages.map(stage => <option key={stage}>{stage}</option>)}</select></label>
                  <label className="text-sm font-extrabold">Current fit<select name="fit" className="field-input mt-2" defaultValue="3">{[1, 2, 3, 4, 5].map(score => <option key={score} value={score}>{score} / 5</option>)}</select></label>
                </div>
                <label className="block text-sm font-extrabold">Next action<textarea name="nextAction" className="field-input mt-2 min-h-24" maxLength={300} placeholder="For example: ask Ana about team success measures" /></label>
                <label className="block text-sm font-extrabold">Follow-up date<input name="followUp" type="date" className="field-input mt-2" /></label>
                <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                  <Dialog.Close asChild><button type="button" className="secondary-button">Cancel</button></Dialog.Close>
                  <button type="submit" className="primary-button">Add to pipeline</button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      {state.opportunities.length === 0 ? (
        <div className="mt-8 border-y border-border py-12 text-center">
          <ArrowDownUp className="mx-auto h-8 w-8 text-accent" aria-hidden="true" />
          <h3 className="mt-4 text-2xl font-extrabold">Your pipeline is empty by design.</h3>
          <p className="mx-auto mt-3 max-w-[52ch] text-sm leading-6 text-muted-foreground">Add a real organization, a practitioner conversation, or a role you are researching. No sample data will masquerade as your progress.</p>
          <button className="primary-button mt-6" onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Add your first opportunity</button>
        </div>
      ) : visible.length === 0 ? (
        <div className="mt-8 border-y border-border py-10 text-center"><h3 className="text-xl font-extrabold">No opportunities in this stage.</h3><button className="secondary-button mt-5" onClick={() => setFilter('All')}>Show all stages</button></div>
      ) : (
        <div className="mt-8 space-y-5" aria-live="polite">
          <p className="text-sm text-muted-foreground">Showing {visible.length} of {state.opportunities.length} opportunities</p>
          {visible.map(item => (
            <article key={item.id} className="rounded-xl border border-border bg-card p-5 md:p-6">
              <div className="grid gap-4 lg:grid-cols-[1fr_1fr_180px_auto] lg:items-start">
                <label className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">Company
                  <input className="field-input mt-2 bg-background text-base font-extrabold normal-case tracking-normal" value={item.company} maxLength={80} onChange={event => updateOpportunity(item.id, { company: event.target.value })} />
                </label>
                <label className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">Role
                  <input className="field-input mt-2 bg-background text-base normal-case tracking-normal" value={item.role} maxLength={100} onChange={event => updateOpportunity(item.id, { role: event.target.value })} />
                </label>
                <label className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">Stage
                  <select className="field-input mt-2 bg-background text-sm normal-case tracking-normal" value={item.stage} onChange={event => updateOpportunity(item.id, { stage: event.target.value as OpportunityStage })}>{opportunityStages.map(stage => <option key={stage}>{stage}</option>)}</select>
                </label>
                <AlertDialog.Root>
                  <AlertDialog.Trigger asChild><button className="quiet-button text-muted-foreground hover:text-destructive lg:mt-7" aria-label={`Delete ${item.role} at ${item.company}`}><Trash2 className="h-4 w-4" /><span className="lg:sr-only">Delete</span></button></AlertDialog.Trigger>
                  <AlertDialog.Portal>
                    <AlertDialog.Overlay className="fixed inset-0 z-40 bg-foreground/60" />
                    <AlertDialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-6 shadow-2xl">
                      <AlertDialog.Title className="text-2xl font-extrabold">Delete this opportunity?</AlertDialog.Title>
                      <AlertDialog.Description className="mt-3 text-sm leading-6 text-muted-foreground">This removes “{item.role}” at {item.company}. Your lessons and other opportunities will not be affected.</AlertDialog.Description>
                      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><AlertDialog.Cancel asChild><button className="secondary-button">Keep it</button></AlertDialog.Cancel><AlertDialog.Action asChild><button className="primary-button" onClick={() => { deleteOpportunity(item.id); toast.success('Opportunity deleted.') }}>Delete opportunity</button></AlertDialog.Action></div>
                    </AlertDialog.Content>
                  </AlertDialog.Portal>
                </AlertDialog.Root>
              </div>
              <div className="mt-4 grid gap-4 border-t border-border pt-4 md:grid-cols-[1fr_180px_140px]">
                <label className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">Next action
                  <input className="field-input mt-2 bg-background text-sm normal-case tracking-normal" value={item.nextAction} maxLength={300} onChange={event => updateOpportunity(item.id, { nextAction: event.target.value })} placeholder="What happens next?" />
                </label>
                <label className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">Follow-up
                  <span className="relative mt-2 block"><CalendarDays className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" /><input type="date" className="field-input bg-background pl-10 text-sm normal-case tracking-normal" value={item.followUp} onChange={event => updateOpportunity(item.id, { followUp: event.target.value })} /></span>
                </label>
                <label className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">Fit
                  <select className="field-input mt-2 bg-background text-sm normal-case tracking-normal" value={item.fit} onChange={event => updateOpportunity(item.id, { fit: Number(event.target.value) })}>{[1, 2, 3, 4, 5].map(score => <option key={score} value={score}>{score} / 5</option>)}</select>
                </label>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

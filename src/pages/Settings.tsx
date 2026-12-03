import * as AlertDialog from '@radix-ui/react-alert-dialog'
import { Download, FileJson, HardDrive, RotateCcw, ShieldCheck, Upload } from 'lucide-react'
import { lessons } from '@/data/course'
import { downloadText } from '@/lib/files'
import { useCourse } from '@/state/CourseContext'
import { toast } from 'sonner'

export default function Settings() {
  const { state, storageError, importState, resetAll } = useCourse()

  const exportBackup = () => {
    downloadText(`northstar-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(state, null, 2), 'application/json')
    toast.success('Course backup downloaded. Keep it somewhere private.')
  }

  const exportWorkbook = () => {
    const lessonText = lessons.map(lesson => {
      const actions = lesson.actions.map((action, index) => `${state.actions[`${lesson.id}:${index}`] ? '[x]' : '[ ]'} ${action}`).join('\n')
      const fields = lesson.fields.map(field => `${field.label}\n${state.responses[`${lesson.id}:${field.id}`]?.trim() || 'Not completed'}`).join('\n\n')
      return `MODULE ${lesson.number}: ${lesson.title}\n${'-'.repeat(lesson.title.length + 10)}\nOutcome: ${lesson.outcome}\nStatus: ${state.completedLessons.includes(lesson.id) ? 'Complete' : 'In progress'}\n\nACTIONS\n${actions}\n\nFIELD NOTES\n${fields}`
    }).join('\n\n\n')
    const pipeline = state.opportunities.length ? state.opportunities.map(item => `${item.company} — ${item.role}\nStage: ${item.stage} | Fit: ${item.fit}/5 | Follow-up: ${item.followUp || 'Not set'}\nNext: ${item.nextAction || 'Not set'}`).join('\n\n') : 'No opportunities added.'
    const decisions = state.options.map(option => `${option.name}\nPasses gates: ${option.gatesPass ? 'Yes' : 'No'}\nScores: ${state.criteria.map(criterion => `${criterion.label} ${option.scores[criterion.id] ?? 3}/5`).join('; ')}`).join('\n\n')
    const plan = state.weeklyPlan
    const content = `NORTHSTAR — MY DREAM JOB WORKBOOK\nExported ${new Date().toLocaleString()}\n\nThis file may contain private career and financial information. Store it carefully.\n\n${lessonText}\n\n\nWEEKLY PLAN\n${plan.outcomes.map((outcome, index) => `${index + 1}. ${outcome || 'Not set'}`).join('\n')}\nObstacle: ${plan.obstacle || 'Not set'}\nIf–then response: ${plan.ifThen || 'Not set'}\n\n\nDECISION STUDIO\nCriteria: ${state.criteria.map(criterion => `${criterion.label} ${criterion.weight}%`).join('; ')}\n\n${decisions}\n\n\nOPPORTUNITY PIPELINE\n${pipeline}\n`
    downloadText(`northstar-workbook-${new Date().toISOString().slice(0, 10)}.txt`, content)
    toast.success('Your complete workbook was downloaded.')
  }

  const handleImport = async (file: File | undefined, input: HTMLInputElement) => {
    if (!file) return
    if (file.size > 2_000_000) {
      toast.error('That file is too large to be a course backup.')
      input.value = ''
      return
    }
    const result = importState(await file.text())
    if (result.ok) toast.success(result.message)
    else toast.error(result.message)
    input.value = ''
  }

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-10 md:px-10 md:py-14 lg:px-14">
      <header className="border-b border-border pb-10">
        <p className="eyebrow text-muted-foreground">Data & settings</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">Your work belongs to you.</h1>
        <p className="reading-serif mt-5 max-w-[65ch] text-xl text-muted-foreground">Northstar has no account system and no server database. Your responses remain in this browser; exports let you move or preserve them.</p>
      </header>

      <section className="grid gap-8 border-b border-border py-10 md:grid-cols-[0.7fr_1.3fr]" aria-labelledby="storage-title">
        <div><HardDrive className="h-7 w-7 text-accent" /><h2 id="storage-title" className="mt-3 text-2xl font-extrabold">Local, private storage</h2></div>
        <div>
          <p className="text-sm leading-7 text-muted-foreground">Progress, field notes, decisions, and opportunities are saved in <strong className="text-foreground">this browser only</strong>. They do not sync across devices. Clearing browser data or using a private browsing session may erase them.</p>
          <p className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold ${storageError ? 'bg-destructive text-destructive-foreground' : 'bg-secondary'}`}><ShieldCheck className="h-4 w-4" />{storageError ? 'Storage unavailable—export your work now' : 'Browser storage is active'}</p>
        </div>
      </section>

      <section className="border-b border-border py-10" aria-labelledby="export-title">
        <p className="eyebrow text-muted-foreground">Take your work with you</p>
        <h2 id="export-title" className="mt-3 text-2xl font-extrabold">Export or restore</h2>
        <div className="mt-7 divide-y divide-border border-y border-border">
          <div className="grid gap-4 py-6 md:grid-cols-[1fr_auto] md:items-center">
            <div><h3 className="font-extrabold">Readable workbook</h3><p className="mt-1 text-sm text-muted-foreground">A plain-text record of every lesson response, action, scorecard, plan, and opportunity.</p></div>
            <button className="secondary-button" onClick={exportWorkbook}><Download className="h-4 w-4" /> Download workbook</button>
          </div>
          <div className="grid gap-4 py-6 md:grid-cols-[1fr_auto] md:items-center">
            <div><h3 className="font-extrabold">Restorable backup</h3><p className="mt-1 text-sm text-muted-foreground">A JSON backup that can restore your course in another browser or after clearing local data.</p></div>
            <button className="secondary-button" onClick={exportBackup}><FileJson className="h-4 w-4" /> Download backup</button>
          </div>
          <div className="grid gap-4 py-6 md:grid-cols-[1fr_auto] md:items-center">
            <div><h3 className="font-extrabold">Restore a backup</h3><p className="mt-1 text-sm text-muted-foreground">Replaces the current data in this browser. Export current work first if you want to keep it.</p></div>
            <label className="secondary-button"><Upload className="h-4 w-4" /> Choose JSON backup<input type="file" accept="application/json,.json" className="sr-only" onChange={event => handleImport(event.target.files?.[0], event.target)} /></label>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-10" aria-labelledby="offline-title">
        <p className="eyebrow text-muted-foreground">Installable & offline-capable</p>
        <h2 id="offline-title" className="mt-3 text-2xl font-extrabold">Keep the course close.</h2>
        <p className="mt-4 max-w-[70ch] text-sm leading-7 text-muted-foreground">After the first successful online visit, the published app can be installed from a supporting browser’s install or “Add to Home Screen” command. Previously loaded course pages and assets are available offline. Exported files still need to be downloaded while you have access to them.</p>
      </section>

      <section className="py-10" aria-labelledby="reset-title">
        <p className="eyebrow text-muted-foreground">Start over</p>
        <h2 id="reset-title" className="mt-3 text-2xl font-extrabold">Reset this browser’s course data</h2>
        <p className="mt-3 max-w-[65ch] text-sm leading-6 text-muted-foreground">This permanently removes lesson responses, checked actions, completion, scorecard changes, weekly plans, and opportunities from this browser.</p>
        <AlertDialog.Root>
          <AlertDialog.Trigger asChild><button className="secondary-button mt-6 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"><RotateCcw className="h-4 w-4" /> Reset all course data</button></AlertDialog.Trigger>
          <AlertDialog.Portal>
            <AlertDialog.Overlay className="fixed inset-0 z-40 bg-foreground/60" />
            <AlertDialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-6 shadow-2xl">
              <AlertDialog.Title className="text-2xl font-extrabold">Permanently reset everything?</AlertDialog.Title>
              <AlertDialog.Description className="mt-3 text-sm leading-6 text-muted-foreground">This cannot be undone unless you downloaded a backup. Consider exporting your workbook first.</AlertDialog.Description>
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><AlertDialog.Cancel asChild><button className="secondary-button">Cancel</button></AlertDialog.Cancel><AlertDialog.Action asChild><button className="primary-button" onClick={() => { resetAll(); toast.success('All local course data has been reset.') }}>Yes, reset everything</button></AlertDialog.Action></div>
            </AlertDialog.Content>
          </AlertDialog.Portal>
        </AlertDialog.Root>
      </section>
    </div>
  )
}

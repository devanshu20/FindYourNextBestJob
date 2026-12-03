import { Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { useCourse } from '@/state/CourseContext'

export default function DecisionStudio() {
  const { state, setCriterionWeight, setOptionName, setOptionScore, toggleOptionGate, addOption, removeOption } = useCourse()
  const totalWeight = state.criteria.reduce((sum, criterion) => sum + criterion.weight, 0)
  const getScore = (optionId: string) => {
    const option = state.options.find(item => item.id === optionId)
    if (!option || totalWeight === 0) return 0
    return state.criteria.reduce((sum, criterion) => sum + (option.scores[criterion.id] ?? 0) * criterion.weight, 0) / totalWeight
  }
  const eligible = state.options.filter(option => option.gatesPass)
  const leader = [...eligible].sort((a, b) => getScore(b.id) - getScore(a.id))[0]

  return (
    <section aria-labelledby="decision-studio-title">
      <div className="grid gap-6 border-b border-border pb-8 lg:grid-cols-[1fr_0.75fr] lg:gap-12">
        <div>
          <p className="eyebrow text-muted-foreground">Tool 01 · Decision Studio</p>
          <h2 id="decision-studio-title" className="mt-3 text-3xl font-extrabold md:text-4xl">Make tradeoffs visible.</h2>
          <p className="mt-4 max-w-[65ch] text-muted-foreground">Apply your nonnegotiable gates first. Then score each surviving option from 1 (poor evidence/fit) to 5 (strong evidence/fit). Adjust weights to reflect this chapter of your life.</p>
        </div>
        <div className="bg-secondary p-5 md:p-6" aria-live="polite">
          <p className="eyebrow text-muted-foreground">Current signal</p>
          {totalWeight !== 100 ? (
            <p className="mt-3 text-lg font-bold">Weights total {totalWeight}%. Set them to 100% before treating this as a final comparison.</p>
          ) : leader ? (
            <><p className="mt-3 text-2xl font-extrabold">{leader.name || 'Unnamed option'} leads at {getScore(leader.id).toFixed(2)}/5.</p><p className="mt-2 text-sm text-muted-foreground">This is a structured prompt, not an objective answer. Test whether a small weight change flips the result.</p></>
          ) : (
            <p className="mt-3 text-lg font-bold">No option currently passes your gates. Revisit the constraints or gather more options.</p>
          )}
        </div>
      </div>

      <div className="no-print mt-7 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Scores and weights save automatically.</p>
        <button className="secondary-button" onClick={addOption} disabled={state.options.length >= 4} title={state.options.length >= 4 ? 'Compare up to four options at a time' : 'Add another career option'}><Plus className="h-4 w-4" /> Add option</button>
      </div>

      <div className="mt-5 max-w-full overflow-x-auto rounded-xl border border-border bg-card [contain:paint]" tabIndex={0} aria-label="Scrollable weighted decision scorecard">
        <table className="w-full min-w-[45rem] border-collapse text-left">
          <caption className="sr-only">Weighted comparison of career options. Scores range from one to five.</caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-[240px] p-5 align-bottom">
                <span className="eyebrow text-muted-foreground">Criteria</span>
              </th>
              {state.options.map(option => (
                <th scope="col" key={option.id} className="min-w-[170px] p-4 align-top">
                  <div className="flex items-center gap-1">
                    <label className="w-full"><span className="sr-only">Option name</span><input className="field-input bg-background px-3 font-extrabold" value={option.name} onChange={event => setOptionName(option.id, event.target.value)} maxLength={45} /></label>
                    {state.options.length > 2 && <button className="quiet-button -mr-2 shrink-0 px-2 text-muted-foreground hover:text-destructive" onClick={() => removeOption(option.id)} aria-label={`Remove ${option.name || 'option'}`}><Trash2 className="h-4 w-4" /></button>}
                  </div>
                  <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-1 text-xs font-semibold">
                    <input type="checkbox" className="h-4 w-4 accent-[oklch(var(--primary))]" checked={option.gatesPass} onChange={() => toggleOptionGate(option.id)} />
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Passes my nonnegotiables
                  </label>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.criteria.map(criterion => (
              <tr key={criterion.id} className="border-b border-border last:border-b-0">
                <th scope="row" className="p-5 font-normal">
                  <span className="block text-sm font-extrabold">{criterion.label}</span>
                  <label className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">Weight
                    <input type="number" min="0" max="100" step="5" className="field-input min-h-10 w-20 bg-background px-2 py-1 text-sm" value={criterion.weight} onChange={event => setCriterionWeight(criterion.id, Math.max(0, Math.min(100, Number(event.target.value))))} aria-label={`${criterion.label} weight`} />
                    <span>%</span>
                  </label>
                </th>
                {state.options.map(option => (
                  <td key={option.id} className={`p-4 ${!option.gatesPass ? 'opacity-50' : ''}`}>
                    <label>
                      <span className="sr-only">{option.name}: {criterion.label} score</span>
                      <select className="field-input bg-background" value={option.scores[criterion.id] ?? 3} onChange={event => setOptionScore(option.id, criterion.id, Number(event.target.value))} disabled={!option.gatesPass}>
                        {[1, 2, 3, 4, 5].map(score => <option key={score} value={score}>{score} — {['Poor', 'Weak', 'Mixed', 'Strong', 'Excellent'][score - 1]}</option>)}
                      </select>
                    </label>
                  </td>
                ))}
              </tr>
            ))}
            <tr className="bg-primary text-primary-foreground">
              <th scope="row" className="p-5">
                <span className="block font-extrabold">Weighted result</span>
                <span className={`mt-1 block text-xs ${totalWeight === 100 ? 'text-primary-foreground/65' : 'text-accent'}`}>Weights: {totalWeight}%</span>
              </th>
              {state.options.map(option => (
                <td key={option.id} className="p-4">
                  {option.gatesPass ? <><span className="text-3xl font-extrabold text-accent">{getScore(option.id).toFixed(2)}</span><span className="text-sm text-primary-foreground/65"> / 5</span></> : <span className="text-sm font-bold text-primary-foreground/70">Gated out</span>}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid gap-7 border-t border-border pt-8 md:grid-cols-3">
        <div><h3 className="font-extrabold">1. Check sensitivity</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Change your most important weight by five points. If the leader flips, collect more evidence rather than trusting false precision.</p></div>
        <div><h3 className="font-extrabold">2. Notice score pressure</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Are you inflating scores to justify an emotional favorite? That preference is useful data, but investigate the tradeoff honestly.</p></div>
        <div><h3 className="font-extrabold">3. Precommit a review</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Choose a target for a defined learning cycle. Record what new evidence would make you change direction.</p></div>
      </div>
    </section>
  )
}

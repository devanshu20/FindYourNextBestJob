import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { Check, Copy, Download, ExternalLink, Search } from 'lucide-react'
import { researchSources, resourceTemplates } from '@/data/course'
import { copyText, downloadText } from '@/lib/files'
import { toast } from 'sonner'

export default function Resources() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const selectedId = searchParams.get('template')
  const filtered = useMemo(() => resourceTemplates.filter(template => `${template.title} ${template.category} ${template.description}`.toLowerCase().includes(query.toLowerCase())), [query])
  const selected = resourceTemplates.find(template => template.id === selectedId) ?? filtered[0] ?? resourceTemplates[0]

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key))
    setSearchParams(next, { replace: true })
  }

  const handleCopy = async (content: string, title: string) => {
    try {
      await copyText(content)
      toast.success(`Copied “${title}”.`)
    } catch {
      toast.error('Copy was unavailable. Select the template text and copy it manually.')
    }
  }

  const downloadAll = () => {
    const content = resourceTemplates.map(template => `${template.title.toUpperCase()}\n${'='.repeat(template.title.length)}\n${template.description}\n\n${template.content}`).join('\n\n\n')
    downloadText('northstar-all-templates.txt', `NORTHSTAR — DREAM JOB FIELDWORK TEMPLATES\n\n${content}`)
    toast.success('All templates downloaded.')
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-14 lg:px-14">
      <header className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[1fr_0.65fr] lg:items-end">
        <div>
          <p className="eyebrow text-muted-foreground">The fieldwork library</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">Words for the moments that matter.</h1>
          <p className="reading-serif mt-5 max-w-[65ch] text-xl text-muted-foreground">Use these as starting structures, not scripts to hide behind. Adapt every template to your voice, evidence, and situation.</p>
        </div>
        <button className="secondary-button lg:justify-self-end" onClick={downloadAll}><Download className="h-4 w-4" /> Download all templates</button>
      </header>

      <section className="py-10" aria-labelledby="templates-title">
        <h2 id="templates-title" className="sr-only">Course templates</h2>
        <div className="no-print mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <label className="relative block w-full max-w-lg">
            <span className="sr-only">Search templates</span>
            <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
            <input type="search" className="field-input bg-card pl-12" value={query} onChange={event => updateParams({ q: event.target.value, template: null })} placeholder="Search outreach, decisions, negotiation…" />
          </label>
          <p className="text-sm text-muted-foreground">{filtered.length} of {resourceTemplates.length} templates</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="divide-y divide-border border-y border-border">
            {filtered.length ? filtered.map(template => {
              const active = selected.id === template.id
              return (
                <button key={template.id} onClick={() => updateParams({ template: template.id })} className={`flex min-h-20 w-full items-center justify-between gap-4 px-3 py-4 text-left ${active ? 'bg-secondary' : 'hover:bg-secondary/60'}`} aria-pressed={active}>
                  <span><span className="block text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">{template.category}</span><span className="mt-1 block text-base font-extrabold">{template.title}</span></span>
                  {active ? <Check className="h-5 w-5 shrink-0 text-accent" /> : <Copy className="h-4 w-4 shrink-0 text-muted-foreground" />}
                </button>
              )
            }) : <div className="py-8 text-center"><p className="font-bold">No matching templates.</p><button className="secondary-button mt-4" onClick={() => updateParams({ q: null, template: null })}>Clear search</button></div>}
          </div>

          <article className="min-w-0 rounded-xl bg-primary text-primary-foreground" aria-live="polite">
            <div className="p-6 md:p-8">
              <p className="eyebrow text-accent">{selected.category}</p>
              <h3 className="mt-3 text-2xl font-extrabold md:text-3xl">{selected.title}</h3>
              <p className="mt-3 text-sm leading-6 text-primary-foreground/70">{selected.description}</p>
              <pre className="mt-6 max-h-[480px] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-card p-5 font-sans text-sm leading-7 text-card-foreground">{selected.content}</pre>
              <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row">
                <button className="primary-button" onClick={() => handleCopy(selected.content, selected.title)}><Copy className="h-4 w-4" /> Copy template</button>
                <button className="secondary-button border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary" onClick={() => { downloadText(`northstar-${selected.id}.txt`, `${selected.title}\n\n${selected.content}`); toast.success('Template downloaded.') }}><Download className="h-4 w-4" /> Download .txt</button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="border-t border-border py-12" aria-labelledby="research-title">
        <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-14">
          <div>
            <p className="eyebrow text-muted-foreground">Research foundations</p>
            <h2 id="research-title" className="mt-3 text-3xl font-extrabold leading-tight">Useful psychology.<br />Honest limits.</h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">These sources inform the course design. Research supports a process; it does not guarantee a job, salary, or timeline.</p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {researchSources.map(source => (
              <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="group grid gap-3 py-5 md:grid-cols-[1fr_auto] md:items-start">
                <span><span className="block text-base font-extrabold group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">{source.title}</span><span className="mt-1 block text-xs font-bold text-muted-foreground">{source.authors}</span><span className="mt-2 block text-sm leading-6 text-muted-foreground">{source.note}</span></span>
                <ExternalLink className="h-5 w-5 text-accent" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border pt-6 text-sm leading-6 text-muted-foreground">
        Northstar is an independent, evidence-informed educational experience. It is not affiliated with or endorsed by “I Will Teach You To Be Rich.” It provides career education, not therapy, legal, financial, or immigration advice.
      </footer>
    </div>
  )
}

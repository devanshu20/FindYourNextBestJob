import * as Tabs from '@radix-ui/react-tabs'
import { BriefcaseBusiness, Scale } from 'lucide-react'
import DecisionStudio from '@/components/DecisionStudio'
import PipelineBoard from '@/components/PipelineBoard'

export default function Tools() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-14 lg:px-14">
      <header className="max-w-3xl">
        <p className="eyebrow text-muted-foreground">Your working tools</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">Decide carefully.<br />Search deliberately.</h1>
        <p className="reading-serif mt-5 max-w-[65ch] text-xl text-muted-foreground">Turn the course principles into a choice you can explain and a pipeline you can act on. Both tools autosave privately in this browser.</p>
      </header>

      <Tabs.Root defaultValue="decision" className="mt-10">
        <Tabs.List className="no-print flex w-full flex-col gap-2 border-b border-border sm:flex-row sm:gap-6" aria-label="Career tools">
          <Tabs.Trigger value="decision" className="group -mb-px flex min-h-14 items-center gap-2 border-b-2 border-transparent px-2 text-left text-sm font-extrabold text-muted-foreground data-[state=active]:border-accent data-[state=active]:text-foreground">
            <Scale className="h-5 w-5" /> Decision Studio
          </Tabs.Trigger>
          <Tabs.Trigger value="pipeline" className="group -mb-px flex min-h-14 items-center gap-2 border-b-2 border-transparent px-2 text-left text-sm font-extrabold text-muted-foreground data-[state=active]:border-accent data-[state=active]:text-foreground">
            <BriefcaseBusiness className="h-5 w-5" /> Opportunity Pipeline
          </Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="decision" className="pt-8 focus-visible:outline-none"><DecisionStudio /></Tabs.Content>
        <Tabs.Content value="pipeline" className="pt-8 focus-visible:outline-none"><PipelineBoard /></Tabs.Content>
      </Tabs.Root>
    </div>
  )
}

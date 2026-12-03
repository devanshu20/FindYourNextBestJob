export type LessonField = {
  id: string
  label: string
  prompt: string
  placeholder: string
}

export type LessonSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  callout?: string
}

export type Lesson = {
  id: string
  number: number
  week: string
  phase: 'Discover' | 'Demonstrate' | 'Land'
  title: string
  subtitle: string
  duration: string
  outcome: string
  concept: string
  conceptDescription: string
  sections: LessonSection[]
  actions: string[]
  fields: LessonField[]
  exitCriteria: string[]
  templateIds: string[]
}

export type OpportunityStage = 'Research' | 'Contact' | 'Conversation' | 'Application' | 'Screen' | 'Interview' | 'Final round' | 'Offer' | 'Closed'

export type Opportunity = {
  id: string
  company: string
  role: string
  stage: OpportunityStage
  nextAction: string
  followUp: string
  fit: number
  createdAt: string
}

export type ScoreCriterion = {
  id: string
  label: string
  weight: number
}

export type ScoreOption = {
  id: string
  name: string
  scores: Record<string, number>
  gatesPass: boolean
}

export type WeeklyPlan = {
  outcomes: string[]
  obstacle: string
  ifThen: string
  reflection: string
}

export type CourseState = {
  responses: Record<string, string>
  actions: Record<string, boolean>
  completedLessons: string[]
  opportunities: Opportunity[]
  criteria: ScoreCriterion[]
  options: ScoreOption[]
  weeklyPlan: WeeklyPlan
}

export type ResourceTemplate = {
  id: string
  title: string
  category: string
  description: string
  content: string
}

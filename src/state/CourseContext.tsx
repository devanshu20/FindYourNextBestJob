/* eslint-disable react-refresh/only-export-components -- provider and its consumer hook intentionally share one module */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { lessons } from '@/data/course'
import type { CourseState, Opportunity, OpportunityStage, WeeklyPlan } from '@/types/course'

const STORAGE_KEY = 'northstar-course-v1'

const defaultState: CourseState = {
  responses: {},
  actions: {},
  completedLessons: [],
  opportunities: [],
  criteria: [
    { id: 'meaning', label: 'Meaning & values', weight: 20 },
    { id: 'daily-work', label: 'Daily work & strengths', weight: 20 },
    { id: 'culture', label: 'Manager, team & culture', weight: 20 },
    { id: 'compensation', label: 'Compensation & security', weight: 20 },
    { id: 'growth', label: 'Learning & future options', weight: 10 },
    { id: 'life-fit', label: 'Logistics & life fit', weight: 10 },
  ],
  options: [
    { id: 'adjacent', name: 'Adjacent move', scores: { meaning: 3, 'daily-work': 3, culture: 3, compensation: 3, growth: 3, 'life-fit': 3 }, gatesPass: true },
    { id: 'pivot', name: 'Pivot', scores: { meaning: 3, 'daily-work': 3, culture: 3, compensation: 3, growth: 3, 'life-fit': 3 }, gatesPass: true },
    { id: 'wildcard', name: 'Wildcard', scores: { meaning: 3, 'daily-work': 3, culture: 3, compensation: 3, growth: 3, 'life-fit': 3 }, gatesPass: true },
  ],
  weeklyPlan: { outcomes: ['', '', ''], obstacle: '', ifThen: '', reflection: '' },
}

type ImportResult = { ok: boolean; message: string }

type CourseContextValue = {
  state: CourseState
  storageError: boolean
  setResponse: (lessonId: string, fieldId: string, value: string) => void
  toggleAction: (lessonId: string, actionIndex: number) => void
  canCompleteLesson: (lessonId: string) => boolean
  toggleLessonComplete: (lessonId: string) => void
  addOpportunity: (item: Omit<Opportunity, 'id' | 'createdAt'>) => void
  updateOpportunity: (id: string, updates: Partial<Opportunity>) => void
  deleteOpportunity: (id: string) => void
  setCriterionWeight: (id: string, weight: number) => void
  setOptionName: (id: string, name: string) => void
  setOptionScore: (optionId: string, criterionId: string, score: number) => void
  toggleOptionGate: (id: string) => void
  addOption: () => void
  removeOption: (id: string) => void
  updateWeeklyPlan: (updates: Partial<WeeklyPlan>) => void
  importState: (raw: string) => ImportResult
  resetAll: () => void
}

const CourseContext = createContext<CourseContextValue | null>(null)

function makeId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`
}

function loadState(): CourseState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return defaultState
    const parsed = JSON.parse(saved) as Partial<CourseState>
    return {
      ...defaultState,
      ...parsed,
      responses: parsed.responses ?? {},
      actions: parsed.actions ?? {},
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      opportunities: Array.isArray(parsed.opportunities) ? parsed.opportunities : [],
      criteria: Array.isArray(parsed.criteria) && parsed.criteria.length ? parsed.criteria : defaultState.criteria,
      options: Array.isArray(parsed.options) && parsed.options.length ? parsed.options : defaultState.options,
      weeklyPlan: { ...defaultState.weeklyPlan, ...parsed.weeklyPlan },
    }
  } catch {
    return defaultState
  }
}

export function CourseProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CourseState>(loadState)
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    let nextError = false
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      nextError = true
    }
    if (nextError !== storageError) {
      const timer = window.setTimeout(() => setStorageError(nextError), 0)
      return () => window.clearTimeout(timer)
    }
  }, [state, storageError])

  const value = useMemo<CourseContextValue>(() => ({
    state,
    storageError,
    setResponse: (lessonId, fieldId, value) => setState(current => ({
      ...current,
      responses: { ...current.responses, [`${lessonId}:${fieldId}`]: value },
    })),
    toggleAction: (lessonId, actionIndex) => setState(current => {
      const key = `${lessonId}:${actionIndex}`
      return { ...current, actions: { ...current.actions, [key]: !current.actions[key] } }
    }),
    canCompleteLesson: (lessonId) => {
      const lesson = lessons.find(item => item.id === lessonId)
      if (!lesson) return false
      const actionsDone = lesson.actions.every((_, index) => state.actions[`${lessonId}:${index}`])
      const fieldsDone = lesson.fields.every(field => state.responses[`${lessonId}:${field.id}`]?.trim())
      return actionsDone && fieldsDone
    },
    toggleLessonComplete: (lessonId) => setState(current => ({
      ...current,
      completedLessons: current.completedLessons.includes(lessonId)
        ? current.completedLessons.filter(id => id !== lessonId)
        : [...current.completedLessons, lessonId],
    })),
    addOpportunity: (item) => setState(current => ({
      ...current,
      opportunities: [{ ...item, id: makeId(), createdAt: new Date().toISOString() }, ...current.opportunities],
    })),
    updateOpportunity: (id, updates) => setState(current => ({
      ...current,
      opportunities: current.opportunities.map(item => item.id === id ? { ...item, ...updates } : item),
    })),
    deleteOpportunity: (id) => setState(current => ({ ...current, opportunities: current.opportunities.filter(item => item.id !== id) })),
    setCriterionWeight: (id, weight) => setState(current => ({
      ...current,
      criteria: current.criteria.map(item => item.id === id ? { ...item, weight } : item),
    })),
    setOptionName: (id, name) => setState(current => ({ ...current, options: current.options.map(item => item.id === id ? { ...item, name } : item) })),
    setOptionScore: (optionId, criterionId, score) => setState(current => ({
      ...current,
      options: current.options.map(item => item.id === optionId ? { ...item, scores: { ...item.scores, [criterionId]: score } } : item),
    })),
    toggleOptionGate: (id) => setState(current => ({ ...current, options: current.options.map(item => item.id === id ? { ...item, gatesPass: !item.gatesPass } : item) })),
    addOption: () => setState(current => {
      if (current.options.length >= 4) return current
      const id = makeId()
      const scores = Object.fromEntries(current.criteria.map(criterion => [criterion.id, 3]))
      return { ...current, options: [...current.options, { id, name: `Option ${current.options.length + 1}`, scores, gatesPass: true }] }
    }),
    removeOption: (id) => setState(current => current.options.length <= 2 ? current : { ...current, options: current.options.filter(item => item.id !== id) }),
    updateWeeklyPlan: (updates) => setState(current => ({ ...current, weeklyPlan: { ...current.weeklyPlan, ...updates } })),
    importState: (raw) => {
      try {
        const parsed = JSON.parse(raw) as Partial<CourseState>
        if (!parsed || typeof parsed !== 'object' || !parsed.responses || !parsed.actions || !Array.isArray(parsed.completedLessons)) {
          return { ok: false, message: 'This file is not a valid Northstar course backup.' }
        }
        setState({
          ...defaultState,
          ...parsed,
          opportunities: Array.isArray(parsed.opportunities) ? parsed.opportunities : [],
          criteria: Array.isArray(parsed.criteria) && parsed.criteria.length ? parsed.criteria : defaultState.criteria,
          options: Array.isArray(parsed.options) && parsed.options.length ? parsed.options : defaultState.options,
          weeklyPlan: { ...defaultState.weeklyPlan, ...parsed.weeklyPlan },
        })
        return { ok: true, message: 'Your course backup has been restored.' }
      } catch {
        return { ok: false, message: 'The backup could not be read. Choose an unmodified Northstar JSON file.' }
      }
    },
    resetAll: () => setState({ ...defaultState, responses: {}, actions: {}, completedLessons: [], opportunities: [], weeklyPlan: { outcomes: ['', '', ''], obstacle: '', ifThen: '', reflection: '' } }),
  }), [state, storageError])

  return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>
}

export function useCourse() {
  const context = useContext(CourseContext)
  if (!context) throw new Error('useCourse must be used within CourseProvider')
  return context
}

export const opportunityStages: OpportunityStage[] = ['Research', 'Contact', 'Conversation', 'Application', 'Screen', 'Interview', 'Final round', 'Offer', 'Closed']

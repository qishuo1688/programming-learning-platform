export type TopicId = 'linux' | 'docker' | 'python' | 'conda' | 'git'

export interface Lesson {
  id: string
  topic: TopicId
  chapter: string
  title: string
  summary: string
  syntax: string
  parameters: { name: string; description: string }[]
  example: string
  explanation: string
  caution?: string
  source: string
}

export interface Question {
  id: string
  lessonId: string
  prompt: string
  options: string[]
  answer: number
  hint: string
  explanations: string[]
}

export interface QuestionProgress {
  attempts: number
  correct: number
  streak: number
  nextReview: number
  lastAnswered: number
  lastCorrect: boolean
  favorite: boolean
  history: { at: number; correct: boolean }[]
}

export interface Progress {
  questions: Record<string, QuestionProgress>
  readLessons: string[]
  theme?: 'light' | 'dark'
}

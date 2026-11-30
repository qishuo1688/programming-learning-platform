export type TopicId = 'linux' | 'docker' | 'python' | 'conda' | 'git'
export type Importance = 'must' | 'common' | 'uncommon' | 'rare'
export type FontSize = 'normal' | 'large' | 'extra-large'

export interface Lesson {
  id: string
  topic: TopicId
  importance?: Importance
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

export type RankedLesson = Lesson & { importance: Importance }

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
  skippedLessons: string[]
  theme?: 'light' | 'dark'
  fontSize?: FontSize
}

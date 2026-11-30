import type { Progress, QuestionProgress } from './types'

export const STORAGE_KEY = 'codepath-progress-v1'
export const emptyProgress = (): Progress => ({ questions: {}, readLessons: [], skippedLessons: [] })
const day = 24 * 60 * 60 * 1000

export function intervalDays(streak: number): number {
  if (streak <= 0) return 0
  const intervals = [1, 3, 7, 14, 30]
  return streak <= intervals.length ? intervals[streak - 1] : Math.min(180, 30 * 2 ** (streak - intervals.length))
}

export function recordAnswer(previous: QuestionProgress | undefined, correct: boolean, now: number): QuestionProgress {
  const streak = correct ? (previous?.streak ?? 0) + 1 : 0
  return {
    attempts: (previous?.attempts ?? 0) + 1,
    correct: (previous?.correct ?? 0) + (correct ? 1 : 0),
    streak,
    nextReview: now + (correct ? intervalDays(streak) * day : 10 * 60 * 1000),
    lastAnswered: now,
    lastCorrect: correct,
    favorite: previous?.favorite ?? false,
    history: [...(previous?.history ?? []), { at: now, correct }],
  }
}

export function loadProgress(storage: Pick<Storage, 'getItem'>): Progress {
  const raw = storage.getItem(STORAGE_KEY)
  if (!raw) return emptyProgress()
  const data: unknown = JSON.parse(raw)
  if (!data || typeof data !== 'object' || !('questions' in data) || !('readLessons' in data)) throw new Error('进度数据格式不正确')
  const { questions, readLessons, skippedLessons = [], theme, fontSize } = data as Progress
  if (!questions || typeof questions !== 'object' || Array.isArray(questions) || !Array.isArray(readLessons) || !readLessons.every(item => typeof item === 'string') || !Array.isArray(skippedLessons) || !skippedLessons.every(item => typeof item === 'string')) throw new Error('进度数据格式不正确')
  if (theme !== undefined && theme !== 'light' && theme !== 'dark') throw new Error('主题设置格式不正确')
  if (fontSize !== undefined && fontSize !== 'normal' && fontSize !== 'large' && fontSize !== 'extra-large') throw new Error('字号设置格式不正确')
  for (const value of Object.values(questions)) {
    if (!value || !Number.isInteger(value.attempts) || value.attempts < 0 || !Number.isInteger(value.correct) || value.correct < 0 || !Number.isInteger(value.streak) || value.streak < 0 || !Number.isFinite(value.nextReview) || !Number.isFinite(value.lastAnswered) || typeof value.lastCorrect !== 'boolean' || typeof value.favorite !== 'boolean' || !Array.isArray(value.history) || !value.history.every(entry => entry && Number.isFinite(entry.at) && typeof entry.correct === 'boolean')) throw new Error('进度数据格式不正确')
  }
  return { questions, readLessons, skippedLessons, ...(theme && { theme }), ...(fontSize && { fontSize }) }
}

export function reviewOrder(a: QuestionProgress, b: QuestionProgress, now: number): number {
  const due = Number(b.attempts > 0 && b.nextReview <= now) - Number(a.attempts > 0 && a.nextReview <= now)
  if (due) return due
  const priority = Number(b.favorite || !b.lastCorrect) - Number(a.favorite || !a.lastCorrect)
  return priority || a.nextReview - b.nextReview
}

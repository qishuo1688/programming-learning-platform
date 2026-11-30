import type { Importance, Question, RankedLesson } from './types'

const studyRatio: { importance: Importance; count: number }[] = [
  { importance: 'must', count: 5 },
  { importance: 'common', count: 3 },
  { importance: 'uncommon', count: 1 },
  { importance: 'rare', count: 1 },
]

export function topicQueue(lessons: RankedLesson[], questions: Question[], lesson: RankedLesson, skippedLessons: string[] = []): string[] {
  const levels = new Map<Importance, string[]>(studyRatio.map(({ importance }) => [importance, []]))
  const topicLessons = lessons.filter(item => item.topic === lesson.topic && !skippedLessons.includes(item.id))
  for (const item of topicLessons) {
    levels.get(item.importance)!.push(...questions.filter(question => question.lessonId === item.id).map(question => question.id))
  }

  const queue: string[] = []
  while (studyRatio.some(({ importance }) => levels.get(importance)!.length > 0)) {
    for (const { importance, count } of studyRatio) {
      for (let index = 0; index < count; index += 1) {
        const questionId = levels.get(importance)!.shift()
        if (questionId) queue.push(questionId)
      }
    }
  }
  return queue
}

export function nextInQueue(queue: string[], current: string): string | undefined {
  const index = queue.indexOf(current)
  return index < 0 ? undefined : queue[index + 1]
}

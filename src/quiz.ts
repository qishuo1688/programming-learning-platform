import type { Lesson, Question } from './types'

export function topicQueue(lessons: Lesson[], questions: Question[], lesson: Lesson): string[] {
  return lessons.filter(item => item.topic === lesson.topic)
    .flatMap(item => questions.filter(question => question.lessonId === item.id).map(question => question.id))
}

export function nextInQueue(queue: string[], current: string): string | undefined {
  const index = queue.indexOf(current)
  return index < 0 ? undefined : queue[index + 1]
}

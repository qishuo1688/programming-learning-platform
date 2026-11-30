import { describe, expect, it } from 'vitest'
import { emptyProgress, intervalDays, loadProgress, recordAnswer, reviewOrder, STORAGE_KEY } from './progress'
import { lessons, questions, topics } from './content'
import { nextInQueue, topicQueue } from './quiz'
import { terminology } from './terminology'
import { optionQuestions } from './linux-options'

const day = 86_400_000
describe('复习安排', () => {
  it('首答正确及连续正确按约定间隔递增并封顶', () => {
    let progress = recordAnswer(undefined, true, 1000)
    expect(progress.nextReview).toBe(1000 + day)
    for (const [index, days] of [3, 7, 14, 30, 60, 120, 180, 180].entries()) {
      const time = 2000 + index
      progress = recordAnswer(progress, true, time)
      expect(progress.nextReview).toBe(time + days * day)
    }
    expect(intervalDays(100)).toBe(180)
    expect(progress.history).toHaveLength(9)
  })
  it('答错重置连续次数，十分钟后复习且保留收藏', () => {
    const previous = { ...recordAnswer(undefined, true, 1), favorite: true }
    const wrong = recordAnswer(previous, false, 2000)
    expect(wrong).toMatchObject({ streak: 0, attempts: 2, correct: 1, favorite: true, nextReview: 602000, lastCorrect: false })
    expect(recordAnswer(wrong, true, 3000).nextReview).toBe(3000 + day)
  })
  it('到期题优先，收藏和错题优先于其他同状态题', () => {
    const due = recordAnswer(undefined, true, 0)
    const favorite = { ...recordAnswer(undefined, true, day), favorite: true }
    const unattemptedFavorite = { ...favorite, attempts: 0, nextReview: 0 }
    const future = recordAnswer(undefined, true, day)
    expect([future, unattemptedFavorite, due, favorite].sort((a, b) => reviewOrder(a, b, day))).toEqual([due, unattemptedFavorite, favorite, future])
  })
})
describe('本地数据恢复', () => {
  it('恢复记录，空存储创建空数据', () => {
    const data = { ...emptyProgress(), questions: { q: recordAnswer(undefined, false, 123) }, readLessons: ['one'] }
    expect(loadProgress({ getItem: key => key === STORAGE_KEY ? JSON.stringify(data) : null })).toEqual(data)
    expect(loadProgress({ getItem: () => null })).toEqual(emptyProgress())
  })
  it('旧版进度没有跳过列表时迁移为空列表', () => {
    const oldData = { questions: {}, readLessons: [] }
    expect(loadProgress({ getItem: () => JSON.stringify(oldData) }).skippedLessons).toEqual([])
    expect(() => loadProgress({ getItem: () => JSON.stringify({ ...oldData, skippedLessons: [1] }) })).toThrow()
  })
  it('损坏数据明确报错，不默默当作空数据', () => {
    expect(() => loadProgress({ getItem: () => '{bad' })).toThrow()
    expect(() => loadProgress({ getItem: () => '{"questions":{"q":{}},"readLessons":[]}' })).toThrow()
  })
  it('主题设置随进度恢复，旧记录无需迁移', () => {
    const data = { ...emptyProgress(), theme: 'dark' as const }
    expect(loadProgress({ getItem: () => JSON.stringify(data) })).toEqual(data)
    expect(loadProgress({ getItem: () => JSON.stringify(emptyProgress()) }).theme).toBeUndefined()
    expect(() => loadProgress({ getItem: () => JSON.stringify({ ...data, theme: 'invalid' }) })).toThrow()
  })
  it('字号设置随进度恢复，旧记录仍可读取', () => {
    for (const fontSize of ['normal', 'large', 'extra-large'] as const) {
      const data = { ...emptyProgress(), theme: 'dark' as const, fontSize }
      expect(loadProgress({ getItem: () => JSON.stringify(data) })).toEqual(data)
    }
    expect(loadProgress({ getItem: () => JSON.stringify(emptyProgress()) }).fontSize).toBeUndefined()
    expect(() => loadProgress({ getItem: () => JSON.stringify({ ...emptyProgress(), fontSize: 'invalid' }) })).toThrow()
  })
})
describe('连续答题', () => {
  it('按等级比例安排同主题的题目，并跳过已标记内容', () => {
    const first = lessons.find(lesson => lesson.id === 'linux-ls')!
    const queue = topicQueue(lessons, questions, first)
    const related = questions.filter(question => question.lessonId === first.id)
    expect(new Set(queue)).toEqual(new Set(questions.filter(question => lessons.some(item => item.topic === first.topic && item.id === question.lessonId)).map(question => question.id)))
    expect(queue.slice(0, 10).map(id => lessons.find(item => item.id === questions.find(question => question.id === id)!.lessonId)!.importance))
      .toEqual(['must', 'must', 'must', 'must', 'must', 'common', 'common', 'common', 'uncommon', 'rare'])
    expect(related.every(question => queue.includes(question.id))).toBe(true)
    expect(nextInQueue(queue, queue[0])).toBe(queue[1])
    expect(nextInQueue(queue, queue[queue.length - 1])).toBeUndefined()
    expect(nextInQueue(queue, 'unknown')).toBeUndefined()
    expect(queue.every(id => lessons.find(lesson => lesson.id === questions.find(question => question.id === id)?.lessonId)?.topic === first.topic)).toBe(true)
    const skipped = topicQueue(lessons, questions, first, ['linux-ls'])
    expect(skipped).not.toContain(related[0].id)
  })
  it('每个等级内随机排列，同时排除已跳过知识点', () => {
    const first = lessons.find(lesson => lesson.id === 'linux-ls')!
    const forward = topicQueue(lessons, questions, first, [], () => 0)
    const reverse = topicQueue(lessons, questions, first, [], () => 0.999999)
    expect(forward).not.toEqual(reverse)
    expect(new Set(forward).size).toBe(forward.length)
    expect(forward.slice(0, 10).map(id => lessons.find(lesson => lesson.id === questions.find(question => question.id === id)!.lessonId)!.importance))
      .toEqual(['must', 'must', 'must', 'must', 'must', 'common', 'common', 'common', 'uncommon', 'rare'])
    const skippedLessons = lessons.filter(lesson => lesson.topic === first.topic).map(lesson => lesson.id)
    expect(topicQueue(lessons, questions, first, skippedLessons)).toEqual([])
  })
})
describe('课程和题目关联', () => {
  it('每个主题有课程，每个课程有有效的单选题和逐项解析', () => {
    expect(new Set(lessons.map(item => item.id)).size).toBe(lessons.length)
    expect(new Set(questions.map(item => item.id)).size).toBe(questions.length)
    expect(new Set(questions.map(item => item.prompt.trim())).size).toBe(questions.length)
    expect(new Set(questions.map(item => item.answer)).size).toBe(4)
    expect(questions.every(question => lessons.some(lesson => lesson.id === question.lessonId))).toBe(true)
    for (const topic of topics) expect(lessons.some(item => item.topic === topic.id)).toBe(true)
    expect(questions.length).toBeGreaterThanOrEqual(120)
    const pythonQuestions = questions.filter(question => lessons.find(lesson => lesson.id === question.lessonId)?.topic === 'python')
    expect(pythonQuestions.length).toBeGreaterThanOrEqual(2000)
    expect(new Set(pythonQuestions.map(question => question.prompt.trim())).size).toBe(pythonQuestions.length)
    const booleanQuestion = pythonQuestions.find(question => question.prompt.includes('a = 1') && question.prompt.includes('b = 0') && question.prompt.includes('bool(a and b)'))!
    expect(booleanQuestion.options[booleanQuestion.answer]).toBe('false')
    const tupleQuestion = pythonQuestions.find(question => question.prompt.includes('元组') && question.prompt.includes('item-2-0'))!
    expect(tupleQuestion.prompt).toContain('("item-2-0"')
    expect(lessons.every(lesson => ['must', 'common', 'uncommon', 'rare'].includes(lesson.importance))).toBe(true)
    for (const question of questions) {
      expect(question.hint).toBeTruthy()
      expect(new Set(question.options).size).toBe(4)
      expect(question.explanations).toHaveLength(4)
      expect(question.explanations.every(Boolean)).toBe(true)
      expect(question.answer).toBeGreaterThanOrEqual(0)
      expect(question.answer).toBeLessThan(4)
    }
    for (const lesson of lessons) {
      const question = questions.find(item => item.lessonId === lesson.id)
      expect(question).toBeDefined()
      expect(lesson.parameters.length).toBeGreaterThan(0)
      expect(terminology[lesson.id]?.length).toBeGreaterThan(0)
      expect(lesson.source).toMatch(/^https:\/\//)
      expect(question!.hint).toBeTruthy()
      expect(question!.options).toHaveLength(4)
      expect(question!.explanations).toHaveLength(4)
      expect(question!.answer).toBeGreaterThanOrEqual(0)
      expect(question!.answer).toBeLessThan(4)
    }
  })
  it('包含网络下载、连通性和面向对象知识点', () => {
    for (const id of ['linux-wget', 'linux-ping', 'python-class', 'python-init', 'python-inheritance', 'python-dataclass']) {
      expect(lessons.some(lesson => lesson.id === id)).toBe(true)
      expect(questions.filter(question => question.lessonId === id).length).toBeGreaterThanOrEqual(4)
    }
    expect(questions.filter(question => question.lessonId.startsWith('linux-')).length).toBeGreaterThanOrEqual(1000)
    expect(lessons.filter(lesson => lesson.topic === 'python' && lesson.chapter === '面向对象')).toHaveLength(10)
  })
  it('参数进阶题保留独立答案及对应的逐项解析', () => {
    for (const [id, expected] of [
      ['linux-options-cut-s', '-s'],
      ['linux-options-xargs-0', '-0'],
      ['linux-options-rsync-n', '-n'],
      ['linux-options-rsync-delete', '--delete'],
      ['linux-options-setfacl-test', '--test'],
      ['linux-options-mount-bind', '--bind'],
      ['linux-options-losetup-L', '-L'],
      ['linux-options-jq-argjson', '--argjson 名称 JSON'],
      ['linux-options-unzip-n', '-n'],
      ['linux-options-join-v', '-v 文件编号'],
      ['linux-options-openssl-client-verify_hostname', '-verify_hostname 名称'],
      ['linux-options-systemd-analyze-critical-chain', 'critical-chain'],
    ]) {
      const question = optionQuestions.find(item => item.id === id)!
      expect(question.options[question.answer]).toBe(expected)
      expect(question.explanations[question.answer]).toContain(expected)
      expect(question.explanations.every((explanation, index) => explanation.startsWith(question.options[index]))).toBe(true)
    }
  })
  it('保留已修订题目的 ID，并正确区分实际命令行为', () => {
    for (const [id, expected] of [
      ['scenario-l20', '1'],
      ['scenario-l23', '0'],
      ['extended-perm-symlink-1', '链接指向的目标文件'],
      ['extended-install-parents-1', '默认目标模式为 755，可能让其他用户读取；可按需指定 -m 600'],
      ['extended-security-random-2', '不能，应限制日志访问并按流程撤销或轮换令牌'],
    ]) {
      const question = questions.find(item => item.id === id)
      expect(question, id).toBeDefined()
      expect(question!.options[question!.answer]).toBe(expected)
    }
    const tee = lessons.find(lesson => lesson.id === 'linux-options-tee')!
    const pipeMode = tee.parameters.find(parameter => parameter.name === '-p')!
    expect(pipeMode.description).toContain('-p 默认使用 warn-nopipe')
    expect(pipeMode.description).toContain('不指定该选项时')
  })
})

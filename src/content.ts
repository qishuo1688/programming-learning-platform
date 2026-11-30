import type { Importance, Lesson, RankedLesson, TopicId } from './types'
import { lessons as baseLessons } from './lessons'
import { practicalLessons } from './practical-lessons'
import { questions as baseQuestions } from './questions'
import { scenarioQuestions } from './scenario-questions'
import { extendedLessons } from './extended-lessons'
import { extendedQuestions } from './extended-questions'
import { optionLessons, optionQuestions } from './linux-options'
import { pythonQuestionBank } from './python-question-bank'

export const topics: { id: TopicId; name: string; subtitle: string; color: string; icon: string; description: string }[] = [
  { id: 'linux', name: 'Linux / Shell', subtitle: '命令行入门', color: 'green', icon: '>_', description: '从文件管理到管道，学会与系统对话。' },
  { id: 'docker', name: 'Docker', subtitle: '容器化基础', color: 'blue', icon: '⬡', description: '掌握镜像、容器和应用部署的基本方法。' },
  { id: 'python', name: 'Python', subtitle: '编程语言', color: 'yellow', icon: '{ }', description: '从语法和数据结构开始，写出你的第一个程序。' },
  { id: 'conda', name: 'Conda', subtitle: '环境与包管理', color: 'teal', icon: '◉', description: '管理独立环境与依赖，让项目井井有条。' },
  { id: 'git', name: 'Git', subtitle: '版本控制', color: 'orange', icon: '⑂', description: '记录代码变化，轻松管理分支和协作。' },
]

const mustLearn = new Set([
  'linux-ls', 'linux-cd', 'linux-files', 'linux-chmod', 'linux-grep', 'linux-pipe', 'linux-find', 'linux-read',
  'python-run', 'python-values', 'python-list', 'python-control', 'python-functions',
  'docker-images', 'docker-run', 'docker-manage', 'conda-create', 'conda-activate', 'conda-install',
  'git-init', 'git-commit', 'git-branch', 'git-remote',
])
const commonlyUsed = new Set([
  'linux-network', 'linux-process', 'linux-disk', 'linux-text', 'linux-env', 'linux-exit', 'linux-tar',
  'python-import', 'python-exceptions', 'python-files', 'python-pip', 'python-venv', 'python-comprehension',
  'docker-volume', 'docker-network', 'docker-build', 'docker-compose', 'docker-stop', 'docker-env',
  'conda-list', 'conda-export', 'conda-channels', 'git-history', 'git-merge', 'git-stash', 'git-ignore',
])

function importanceOf(lesson: Lesson): Importance {
  if (mustLearn.has(lesson.id)) return 'must'
  if (commonlyUsed.has(lesson.id)) return 'common'
  if (lesson.id.startsWith('linux-options-') || /磁盘|设备|文件系统|高级|故障排查/.test(lesson.chapter)) return 'rare'
  return 'uncommon'
}

export const lessons: RankedLesson[] = [...baseLessons, ...practicalLessons, ...extendedLessons, ...optionLessons]
  .map(lesson => ({ ...lesson, importance: importanceOf(lesson) }))
export const questions = [...baseQuestions, ...scenarioQuestions, ...extendedQuestions, ...optionQuestions, ...pythonQuestionBank]

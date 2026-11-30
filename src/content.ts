import type { TopicId } from './types'
import { lessons as baseLessons } from './lessons'
import { practicalLessons } from './practical-lessons'
import { questions as baseQuestions } from './questions'
import { scenarioQuestions } from './scenario-questions'
import { extendedLessons } from './extended-lessons'
import { extendedQuestions } from './extended-questions'
import { optionLessons, optionQuestions } from './linux-options'

export const topics: { id: TopicId; name: string; subtitle: string; color: string; icon: string; description: string }[] = [
  { id: 'linux', name: 'Linux / Shell', subtitle: '命令行入门', color: 'green', icon: '>_', description: '从文件管理到管道，学会与系统对话。' },
  { id: 'docker', name: 'Docker', subtitle: '容器化基础', color: 'blue', icon: '⬡', description: '掌握镜像、容器和应用部署的基本方法。' },
  { id: 'python', name: 'Python', subtitle: '编程语言', color: 'yellow', icon: '{ }', description: '从语法和数据结构开始，写出你的第一个程序。' },
  { id: 'conda', name: 'Conda', subtitle: '环境与包管理', color: 'teal', icon: '◉', description: '管理独立环境与依赖，让项目井井有条。' },
  { id: 'git', name: 'Git', subtitle: '版本控制', color: 'orange', icon: '⑂', description: '记录代码变化，轻松管理分支和协作。' },
]

export const lessons = [...baseLessons, ...practicalLessons, ...extendedLessons, ...optionLessons]
export const questions = [...baseQuestions, ...scenarioQuestions, ...extendedQuestions, ...optionQuestions]

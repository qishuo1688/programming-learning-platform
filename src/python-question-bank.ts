import type { Question } from './types'

type Value = string | number | boolean | null | Value[]

function display(value: Value): string {
  return JSON.stringify(value) ?? 'null'
}

function alternatives(answer: Value, seed: number): Value[] {
  if (typeof answer === 'number') return [answer + 1, answer - 1, answer + 2]
  if (typeof answer === 'boolean') return [!answer, answer ? null : 1, answer ? 0 : 'yes']
  if (Array.isArray(answer)) {
    const candidates: Value[] = [answer.slice(0, -1), [...answer, 999], [...answer].reverse(), [], [seed]]
    return candidates
  }
  if (typeof answer === 'string') return [`${answer}?`, '', 'Python']
  return [false, 0, 'None']
}

function makeQuestion(index: number, lessonId: string, prompt: string, hint: string, answer: Value): Question {
  const correct = display(answer)
  const wrong = new Set(alternatives(answer, index).map(display).filter(option => option !== correct))
  for (let candidate = 1; wrong.size < 3; candidate += 1) {
    const fallback = display([index, candidate])
    if (fallback !== correct) wrong.add(fallback)
  }
  const choices = [correct, ...[...wrong].slice(0, 3)]
  const shift = (index * 17 + lessonId.length) % choices.length
  const ordered = choices.slice(shift).concat(choices.slice(0, shift))
  const answers = ordered.map(option => option === correct
    ? `正确。按照 Python 的语法求值，结果是 ${correct}。`
    : `不正确；该表达式的实际结果是 ${correct}。`)
  return {
    id: `python-bank-${String(index + 1).padStart(4, '0')}`,
    lessonId,
    prompt,
    hint,
    options: ordered,
    answer: ordered.indexOf(correct),
    explanations: answers,
  }
}

const bank: Question[] = []
const add = (lessonId: string, prompt: string, hint: string, answer: Value) => {
  bank.push(makeQuestion(bank.length, lessonId, prompt, hint, answer))
}

const arithmetic = [
  { symbol: '+', name: '加法', run: (a: number, b: number) => a + b },
  { symbol: '-', name: '减法', run: (a: number, b: number) => a - b },
  { symbol: '*', name: '乘法', run: (a: number, b: number) => a * b },
  { symbol: '//', name: '整除', run: (a: number, b: number) => Math.floor(a / b) },
  { symbol: '%', name: '取余', run: (a: number, b: number) => a % b },
]
for (const operation of arithmetic) {
  for (let a = 2; a <= 21; a += 1) {
    for (let b = 2; b <= 6; b += 1) {
      add('python-values', `执行表达式 \`${a} ${operation.symbol} ${b}\`，结果是什么？`, `${operation.name}运算符是 \`${operation.symbol}\`。`, operation.run(a, b))
    }
  }
}

for (let start = 0; start < 10; start += 1) {
  for (let step = 1; step <= 5; step += 1) {
    for (let count = 2; count <= 3; count += 1) {
      const stop = start + step * count
      add('python-control', `\`list(range(${start}, ${stop}, ${step}))\` 会得到什么？`, 'range 的终点不包含在结果中。', Array.from({ length: count }, (_, index) => start + index * step))
    }
  }
}

const words = ['apple', 'bread', 'chair', 'dance', 'eager', 'flame', 'grape', 'house', 'input', 'joker']
for (const word of words) {
  for (let index = -5; index < 5; index += 1) {
    add('python-values', `执行 \`"${word}"[${index}]\`，会取得哪个字符？`, '负索引从字符串末尾开始计数。', word[index < 0 ? word.length + index : index])
  }
}

for (let base = 0; base < 10; base += 1) {
  const items = Array.from({ length: 5 }, (_, index) => base * 10 + index)
  for (let index = -5; index < 5; index += 1) {
    add('python-list', `执行 \`${JSON.stringify(items)}[${index}]\`，结果是什么？`, '索引从 0 开始；负索引从末尾开始。', items[index < 0 ? items.length + index : index])
  }
}

for (let base = 0; base < 10; base += 1) {
  const items = Array.from({ length: 10 }, (_, index) => base * 10 + index)
  for (let start = 0; start < 10; start += 1) {
    const stop = (start + base) % 10
    add('python-comprehension', `列表 \`${JSON.stringify(items)}\` 执行切片 \`[${start}:${stop}]\`，结果是什么？`, '切片包含起点，不包含终点；终点小于起点时结果为空。', items.slice(start, stop))
  }
}

const comparisons = ['==', '!=', '<', '<=', '>', '>='] as const
for (let a = 0; a < 10; a += 1) {
  for (let b = 0; b < 10; b += 1) {
    const operator = comparisons[(a * 10 + b) % comparisons.length]
    const result = operator === '==' ? a === b
      : operator === '!=' ? a !== b
        : operator === '<' ? a < b
          : operator === '<=' ? a <= b
            : operator === '>' ? a > b
              : a >= b
    add('python-control', `表达式 \`${a} ${operator} ${b}\` 的值是 True 还是 False？`, '比较表达式会产生布尔值。', result)
  }
}

const booleanOperations = [
  { expression: 'bool(a and b)', run: (a: number, b: number) => Boolean(a && b) },
  { expression: 'bool(a or b)', run: (a: number, b: number) => Boolean(a || b) },
  { expression: 'a != b', run: (a: number, b: number) => a !== b },
  { expression: 'a == b', run: (a: number, b: number) => a === b },
  { expression: 'a > b', run: (a: number, b: number) => a > b },
  { expression: 'a < b', run: (a: number, b: number) => a < b },
  { expression: 'a >= b', run: (a: number, b: number) => a >= b },
  { expression: 'a <= b', run: (a: number, b: number) => a <= b },
  { expression: 'bool(a and not b)', run: (a: number, b: number) => Boolean(a && !b) },
  { expression: 'bool(a or not b)', run: (a: number, b: number) => Boolean(a || !b) },
]
for (let a = 0; a < 10; a += 1) {
  for (let b = 0; b < 10; b += 1) {
    const operation = booleanOperations[(a * 10 + b) % booleanOperations.length]
    add('python-control', `设 \`a = ${a}\`、\`b = ${b}\`，布尔表达式 \`${operation.expression}\` 的值是什么？`, '数值 0 为假，非零数值为真；bool() 会把真值转换为布尔值。', operation.run(a, b))
  }
}

const conversions = [
  { name: 'int', run: (value: string) => Number.parseInt(value, 10) },
  { name: 'float', run: (value: string) => Number(value) },
  { name: 'str', run: (value: string) => value },
  { name: 'bool', run: (value: string) => Boolean(value) },
]
for (let value = 0; value < 25; value += 1) {
  for (const conversion of conversions) {
    add('python-values', `执行 \`${conversion.name}("${value}")\`，结果是什么？`, `${conversion.name} 用于进行对应的类型转换；非空字符串的布尔值为 True。`, conversion.run(String(value)))
  }
}

for (let value = 0; value < 100; value += 1) {
  add('python-list', `执行 \`profile = {"score": ${value}}; profile.get("score")\`，会得到什么？`, '字典的 get 方法会按键读取对应的值。', value)
}

for (let list = 0; list < 10; list += 1) {
  const items = Array.from({ length: 10 }, (_, index) => list * 10 + index)
  for (let value = 0; value < 10; value += 1) {
    add('python-control', `表达式 \`${value} in ${JSON.stringify(items)}\` 的结果是什么？`, 'in 用于检查一个值是否属于可迭代对象。', items.includes(value))
  }
}

for (let start = 0; start < 10; start += 1) {
  for (let threshold = 0; threshold < 10; threshold += 1) {
    const values = Array.from({ length: 10 }, (_, index) => start + index)
    add('python-comprehension', `执行 \`[n * n for n in ${JSON.stringify(values)} if n >= ${threshold}]\`，结果是什么？`, '先筛选满足条件的元素，再对它们计算平方。', values.filter(value => value >= threshold).map(value => value * value))
  }
}

for (let start = 0; start < 10; start += 1) {
  for (let count = 1; count <= 10; count += 1) {
    const stop = start + count
    const sum = Array.from({ length: count }, (_, index) => start + index).reduce((total, value) => total + value, 0)
    add('python-control', `循环 \`for n in range(${start}, ${stop}): total += n\` 完成后，total 增加了多少？`, 'range 的终点不包含在循环中。', sum)
  }
}

const setOperations = [
  { symbol: '|', run: (left: number[], right: number[]) => [...new Set([...left, ...right])].sort((a, b) => a - b) },
  { symbol: '&', run: (left: number[], right: number[]) => left.filter(value => right.includes(value)) },
  { symbol: '-', run: (left: number[], right: number[]) => left.filter(value => !right.includes(value)) },
  { symbol: '^', run: (left: number[], right: number[]) => [...left.filter(value => !right.includes(value)), ...right.filter(value => !left.includes(value))].sort((a, b) => a - b) },
]
for (let offset = 0; offset < 25; offset += 1) {
  for (const operation of setOperations) {
    const left = [offset, offset + 1, offset + 2]
    const right = [offset + 1, offset + 2, offset + 3]
    add('python-list', `集合 \`{${left.join(', ')}}\` 与 \`{${right.join(', ')}}\` 使用运算符 \`${operation.symbol}\`，结果是什么？`, '集合运算会自动去重；& 求交集，| 求并集，- 求差集，^ 求对称差。', operation.run(left, right))
  }
}

for (let base = 0; base < 10; base += 1) {
  const values = Array.from({ length: 5 }, (_, index) => `item-${base}-${index}`)
  for (let index = -5; index < 5; index += 1) {
    const tuple = `(${values.map(value => JSON.stringify(value)).join(', ')})`
    add('python-list', `元组 \`${tuple}\` 执行索引 \`${index}\`，结果是什么？`, '元组也支持从 0 开始的正索引和从末尾开始的负索引。', values[index < 0 ? values.length + index : index])
  }
}

for (let value = 0; value < 10; value += 1) {
  for (let increment = 0; increment < 10; increment += 1) {
    add('python-functions', `函数 \`def add_${value}_${increment}(x): return x + ${increment}\` 被传入 \`${value}\`，返回什么？`, 'return 会把表达式的值作为函数调用结果。', value + increment)
  }
}

const repeatableWords = ['go', 'hi', 'ok', 'py', 'cat', 'sun', 'red', 'yes', 'run', 'abc']
for (const word of repeatableWords) {
  for (let count = 1; count <= 10; count += 1) {
    add('python-values', `表达式 \`"${word}" * ${count}\` 的结果是什么？`, '字符串乘以整数会重复字符串指定次数。', word.repeat(count))
  }
}

if (bank.length !== 2000) throw new Error(`Python 练习题应为 2000 道，实际生成 ${bank.length} 道`)
export const pythonQuestionBank: Question[] = bank

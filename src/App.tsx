import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, Check, CheckCircle2, ChevronRight, CircleHelp, Clock3, Code2, Flame, GraduationCap, Home, Lightbulb, Moon, RotateCcw, Search, Sparkles, Sun, Terminal, UserRound, X } from 'lucide-react'
import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'
import { lessons, questions, topics } from './content'
import { emptyProgress, loadProgress, recordAnswer, reviewOrder, STORAGE_KEY } from './progress'
import { nextInQueue, topicQueue } from './quiz'
import { terminology } from './terminology'
import type { FontSize, Importance, Lesson, Progress, Question, QuestionProgress, RankedLesson, TopicId } from './types'

hljs.registerLanguage('learning-shell', api => ({
  name: 'Shell',
  contains: [
    api.HASH_COMMENT_MODE, api.QUOTE_STRING_MODE, api.APOS_STRING_MODE,
    { className: 'variable', begin: /\$(?:[A-Za-z_]\w*|[?$!]|\{[^}]+\})/ },
    { className: 'built_in', begin: /\b(?:ls|pwd|cd|mkdir|cp|mv|rm|chmod|ps|kill|grep|echo|find|cat|head|tail|tar|curl|wget|ping|getent|hostname|ip|ss|ssh|scp|export|printf|sed|awk|whoami|id|sudo|systemctl|journalctl|gzip|gunzip|sha256sum|df|du|sort|uniq|wc|docker|conda|python|pip|git)\b/ },
    { className: 'attr', begin: /--?[A-Za-z][\w-]*(?:=[\w.]+)?/ },
    { className: 'number', begin: /\b\d+(?:\.\d+)?\b/ },
  ],
}))
hljs.registerLanguage('python', python)

type Page = 'home' | 'courses' | 'review' | 'profile'
type Screen = { kind: 'main' } | { kind: 'topic'; topic: TopicId } | { kind: 'lesson'; lessonId: string } | { kind: 'quiz'; questionId: string }

const blankQuestion = (): QuestionProgress => ({ attempts: 0, correct: 0, streak: 0, nextReview: 0, lastAnswered: 0, lastCorrect: false, favorite: false, history: [] })
const topicOf = (lesson: Lesson) => topics.find(topic => topic.id === lesson.topic)!
const questionFor = (lessonId: string) => questions.find(question => question.lessonId === lessonId)!
const formatDate = (time: number) => new Date(time).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
const fontSizes: { value: FontSize; label: string }[] = [
  { value: 'normal', label: '标准' },
  { value: 'large', label: '大' },
  { value: 'extra-large', label: '特大' },
]

function App() {
  const [loaded] = useState(() => {
    try { return { data: loadProgress(window.localStorage), error: '' } }
    catch { return { data: emptyProgress(), error: '读取本地进度失败，数据可能损坏或浏览器禁用了存储。为避免覆盖原数据，暂不保存新进度。' } }
  })
  const [progress, setProgress] = useState<Progress>(loaded.data)
  const [storageError, setStorageError] = useState(loaded.error)
  const [blocked, setBlocked] = useState(Boolean(loaded.error))
  const [page, setPage] = useState<Page>('home')
  const [screen, setScreen] = useState<Screen>({ kind: 'main' })
  const [query, setQuery] = useState('')
  const [now, setNow] = useState(Date.now())
  const [quizQueue, setQuizQueue] = useState<string[]>([])
  const theme = progress.theme ?? 'dark'
  const fontSize = progress.fontSize ?? 'normal'
  const fontSizeIndex = fontSizes.findIndex(item => item.value === fontSize)

  useEffect(() => {
    if (blocked) return
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); setStorageError('') }
    catch { setStorageError('保存失败：浏览器存储不可用或空间不足，当前进度可能在关闭页面后丢失。') }
  }, [progress, blocked])
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const reviewQuestions = useMemo(() => questions.filter(q => {
    const p = progress.questions[q.id]
    return p && !progress.skippedLessons.includes(q.lessonId) && (p.attempts > 0 || p.favorite)
  }).sort((a, b) => reviewOrder(progress.questions[a.id], progress.questions[b.id], now)), [progress, now])
  const dueCount = reviewQuestions.filter(q => progress.questions[q.id].attempts > 0 && progress.questions[q.id].nextReview <= now).length
  const answeredCount = Object.values(progress.questions).filter(p => p.attempts > 0).length
  const favorites = Object.values(progress.questions).filter(p => p.favorite).length
  const history = questions.flatMap(question => (progress.questions[question.id]?.history ?? []).map(entry => ({ ...entry, question }))).sort((a, b) => b.at - a.at)
  const goPage = (next: Page) => { setPage(next); setScreen({ kind: 'main' }); window.scrollTo(0, 0) }
  const goScreen = (next: Screen, queueOverride?: string[]) => {
    if (next.kind === 'quiz' && screen.kind !== 'quiz') {
      const current = questions.find(question => question.id === next.questionId)!
      const lesson = lessons.find(item => item.id === current.lessonId)!
      const queue = queueOverride ?? (screen.kind === 'main' && page === 'review'
        ? reviewQuestions.map(question => question.id)
        : topicQueue(lessons, questions, lesson, progress.skippedLessons))
      setQuizQueue(queue)
    }
    setScreen(next); window.scrollTo(0, 0)
  }
  const startTopicLearning = (topicId: TopicId) => {
    const firstLesson = lessons.find(lesson => lesson.topic === topicId && !progress.skippedLessons.includes(lesson.id))
    if (!firstLesson) return
    const queue = topicQueue(lessons, questions, firstLesson, progress.skippedLessons)
    if (queue.length) goScreen({ kind: 'quiz', questionId: queue[0] }, queue)
  }
  const openLesson = (lesson: Lesson) => {
    setProgress(prev => ({ ...prev, readLessons: prev.readLessons.includes(lesson.id) ? prev.readLessons : [...prev.readLessons, lesson.id] }))
    goScreen({ kind: 'lesson', lessonId: lesson.id })
  }
  const toggleFavorite = (id: string) => setProgress(prev => ({
    ...prev, questions: { ...prev.questions, [id]: { ...(prev.questions[id] ?? blankQuestion()), favorite: !prev.questions[id]?.favorite } },
  }))
  const toggleSkippedLesson = (id: string) => setProgress(prev => ({
    ...prev,
    skippedLessons: prev.skippedLessons.includes(id)
      ? prev.skippedLessons.filter(lessonId => lessonId !== id)
      : [...prev.skippedLessons, id],
  }))
  const answerQuestion = (question: Question, correct: boolean) => {
    const time = Date.now()
    setNow(time)
    setProgress(prev => ({ ...prev, questions: { ...prev.questions, [question.id]: recordAnswer(prev.questions[question.id], correct, time) } }))
  }
  const selectedLesson = screen.kind === 'lesson' ? lessons.find(lesson => lesson.id === screen.lessonId) : undefined
  const selectedQuestion = screen.kind === 'quiz' ? questions.find(question => question.id === screen.questionId) : undefined
  const questionLesson = selectedQuestion && lessons.find(lesson => lesson.id === selectedQuestion.lessonId)
  const search = query.trim().toLowerCase()
  const filteredLessons = search ? lessons.filter(lesson => [lesson.title, lesson.summary, lesson.chapter, lesson.syntax, topicOf(lesson).name, ...lesson.parameters.flatMap(p => [p.name, p.description])].join(' ').toLowerCase().includes(search)) : []
  const navigation: { id: Page; label: string; icon: typeof Home }[] = [
    { id: 'home', label: '首页', icon: Home }, { id: 'courses', label: '课程', icon: BookOpen },
    { id: 'review', label: '复习', icon: RotateCcw }, { id: 'profile', label: '我的', icon: UserRound },
  ]

  const quizIndex = screen.kind === 'quiz' ? quizQueue.indexOf(screen.questionId) : -1
  const nextQuestionId = screen.kind === 'quiz' ? nextInQueue(quizQueue, screen.questionId) : undefined

  return <div className={`app-shell theme-${theme} font-${fontSize}`}>
    <aside className="sidebar">
      <button className="brand" onClick={() => goPage('home')} aria-label="码上学首页"><span className="brand-icon"><Code2 size={21}/></span><span>码上学<small>CODE & GROW</small></span></button>
      <div className="sidebar-label">学习空间</div>
      <nav className="desktop-nav" aria-label="主导航">{navigation.map(item => <button key={item.id} className={page === item.id ? 'active' : ''} onClick={() => goPage(item.id)}><item.icon size={19}/>{item.label}{item.id === 'review' && dueCount > 0 && <span className="nav-count">{dueCount}</span>}</button>)}</nav>
      <div className="sidebar-note"><span className="note-icon"><Sparkles size={18}/></span><strong>每天进步一点点</strong><p>坚持学习，你比昨天的自己更进一步。</p><span>KEEP LEARNING ✦</span></div>
      <div className="sidebar-footer">用好奇心，开启新技能 <span>✳</span></div>
    </aside>

    <div className="main-wrap">
      <header className="topbar"><div className="mobile-brand"><span className="brand-icon"><Code2 size={19}/></span><b>码上学</b></div><div className="top-greeting">你好，学习者 <span>✳</span></div><div className="top-right"><span className="top-pill"><Flame size={15}/> 一起保持学习</span><button className="font-size-button" onClick={() => setProgress(prev => ({ ...prev, fontSize: fontSizes[(fontSizeIndex + 1) % fontSizes.length].value }))} aria-label={`字体大小：${fontSizes[fontSizeIndex].label}，点击切换`} title="切换字体大小">字号: {fontSizes[fontSizeIndex].label}</button><button className="avatar theme-toggle" onClick={() => setProgress(prev => ({ ...prev, theme: theme === 'light' ? 'dark' : 'light' }))} aria-label={theme === 'light' ? '切换到暗黑模式' : '切换到明亮模式'} title={theme === 'light' ? '切换到暗黑模式' : '切换到明亮模式'}>{theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}</button><button className="avatar" onClick={() => goPage('profile')} aria-label="我的学习"><UserRound size={18}/></button></div></header>
      {storageError && <div className="storage-alert" role="alert">{storageError} {blocked && <button onClick={() => { if (window.confirm('这会覆盖无法读取的本地进度，确定重新开始吗？')) { setProgress(emptyProgress()); setBlocked(false) } }}>清空并重新开始</button>}</div>}
      <main className="content">
        {screen.kind === 'main' && page === 'home' && <>
          <div className="welcome"><div><div className="eyebrow"><span className="live-dot"/> YOUR LEARNING SPACE</div><h1>今天也来<span>进步一点点</span><i> ✦</i></h1><p>从一个小知识点开始，慢慢积累大本领。</p></div><span className="welcome-date">LEARN AT YOUR OWN PACE <span>↗</span></span></div>
          <section className="hero">
            <div className="hero-copy"><div className="hero-label"><Sparkles size={14}/> 开启你的学习之旅</div><h2>把好奇心<br/>变成<span>真本领。</span></h2><p>不必急着学会所有，<br/>每一次练习，都是向前的一步。</p><button className="primary-button" onClick={() => goPage('courses')}>开始学习 <ArrowRight size={17}/></button></div>
            <div className="hero-art" aria-hidden="true"><div className="art-stars">✳ <span>✦</span></div><div className="art-window"><div className="art-window-head"><span>● ● ●</span><span>hello_world.py</span></div><div className="art-code"><div><em>01</em> <span>while</span> curious:</div><div><em>02</em>　 learn_something()</div><div><em>03</em>　 <span>print</span>(<b>"成长 +1"</b>)</div><div className="art-cursor">▌</div></div></div><div className="art-badge"><span>✦</span><div><b>小步前进</b><small>BIG PROGRESS</small></div></div><div className="art-circle">✺</div></div>
          </section>
          <div className="stats-row"><Stat icon={<BookOpen size={19}/>} color="green" value={`${progress.readLessons.filter(id => lessons.some(l => l.id === id)).length}`} label="已学习知识点" sub={`共 ${lessons.length} 个知识点`}/><Stat icon={<CheckCircle2 size={19}/>} color="blue" value={`${answeredCount}`} label="已练习题目" sub={`共 ${questions.length} 道练习`}/><Stat icon={<Clock3 size={19}/>} color="orange" value={`${dueCount}`} label="待复习" sub="温故而知新"/></div>
          <section className="section"><div className="section-heading"><div><div className="section-kicker">EXPLORE & LEARN</div><h2>探索学习主题 <span>✳</span></h2><p>选择感兴趣的方向，开始你的第一步</p></div><button className="text-button" onClick={() => goPage('courses')}>全部课程 <ArrowRight size={16}/></button></div><div className="topic-grid">{topics.map((topic, index) => <TopicCard key={topic.id} topic={topic} index={index} progress={progress} onClick={() => goScreen({ kind: 'topic', topic: topic.id })} onLearn={() => startTopicLearning(topic.id)}/>)}</div></section>
          <section className="review-banner"><div className="review-banner-icon"><RotateCcw size={22}/></div><div><strong>学过的知识，记得常回来看看</strong><p>通过间隔复习，让知识真正成为你的本领。</p></div><button onClick={() => goPage('review')}>去复习 <ArrowRight size={16}/></button></section>
        </>}
        {screen.kind === 'main' && page === 'courses' && <><PageHeader eyebrow="YOUR LEARNING PATH" title="探索课程" description="选择一个方向，按照自己的节奏学习。" /><div className="search-box"><Search size={19}/><input aria-label="搜索知识点" placeholder="搜索命令、参数或知识点..." value={query} onChange={event => setQuery(event.target.value)}/>{query && <button onClick={() => setQuery('')} aria-label="清除搜索"><X size={18}/></button>}</div>{search ? <section className="section"><h2 className="list-heading">搜索结果 <span>{filteredLessons.length}</span></h2>{filteredLessons.length ? <div className="lesson-list">{filteredLessons.map(lesson => <LessonRow key={lesson.id} lesson={lesson} read={progress.readLessons.includes(lesson.id)} skipped={progress.skippedLessons.includes(lesson.id)} onClick={() => openLesson(lesson)}/>)}</div> : <Empty icon={<Search/>} title="没有找到相关内容" text="试试其他命令、参数或关键词。"/>}</section> : <section className="section"><div className="section-heading"><div><div className="section-kicker">ALL TOPICS</div><h2>选择你的学习方向</h2><p>每个知识点都配有说明、示例和练习</p></div></div><div className="topic-grid">{topics.map((topic, index) => <TopicCard key={topic.id} topic={topic} index={index} progress={progress} onClick={() => goScreen({ kind: 'topic', topic: topic.id })} onLearn={() => startTopicLearning(topic.id)}/>)}</div></section>}<p className="scope-note">首版覆盖常用基础知识，并非所有命令和参数。示例以常见 Linux / Bash、Docker CLI、Python 3、Conda 和 Git 版本为参考，实际行为请以所用版本及官方文档为准。</p></>}
        {screen.kind === 'main' && page === 'review' && <><PageHeader eyebrow="PRACTICE MAKES PROGRESS" title="复习中心" description="把遗忘的知识捡起来，让每一次学习更牢固。" /><div className="review-summary"><div className="summary-icon"><RotateCcw size={22}/></div><div><strong>{dueCount > 0 ? `有 ${dueCount} 道题目到期啦` : '目前没有到期的题目'}</strong><p>答错 10 分钟后复习；答对后间隔逐渐延长。收藏的题目随时可以练习。</p></div></div><div className="section"><div className="section-heading"><div><div className="section-kicker">YOUR REVIEW QUEUE</div><h2>复习队列 <span>✳</span></h2><p>到期题目优先，其次按收藏、错题和时间排序</p></div></div>{reviewQuestions.length ? <div className="lesson-list">{reviewQuestions.map(question => {
          const lesson = lessons.find(item => item.id === question.lessonId)!
          const p = progress.questions[question.id]
          const due = p.attempts > 0 && p.nextReview <= now
          return <button className="review-row" key={question.id} onClick={() => goScreen({ kind: 'quiz', questionId: question.id })}><span className={`topic-symbol ${topicOf(lesson).color}`}>{topicOf(lesson).icon}</span><span className="row-main"><strong>{question.prompt}</strong><small>{topicOf(lesson).name} · {p.attempts === 0 ? '尚未作答' : due ? '已到复习时间' : `下次复习 ${formatDate(p.nextReview)}`}</small></span>{p.favorite && <Bookmark className="saved-icon" size={17} fill="currentColor"/>}<span className={`status-tag ${due ? 'due' : ''}`}>{due ? '待复习' : p.attempts === 0 ? '收藏' : '可练习'}</span><ChevronRight size={17}/></button>
        })}</div> : <Empty icon={<RotateCcw/>} title="复习队列还是空的" text="完成一道练习或收藏题目后，就能在这里复习。"><button className="primary-button" onClick={() => goPage('courses')}>去学习 <ArrowRight size={16}/></button></Empty>}</div></>}
        {screen.kind === 'main' && page === 'profile' && <><PageHeader eyebrow="A LITTLE BETTER EVERY DAY" title="我的学习" description="每一步都算数，记录属于你的成长。" /><div className="stats-row profile-stats"><Stat icon={<BookOpen size={19}/>} color="green" value={`${progress.readLessons.length}`} label="已学习知识点" sub={`共 ${lessons.length} 个`}/><Stat icon={<CheckCircle2 size={19}/>} color="blue" value={`${answeredCount}`} label="已练习题目" sub={`共 ${questions.length} 道`}/><Stat icon={<Bookmark size={19}/>} color="orange" value={`${favorites}`} label="收藏题目" sub="随时回顾"/></div><div className="info-card"><div className="info-icon"><CircleHelp size={20}/></div><div><h3>关于学习记录</h3><p>进度、答题记录和收藏仅保存在当前浏览器，不需要账号。清除站点数据、更换浏览器或设备后，记录将无法恢复。</p><p>复习时间从每次答题开始计算：答错为 10 分钟，连续答对依次为 1、3、7、14、30 天，此后逐渐延长，最长 180 天。需要打开网页查看到期题目，不会发送通知。</p></div></div><div className="info-card"><div className="info-icon"><Sparkles size={20}/></div><div><h3>未来还可以学习什么？</h3><p>SSH、网络基础和 SQL 是很好的下一步方向，当前版本尚未收录。</p></div></div><section className="section"><div className="section-heading"><div><div className="section-kicker">LEARNING HISTORY</div><h2>最近答题记录</h2><p>显示最近 20 次作答</p></div></div>{history.length ? <div className="lesson-list">{history.slice(0, 20).map((entry, index) => <button className="review-row" key={`${entry.question.id}-${entry.at}-${index}`} onClick={() => goScreen({ kind: 'quiz', questionId: entry.question.id })}><span className={`topic-symbol ${entry.correct ? 'green' : 'orange'}`}>{entry.correct ? <Check size={18}/> : <X size={18}/>}</span><span className="row-main"><strong>{entry.question.prompt}</strong><small>{formatDate(entry.at)} · {entry.correct ? '回答正确' : '回答错误'}</small></span><ChevronRight size={17}/></button>)}</div> : <Empty icon={<Clock3/>} title="还没有答题记录" text="开始练习后，你的学习足迹会出现在这里。"/>}</section></>}
        {screen.kind === 'topic' && (() => {
          const topic = topics.find(item => item.id === screen.topic)!
          const topicLessons = lessons.filter(lesson => lesson.topic === topic.id)
          const chapters = [...new Set(topicLessons.map(lesson => lesson.chapter))]
          return <><Back onClick={() => goPage('courses')} label="返回课程"/><div className="topic-header"><span className={`topic-symbol large ${topic.color}`}>{topic.icon}</span><div className="topic-header-copy"><div className="section-kicker">LEARNING TOPIC</div><h1>{topic.name}</h1><p>{topic.description} · {questions.filter(question => topicLessons.some(lesson => lesson.id === question.lessonId)).length} 道题</p></div><button className="primary-button topic-start-button" disabled={!topicLessons.some(lesson => !progress.skippedLessons.includes(lesson.id))} onClick={() => startTopicLearning(topic.id)}>一键学习 <ArrowRight size={16}/></button></div><div className="topic-progress"><div><strong>学习进度</strong><span>{topicLessons.filter(lesson => progress.readLessons.includes(lesson.id)).length} / {topicLessons.length} 知识点</span></div><div className="progress-track"><span style={{ width: `${topicLessons.filter(lesson => progress.readLessons.includes(lesson.id)).length / topicLessons.length * 100}%` }}/></div><p className="study-ratio">学习队列按“必须 5 · 常用 3 · 不常用 1 · 基本不用 1”的比例穿插；某等级题量不足时自动跳过。标记为“不重要”的内容不会加入学习和复习队列。</p></div>{chapters.map((chapter, index) => <section className="chapter" key={chapter}><div className="chapter-heading"><span>{String(index + 1).padStart(2, '0')}</span><div><h2>{chapter}</h2><p>CHAPTER {String(index + 1).padStart(2, '0')}</p></div></div><div className="lesson-list">{topicLessons.filter(lesson => lesson.chapter === chapter).map(lesson => <LessonRow key={lesson.id} lesson={lesson} read={progress.readLessons.includes(lesson.id)} skipped={progress.skippedLessons.includes(lesson.id)} onClick={() => openLesson(lesson)}/>)}</div></section>)}</>
        })()}
        {selectedLesson && <><Back onClick={() => goScreen({ kind: 'topic', topic: selectedLesson.topic })} label={`返回 ${topicOf(selectedLesson).name}`}/><div className="lesson-header"><div className="section-kicker">{topicOf(selectedLesson).name.toUpperCase()} / {selectedLesson.chapter}</div><h1>{selectedLesson.title}</h1><p>{selectedLesson.summary}</p><ImportanceTag importance={selectedLesson.importance}/></div><div className="learning-card"><h2><span className="heading-number">01</span> 语法与用法</h2><CodeBlock code={selectedLesson.syntax} lesson={selectedLesson}/><h2><span className="heading-number">02</span> 参数详解</h2><div className="parameter-list">{selectedLesson.parameters.map(param => <div key={param.name}><code>{param.name}</code><p>{param.description}</p></div>)}</div><h2><span className="heading-number">03</span> 名称与缩写</h2><div className="parameter-list">{(terminology[selectedLesson.id] ?? []).map(item => <div key={item.term}><code>{item.term}</code><p>{item.meaning}</p></div>)}</div><h2><span className="heading-number">04</span> 看个例子</h2><CodeBlock code={selectedLesson.example} lesson={selectedLesson}/><p className="example-explanation">{selectedLesson.explanation}</p>{selectedLesson.caution && <div className="caution"><strong>使用前注意</strong><p>{selectedLesson.caution}</p></div>}<div className="source">内容以常见版本为参考 · <a href={selectedLesson.source} target="_blank" rel="noreferrer">查看官方资料 ↗</a></div></div><div className="lesson-action"><div><strong>{progress.skippedLessons.includes(selectedLesson.id) ? '已标记为不重要' : '准备好了吗？'}</strong><p>{progress.skippedLessons.includes(selectedLesson.id) ? '此知识点暂不加入学习和复习队列。' : '从这个知识点开始连续练习。'}</p></div><button className="secondary-button skip-lesson-button" aria-pressed={progress.skippedLessons.includes(selectedLesson.id)} onClick={() => toggleSkippedLesson(selectedLesson.id)}>{progress.skippedLessons.includes(selectedLesson.id) ? '取消不重要标记' : '标为不重要，暂不学习'}</button>{!progress.skippedLessons.includes(selectedLesson.id) && <button className="primary-button" onClick={() => goScreen({ kind: 'quiz', questionId: questionFor(selectedLesson.id).id })}>开始练习 <ArrowRight size={17}/></button>}</div></>}
        {selectedQuestion && questionLesson && <Quiz key={selectedQuestion.id} question={selectedQuestion} lesson={questionLesson} progress={progress.questions[selectedQuestion.id]} position={quizIndex + 1} total={quizQueue.length} onNext={nextQuestionId ? () => goScreen({ kind: 'quiz', questionId: nextQuestionId }) : undefined} onBack={() => goScreen({ kind: 'lesson', lessonId: questionLesson.id })} onFavorite={() => toggleFavorite(selectedQuestion.id)} onAnswer={correct => answerQuestion(selectedQuestion, correct)} onReview={() => goPage('review')}/>}
      </main>
      <footer className="footer"><span>© 码上学 · 每天进步一点点</span><span>MADE FOR CURIOUS MINDS ✦</span></footer>
    </div>
    <nav className="mobile-nav" aria-label="主导航">{navigation.map(item => <button key={item.id} className={page === item.id && screen.kind === 'main' ? 'active' : ''} onClick={() => goPage(item.id)}><span><item.icon size={20}/>{item.id === 'review' && dueCount > 0 && <i/>}</span>{item.label}</button>)}</nav>
  </div>
}

function Stat({ icon, color, value, label, sub }: { icon: React.ReactNode; color: string; value: string; label: string; sub: string }) {
  return <div className="stat"><span className={`stat-icon ${color}`}>{icon}</span><div><div className="stat-top"><strong>{value}</strong><span>{label}</span></div><small>{sub}</small></div><span className="stat-spark">✳</span></div>
}
function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) { return <div className="page-header"><div className="eyebrow"><span className="live-dot"/>{eyebrow}</div><h1>{title}<i> ✦</i></h1><p>{description}</p></div> }
function Back({ onClick, label }: { onClick: () => void; label: string }) { return <button className="back-button" onClick={onClick}><ArrowLeft size={17}/>{label}</button> }
function TopicCard({ topic, index, progress, onClick, onLearn }: { topic: typeof topics[number]; index: number; progress: Progress; onClick: () => void; onLearn: () => void }) {
  const items = lessons.filter(lesson => lesson.topic === topic.id)
  const read = items.filter(lesson => progress.readLessons.includes(lesson.id)).length
  const count = questions.filter(question => items.some(lesson => lesson.id === question.lessonId)).length
  const canLearn = items.some(lesson => !progress.skippedLessons.includes(lesson.id))
  return <article className="topic-card"><button className="topic-card-main" onClick={onClick}><div className="topic-card-top"><span className={`topic-symbol ${topic.color}`}>{topic.icon}</span><span className="topic-index">0{index + 1} / 05</span></div><h3>{topic.name}</h3><div className="topic-subtitle">{topic.subtitle}</div><p>{topic.description}</p><div className="topic-card-bottom"><span>{items.length} 知识点 · {count} 题</span><span className="topic-arrow"><ArrowRight size={16}/></span></div><div className="card-progress"><span style={{ width: `${read / items.length * 100}%` }}/></div></button><button className="primary-button topic-start-button" disabled={!canLearn} onClick={onLearn}>一键学习 <ArrowRight size={15}/></button></article>
}
function ImportanceTag({ importance }: { importance: Importance }) {
  const labels = { must: '必须', common: '常用', uncommon: '不常用', rare: '基本不用' }
  return <span className={`importance-tag importance-${importance}`}>{labels[importance]}</span>
}
function LessonRow({ lesson, read, skipped, onClick }: { lesson: RankedLesson; read: boolean; skipped?: boolean; onClick: () => void }) {
  return <button className={`lesson-row ${skipped ? 'lesson-skipped' : ''}`} onClick={onClick}><span className={`topic-symbol ${topicOf(lesson).color}`}><Terminal size={19}/></span><span className="row-main"><strong>{lesson.title}</strong><small>{lesson.summary}</small></span><ImportanceTag importance={lesson.importance}/>{skipped ? <span className="read-label">暂不学</span> : read && <span className="read-label"><Check size={14}/> 已学习</span>}<ChevronRight size={18}/></button>
}
function Empty({ icon, title, text, children }: { icon: React.ReactNode; title: string; text: string; children?: React.ReactNode }) { return <div className="empty"><div>{icon}</div><h3>{title}</h3><p>{text}</p>{children}</div> }

function CodeBlock({ code, lesson }: { code: string; lesson: Lesson }) {
  const language = lesson.topic === 'python' && !['python-run', 'python-pip', 'python-venv'].includes(lesson.id) ? 'python' : 'learning-shell'
  return <pre><code className="hljs" dangerouslySetInnerHTML={{ __html: hljs.highlight(code, { language }).value }}/></pre>
}

function AnswerReference({ lesson }: { lesson: Lesson }) {
  return <section className="answer-reference" aria-label="相关用法和缩写">
    <h3>相关用法与参数</h3>
    <p>{lesson.summary}</p>
    <CodeBlock code={lesson.syntax} lesson={lesson}/>
    <div className="parameter-list">{lesson.parameters.map(param => <div key={param.name}><code>{param.name}</code><p>{param.description}</p></div>)}</div>
    <h3>名称与缩写</h3>
    <div className="parameter-list">{(terminology[lesson.id] ?? []).map(item => <div key={item.term}><code>{item.term}</code><p>{item.meaning}</p></div>)}</div>
    <h3>实际例子</h3>
    <CodeBlock code={lesson.example} lesson={lesson}/>
    <p>{lesson.explanation}</p>
    {lesson.caution && <div className="caution"><strong>使用前注意</strong><p>{lesson.caution}</p></div>}
    <p className="reference-source">不同工具的相同短选项含义可能不同，请结合命令和版本理解。<a href={lesson.source} target="_blank" rel="noreferrer">查看参考资料 ↗</a></p>
  </section>
}

function Quiz({ question, lesson, progress, position, total, onNext, onBack, onFavorite, onAnswer, onReview }: { question: Question; lesson: Lesson; progress?: QuestionProgress; position: number; total: number; onNext?: () => void; onBack: () => void; onFavorite: () => void; onAnswer: (correct: boolean) => void; onReview: () => void }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [hint, setHint] = useState(false)
  const submit = () => { if (selected === null || submitted) return; onAnswer(selected === question.answer); setSubmitted(true) }
  return <>
    <Back onClick={onBack} label="返回知识点"/>
    <div className="quiz-top">
      <div><div className="section-kicker">PRACTICE TIME</div><h1>来练习一下 <i>✦</i></h1><p>{topicOf(lesson).name} · {lesson.title}</p></div>
      <button className={`favorite-button ${progress?.favorite ? 'is-favorite' : ''}`} onClick={onFavorite} aria-pressed={Boolean(progress?.favorite)}><Bookmark size={18} fill={progress?.favorite ? 'currentColor' : 'none'}/>{progress?.favorite ? '已收藏' : '收藏'}</button>
    </div>
    <div className="quiz-card">
      <div className="quiz-label"><span>单选题</span><span>第 {position} / {total} 题</span></div>
      <h2>{question.prompt}</h2>
      <div className="options" role="radiogroup" aria-label="选择答案" onKeyDown={event => {
        if (submitted || !['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) return
        event.preventDefault()
        const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'))
        const focused = buttons.findIndex(button => button === document.activeElement)
        const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1
        const index = ((focused < 0 ? 0 : focused) + direction + buttons.length) % buttons.length
        setSelected(index)
        buttons[index]?.focus()
      }}>{question.options.map((option, index) =>
        <button role="radio" aria-checked={selected === index} tabIndex={selected === index || (selected === null && index === 0) ? 0 : -1} disabled={submitted} className={`option ${selected === index ? 'selected' : ''} ${submitted && index === question.answer ? 'correct' : ''} ${submitted && selected === index && index !== question.answer ? 'incorrect' : ''}`} onClick={() => setSelected(index)} key={option}><span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{submitted && index === question.answer && <CheckCircle2 size={19}/>}</button>
      )}</div>
      <button className="hint-button" onClick={() => setHint(!hint)} aria-expanded={hint}><Lightbulb size={17}/>{hint ? '收起提示' : '需要一点提示？'}</button>
      {hint && <div className="hint-content">{question.hint}</div>}
      {!submitted ? <button className="primary-button submit-button" disabled={selected === null} onClick={submit}>提交答案 <ArrowRight size={17}/></button> :
        <div className="answer-panel">
          <div role="status" className={selected === question.answer ? 'answer-correct' : 'answer-incorrect'}>{selected === question.answer ? '回答正确，做得好！' : '没关系，再看看解析'}<span>正确答案：{String.fromCharCode(65 + question.answer)}</span></div>
          <h3>逐项解析</h3>
          {question.explanations.map((text, index) => <p key={text}><b>{String.fromCharCode(65 + index)}.</b> {text}</p>)}
          {onNext && <button className="text-button quick-next" onClick={onNext}>下一题 <ArrowRight size={16}/></button>}
          <AnswerReference lesson={lesson}/>
          <p className="next-review">下次复习：{progress ? formatDate(progress.nextReview) : '已安排'}</p>
          <div className="answer-actions">
            {onNext ? <button className="primary-button" onClick={onNext}>下一题 <ArrowRight size={16}/></button> : <button className="primary-button" onClick={onReview}>已完成，查看复习队列 <ArrowRight size={16}/></button>}
            <button className="secondary-button" onClick={() => { setSelected(null); setSubmitted(false); setHint(false) }}>再练一次</button>
            <button className="secondary-button" onClick={onReview}>复习队列</button>
          </div>
        </div>}
    </div>
    <div className="quiz-foot"><GraduationCap size={17}/> 每一次练习，都是进步的开始。</div>
  </>
}

export default App

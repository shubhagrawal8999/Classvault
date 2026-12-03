import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  Download,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { renderAsync } from 'docx-preview'
import { subjects, type Note, type Question, type Subject } from './content'

type Theme = 'light' | 'dark'
type Page = 'home' | 'notes' | 'questions'
type SubjectFilter = string

interface SelectedMaterial {
  subject: Subject
  unit: Note
}

const filters: { id: SubjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...subjects.map((subject) => ({ id: subject.id, label: subject.name })),
]

const subjectAliases: Record<string, string> = {
  'basic-electrical-engineering': 'bee',
  'fundamentals-of-programming': 'c-programming',
}

function getDataSubjectId(filter: SubjectFilter) {
  return subjectAliases[filter] ?? filter
}

function getCatalogSubjectId(subjectId: string) {
  return Object.entries(subjectAliases).find(([, dataId]) => dataId === subjectId)?.[0] ?? subjectId
}

function getInitialTheme(): Theme {
  const savedTheme = localStorage.getItem('classvault-theme')
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getPage(): Page {
  if (window.location.pathname === '/notes') return 'notes'
  if (window.location.pathname === '/questions') return 'questions'
  return 'home'
}

function getInitialFilter(): SubjectFilter {
  const subject = new URLSearchParams(window.location.search).get('subject')
  const dataSubject = subject ? getDataSubjectId(subject) : null
  return dataSubject && filters.some((filter) => filter.id === dataSubject)
    ? dataSubject
    : 'all'
}

function fileUrl(fileName: string) {
  return `/materials/${encodeURIComponent(fileName)}`
}

function DocxPreview({ fileName }: { fileName: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const container = containerRef.current

    async function loadDocument() {
      if (!container) return
      setError('')
      setIsLoading(true)
      container.replaceChildren()

      try {
        const response = await fetch(fileUrl(fileName), { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`The document could not be loaded (HTTP ${response.status}).`)
        }

        const document = await response.arrayBuffer()
        if (!active) return

        await renderAsync(document, container, undefined, {
          breakPages: false,
          ignoreWidth: true,
          renderAltChunks: false,
        })
      } catch (cause) {
        if (!active || controller.signal.aborted) return
        setError(cause instanceof Error ? cause.message : 'The document preview failed.')
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void loadDocument()
    return () => {
      active = false
      controller.abort()
      container?.replaceChildren()
    }
  }, [fileName])

  if (error) {
    return <p className="reader-error" role="alert">{error} You can still download the original file.</p>
  }

  return (
    <div className="docx-reader" aria-busy={isLoading}>
      {isLoading && <p className="reader-loading" role="status">Loading notes…</p>}
      <div className="docx-content" ref={containerRef} />
    </div>
  )
}

function MaterialReader({
  material,
  onClose,
}: {
  material: SelectedMaterial
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [pdfLoaded, setPdfLoaded] = useState(false)
  const isPdf = material.unit.fileName.toLowerCase().endsWith('.pdf')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      className="reader-dialog"
      ref={dialogRef}
      aria-labelledby="reader-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <header className="reader-header">
        <div className="reader-heading">
          <span className="reader-subject">{material.subject.name}</span>
          <h2 id="reader-title">{material.unit.title}</h2>
        </div>
        <div className="reader-actions">
          <a
            className="download-button"
            href={fileUrl(material.unit.fileName)}
            download={material.unit.fileName}
          >
            <Download size={17} />
            <span>Download</span>
          </a>
          <button className="close-button" type="button" onClick={onClose} aria-label="Close reader">
            <X size={20} />
          </button>
        </div>
      </header>
      <div
        className={`reader-body${isPdf ? ' reader-body-pdf' : ''}`}
        aria-busy={isPdf ? !pdfLoaded : undefined}
      >
        {isPdf ? (
          <>
            {!pdfLoaded && <p className="reader-loading" role="status">Loading notes…</p>}
            <iframe
              className="pdf-frame"
              src={fileUrl(material.unit.fileName)}
              title={`${material.unit.title} PDF`}
              onLoad={() => setPdfLoaded(true)}
            />
          </>
        ) : (
          <DocxPreview fileName={material.unit.fileName} />
        )}
      </div>
    </dialog>
  )
}

function FilterChips({
  selected,
  onSelect,
}: {
  selected: SubjectFilter
  onSelect: (filter: SubjectFilter) => void
}) {
  return (
    <div className="filter-chips" aria-label="Filter by subject">
      {filters.map((filter) => (
        <button
          className={`filter-chip${selected === filter.id ? ' is-selected' : ''}`}
          key={filter.id}
          type="button"
          aria-pressed={selected === filter.id}
          onClick={() => onSelect(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

function BackLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="back-link" href={href}>
      <ArrowLeft size={17} aria-hidden="true" />
      {children}
    </a>
  )
}

function getTopicCount(filter: SubjectFilter) {
  const subject = subjects.find((item) => item.id === filter)
  return subject?.units.filter(
    (unit) => unit.questions.length > 0 || (unit.resources?.length ?? 0) > 0,
  ).length ?? 0
}

function HomePage() {
  return (
    <main className="home-content">
      <section className="hero" aria-labelledby="home-title">
        <p className="page-eyebrow">ClassVault · Semester 1</p>
        <h1 id="home-title">Your study materials, in one place.</h1>
        <p className="hero-subhead">Browse class notes and review important questions by subject.</p>
      </section>

      <div className="home-sections">
        <section className="home-section-card notes-card" aria-labelledby="notes-card-title">
          <div className="home-card-icon"><BookOpen size={22} aria-hidden="true" /></div>
          <p className="card-kicker">Browse by subject</p>
          <h2 id="notes-card-title">Notes</h2>
          <p>Open and download notes for Physics, C Programming, and BEE.</p>
          <a className="home-card-link" href="/notes">
            Browse notes <ArrowRight size={17} aria-hidden="true" />
          </a>
        </section>
        <section className="home-section-card important-card" aria-labelledby="important-card-title">
          <div className="home-card-icon"><BookmarkCheck size={22} aria-hidden="true" /></div>
          <p className="card-kicker">Practice and review</p>
          <h2 id="important-card-title">Important questions</h2>
          <p>Review key questions, priorities, and answers for each subject.</p>
          <a className="home-card-link" href="/questions">
            View questions <ArrowRight size={17} aria-hidden="true" />
          </a>
        </section>
      </div>
    </main>
  )
}

function NotesPage({
  selectedFilter,
  setSelectedFilter,
  openMaterial,
  selectedUnit,
}: {
  selectedFilter: SubjectFilter
  setSelectedFilter: (filter: SubjectFilter) => void
  openMaterial: (subject: Subject, unit: Note) => void
  selectedUnit: string | null
}) {
  const visibleSubjects = useMemo(
    () =>
      subjects.flatMap((subject) => {
        if (selectedFilter !== 'all' && subject.id !== getDataSubjectId(selectedFilter)) return []
        const matchingUnits = subject.notes.filter((note) =>
          !selectedUnit || note.id === selectedUnit,
        )
        return matchingUnits.length ? [{ subject, units: matchingUnits }] : []
      }),
    [selectedFilter, selectedUnit],
  )

  return (
    <main className="content-page">
      <BackLink href="/">Back to home</BackLink>
      <div className="page-heading">
        <p className="page-eyebrow">Study materials</p>
        <h1>Notes</h1>
        <p>Choose a subject to open or download its notes.</p>
      </div>
      <div className="page-tools">
        <FilterChips selected={selectedFilter} onSelect={setSelectedFilter} />
      </div>
      <div className="group-list">
        {visibleSubjects.map(({ subject, units }) => (
          <section className="subject-group" key={subject.id} aria-labelledby={`notes-${subject.id}`}>
            <div className="group-heading">
              <h2 id={`notes-${subject.id}`}>{subject.name}</h2>
              <span>{units.length} {units.length === 1 ? 'unit' : 'units'}</span>
            </div>
            <div className="unit-list">
              {units.map((unit) => (
                <article className="notes-unit-row" key={unit.id}>
                  <div className="unit-details">
                    <h3>{unit.title}</h3>
                    {unit.pageCount && <span>{unit.pageCount} pages</span>}
                    {unit.topicId && (
                      <a
                        className="unit-cross-link"
                        href={`/questions?subject=${encodeURIComponent(getCatalogSubjectId(subject.id))}&unit=${encodeURIComponent(unit.topicId)}`}
                      >
                        Questions from this unit <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>
                  <div className="unit-actions">
                    <button className="small-primary-button" type="button" onClick={() => openMaterial(subject, unit)}>
                      Open
                    </button>
                    <a
                      className="small-secondary-button"
                      href={fileUrl(unit.fileName)}
                      download={unit.fileName}
                    >
                      <Download size={16} aria-hidden="true" />
                      Download
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
        {visibleSubjects.length === 0 && (
          <p className="empty-state" role="status">
            {selectedFilter !== 'all'
              ? 'No notes are available for this subject yet.'
              : 'No notes are available for this selection.'}
          </p>
        )}
      </div>
    </main>
  )
}

function AnswerToggle({ question }: { question: Question }) {
  const [isOpen, setIsOpen] = useState(false)
  const answerId = `answer-${question.id}`
  return (
    <div className="answer-control">
      <button
        className="answer-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? 'Hide answer' : 'Show answer'}
      </button>
      {isOpen && <p className="answer-text" id={answerId}>{question.answer}</p>}
    </div>
  )
}

function PriorityDots({ priority }: { priority: Question['priority'] }) {
  return (
    <span className="priority-dots" aria-label={`Priority ${priority}`}>
      {[1, 2, 3].map((dot) => (
        <span className={dot <= priority ? 'dot is-filled' : 'dot'} key={dot} aria-hidden="true" />
      ))}
    </span>
  )
}

function QuestionsPage({
  selectedFilter,
  selectedUnit,
  openMaterial,
}: {
  selectedFilter: SubjectFilter
  selectedUnit: string | null
  openMaterial: (subject: Subject, unit: Note) => void
}) {
  const visibleSubjects = useMemo(
    () =>
      subjects.flatMap((subject) => {
        if (selectedFilter !== 'all' && subject.id !== getDataSubjectId(selectedFilter)) return []
        let units = subject.units
        if (selectedUnit) units = units.filter((unit) => unit.id === selectedUnit)
        const matchingUnits = units.filter(
          (unit) => unit.questions.length > 0 || (unit.resources?.length ?? 0) > 0,
        )
        return matchingUnits.length ? [{ subject, units: matchingUnits }] : []
      }),
    [selectedFilter, selectedUnit],
  )
  const selectedSubjectName = subjects.find((subject) => subject.id === selectedFilter)?.name

  return (
    <main className="content-page">
      <BackLink href={selectedFilter === 'all' ? '/' : '/questions'}>
        {selectedFilter === 'all' ? 'Back to home' : 'All subjects'}
      </BackLink>
      <div className="page-heading">
        <p className="page-eyebrow">Practice and review</p>
        <h1>{selectedSubjectName ?? 'Important questions'}</h1>
        <p>
          {selectedFilter === 'all'
            ? 'Choose a subject to view important questions by topic.'
            : 'Important questions grouped by topic. Answers stay hidden until you open them.'}
        </p>
      </div>
      {selectedFilter === 'all' ? (
        <div className="subject-choice-list" aria-label="Subjects">
          {filters.filter((filter) => filter.id !== 'all').map((filter) => {
            const topicCount = getTopicCount(filter.id)
            return (
              <a
                className="subject-choice-card"
                href={`/questions?subject=${encodeURIComponent(filter.id)}`}
                key={filter.id}
              >
                <span className="subject-choice-copy">
                  <span className="subject-choice-name">{filter.label}</span>
                  <span className="subject-choice-meta">
                    {topicCount > 0
                      ? `${topicCount} ${topicCount === 1 ? 'topic' : 'topics'}`
                      : 'Questions coming soon'}
                  </span>
                </span>
                <ArrowRight size={19} aria-hidden="true" />
              </a>
            )
          })}
        </div>
      ) : (
        <>
          <h2 className="topics-heading">Topics</h2>
          <div className="group-list">
            {visibleSubjects.map(({ subject, units }) => (
              <section className="subject-group" key={subject.id}>
                {units.map((unit) => (
                  <details className="question-unit" key={unit.id}>
                    <summary className="topic-summary">
                      <span>{unit.title}</span>
                      <span className="topic-question-count">
                        {unit.questions.length > 0
                          ? `${unit.questions.length} ${unit.questions.length === 1 ? 'question' : 'questions'}`
                          : `${unit.resources?.length ?? 0} ${unit.resources?.length === 1 ? 'resource' : 'resources'}`}
                      </span>
                    </summary>
                    <div className="question-list">
                      {unit.questions.map((question) => (
                        <article className="question-row" key={question.id}>
                          <PriorityDots priority={question.priority} />
                          <div className="question-content">
                            <p className="question-text">{question.text}</p>
                            <span className="question-marks">{question.marks} {question.marks === 1 ? 'mark' : 'marks'}</span>
                            <AnswerToggle question={question} />
                          </div>
                        </article>
                      ))}
                    </div>
                    {unit.resources && unit.resources.length > 0 && (
                      <div className="unit-list">
                        {unit.resources.map((resource) => (
                          <article className="notes-unit-row" key={resource.fileName}>
                            <div className="unit-details">
                              <h3>{resource.title}</h3>
                            </div>
                            <div className="unit-actions">
                              <button
                                className="small-primary-button"
                                type="button"
                                onClick={() =>
                                  openMaterial(subject, {
                                    id: resource.fileName,
                                    title: resource.title,
                                    fileName: resource.fileName,
                                  })
                                }
                              >
                                Open
                              </button>
                              <a
                                className="small-secondary-button"
                                href={fileUrl(resource.fileName)}
                                download={resource.fileName}
                              >
                                <Download size={16} aria-hidden="true" />
                                Download
                              </a>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                    {unit.noteId && (
                      <a
                        className="unit-cross-link notes-cross-link"
                        href={`/notes?subject=${encodeURIComponent(getCatalogSubjectId(subject.id))}&unit=${encodeURIComponent(unit.noteId)}`}
                      >
                        Read the notes for this topic <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </details>
                ))}
              </section>
            ))}
            {visibleSubjects.length === 0 && (
              <p className="empty-state" role="status">
                {selectedUnit
                  ? 'No questions are available for this topic.'
                  : 'No important questions are available for this subject yet.'}
              </p>
            )}
          </div>
        </>
      )}
    </main>
  )
}

function App() {
  const page = getPage()
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [selectedFilter, setSelectedFilter] = useState<SubjectFilter>(getInitialFilter)
  const [selectedMaterial, setSelectedMaterial] = useState<SelectedMaterial | null>(null)
  const selectedUnit = new URLSearchParams(window.location.search).get('unit')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('classvault-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#17241f' : '#f3f6f2',
    )
  }, [theme])

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="ClassVault home">
          <span className="brand-mark" aria-hidden="true"><BookOpen size={19} /></span>
          <span className="brand-name">ClassVault</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="/notes">Notes</a>
          <a href="/questions">Questions</a>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
        </button>
      </header>

      {page === 'home' && <HomePage />}
      {page === 'notes' && (
        <NotesPage
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
          openMaterial={(subject, unit) => setSelectedMaterial({ subject, unit })}
          selectedUnit={selectedUnit}
        />
      )}
      {page === 'questions' && (
        <QuestionsPage
          selectedFilter={selectedFilter}
          selectedUnit={selectedUnit}
          openMaterial={(subject, unit) => setSelectedMaterial({ subject, unit })}
        />
      )}

      <footer className="page-footer">
        <span>ClassVault</span>
        <span>Notes and questions for your next study session.</span>
      </footer>

      {selectedMaterial && (
        <MaterialReader
          material={selectedMaterial}
          onClose={() => setSelectedMaterial(null)}
        />
      )}
    </div>
  )
}

export default App

import { useId, useState } from 'react'

type Workshop = {
  id: number
  eyebrow: string
  title: string
  description: string
  labs: { title: string; outcome: string; interactive?: boolean }[]
}

const REPO_URL = 'https://github.com/nikbearbrown/figma-workshops'

const workshops: Workshop[] = [
  {
    id: 1,
    eyebrow: 'Workshop 01',
    title: 'Educators and students',
    description:
      'Turn familiar academic material into clear, useful visual communication.',
    labs: [
      {
        title: 'Slides',
        outcome: 'Shape a short lesson into a focused, audience-ready slide sequence.',
      },
      {
        title: 'Data visualization',
        outcome: 'Translate a small dataset into a chart with a clear point of view.',
      },
      {
        title: 'Club or portfolio website',
        outcome: 'Plan and compose a simple site that helps visitors find what matters.',
      },
      {
        title: 'Project UX/UI outline',
        outcome: 'Map a project idea into users, flows, screens, and next steps.',
      },
    ],
  },
  {
    id: 2,
    eyebrow: 'Workshop 02',
    title: 'Design assistant for any job',
    description:
      'Use visual systems to clarify work, align a team, and prototype an idea.',
    labs: [
      {
        title: 'Website',
        outcome: 'Build a credible page structure from a practical workplace brief.',
      },
      {
        title: 'App or internal tool',
        outcome: 'Prototype a task-focused workflow for a specific user and need.',
      },
      {
        title: 'Dashboard or data visualization',
        outcome: 'Organize key signals into a scannable decision-making view.',
      },
      {
        title: 'System or agent diagram',
        outcome: 'Make actors, handoffs, and system boundaries understandable at a glance.',
      },
      {
        title: 'Slides',
        outcome: 'Turn a recommendation into a concise narrative for stakeholders.',
      },
      {
        title: 'Game UI',
        outcome: 'Design a readable interface state that supports a core play action.',
      },
    ],
  },
  {
    id: 3,
    eyebrow: 'Workshop 03',
    title: 'Design for learning',
    description:
      'Create learning experiences that support practice, access, and transfer.',
    labs: [
      {
        title: 'Practice and feedback',
        outcome: 'Design a low-stakes decision task with feedback that supports revision.',
        interactive: true,
      },
      {
        title: 'Accessible equivalent route',
        outcome: 'Create another way to reach the same learning goal without losing rigor.',
      },
      {
        title: 'Fresh-case evaluation',
        outcome: 'Draft a new case that checks transfer without exposing an answer.',
      },
    ],
  },
]

const timings = {
  standard: { total: 90, lecture: 20, lab: 60, discussion: 10 },
  compact: { total: 60, lecture: 20, lab: 30, discussion: 10 },
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M11 4h5v5M9 11l7-7M15 11v5H4V5h5" />
    </svg>
  )
}

function TimingStrip({
  mode,
  setMode,
}: {
  mode: keyof typeof timings
  setMode: (mode: keyof typeof timings) => void
}) {
  const timing = timings[mode]
  return (
    <section className="timing-strip" aria-label="Workshop duration">
      <div className="page-width timing-inner">
        <div className="duration-switch" aria-label="Choose session duration">
          <button
            type="button"
            className={mode === 'standard' ? 'active' : ''}
            aria-pressed={mode === 'standard'}
            onClick={() => setMode('standard')}
          >
            Standard <strong>90 min</strong>
          </button>
          <button
            type="button"
            className={mode === 'compact' ? 'active' : ''}
            aria-pressed={mode === 'compact'}
            onClick={() => setMode('compact')}
          >
            Compact <strong>60 min</strong>
          </button>
        </div>
        <div className="timing-breakdown" aria-live="polite">
          <span>
            <b>{timing.lecture}</b> lecture
          </span>
          <i aria-hidden="true" />
          <span>
            <b>{timing.lab}</b> lab
          </span>
          <i aria-hidden="true" />
          <span>
            <b>{timing.discussion}</b> discussion
          </span>
        </div>
      </div>
    </section>
  )
}

function Lesson() {
  const groupId = useId()
  const [firstRoute, setFirstRoute] = useState('')
  const [firstReason, setFirstReason] = useState('')
  const [secondRoute, setSecondRoute] = useState('')
  const [secondReason, setSecondReason] = useState('')
  const [stage, setStage] = useState<1 | 2 | 3>(1)
  const [error, setError] = useState('')

  const validate = (route: string, reason: string) => {
    if (!route && !reason.trim()) return 'Choose a route and add your rationale.'
    if (!route) return 'Choose a route before continuing.'
    if (!reason.trim()) return 'Add a rationale before continuing.'
    return ''
  }

  const submitFirst = (event: React.FormEvent) => {
    event.preventDefault()
    const message = validate(firstRoute, firstReason)
    if (message) {
      setError(message)
      return
    }
    setError('')
    setStage(2)
  }

  const submitSecond = (event: React.FormEvent) => {
    event.preventDefault()
    const message = validate(secondRoute, secondReason)
    if (message) {
      setError(message)
      return
    }
    setError('')
    setStage(3)
  }

  const reset = () => {
    setFirstRoute('')
    setFirstReason('')
    setSecondRoute('')
    setSecondReason('')
    setError('')
    setStage(1)
  }

  const routeField = (
    name: string,
    value: string,
    onChange: (value: string) => void,
  ) => (
    <fieldset className="route-field">
      <legend>Choose a route</legend>
      <label>
        <input
          type="radio"
          name={name}
          value="inspection"
          checked={value === 'inspection'}
          onChange={(event) => onChange(event.target.value)}
        />
        <span>
          <strong>Inspection</strong>
          <small>Send the kit for staff review</small>
        </span>
      </label>
      <label>
        <input
          type="radio"
          name={name}
          value="shelf"
          checked={value === 'shelf'}
          onChange={(event) => onChange(event.target.value)}
        />
        <span>
          <strong>Shelf</strong>
          <small>Return the kit to circulation</small>
        </span>
      </label>
    </fieldset>
  )

  return (
    <section className="lesson" aria-labelledby={`${groupId}-lesson-title`}>
      <div className="lesson-head">
        <div>
          <p className="kicker">Interactive teaching starter</p>
          <h3 id={`${groupId}-lesson-title`}>Kit-return practice</h3>
        </div>
        <button type="button" className="reset-button" onClick={reset}>
          Reset
        </button>
      </div>

      <div className="policy">
        <span>Fictional policy</span>
        <p>
          Send to <strong>inspection</strong> if the tag is missing <em>or</em> the
          latch is damaged. Otherwise, return it to the shelf.
        </p>
      </div>

      <div className="facts" aria-labelledby={`${groupId}-facts-title`}>
        <p id={`${groupId}-facts-title`}>Practice facts</p>
        <dl>
          <div>
            <dt>Tag</dt>
            <dd>Present</dd>
          </div>
          <div>
            <dt>Latch</dt>
            <dd>Damaged</dd>
          </div>
          <div>
            <dt>Box</dt>
            <dd>Dry</dd>
          </div>
        </dl>
      </div>

      {stage === 1 && (
        <form onSubmit={submitFirst} noValidate>
          <p className="step-label">Decision 1 of 2</p>
          {routeField(`${groupId}-first-route`, firstRoute, setFirstRoute)}
          <label className="rationale-label" htmlFor={`${groupId}-first-rationale`}>
            Rationale
            <span>Explain how the facts connect to the policy.</span>
          </label>
          <textarea
            id={`${groupId}-first-rationale`}
            value={firstReason}
            onChange={(event) => setFirstReason(event.target.value)}
            rows={4}
          />
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="primary-button" type="submit">
            Check my thinking <ArrowIcon />
          </button>
        </form>
      )}

      {stage === 2 && (
        <form onSubmit={submitSecond} noValidate>
          <div className="neutral-cue" role="status">
            <span>Review cue</span>
            <p>
              Check your route against every policy condition, then make a second
              decision.
            </p>
          </div>
          <p className="step-label">Decision 2 of 2</p>
          {routeField(`${groupId}-second-route`, secondRoute, setSecondRoute)}
          <label className="rationale-label" htmlFor={`${groupId}-second-rationale`}>
            Revised rationale
            <span>State the rule and the fact that guided your second decision.</span>
          </label>
          <textarea
            id={`${groupId}-second-rationale`}
            value={secondReason}
            onChange={(event) => setSecondReason(event.target.value)}
            rows={4}
          />
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="primary-button" type="submit">
            Reveal the route <ArrowIcon />
          </button>
        </form>
      )}

      {stage === 3 && (
        <div className="reveal" tabIndex={-1}>
          <p className="step-label">Worked answer</p>
          <h4>Route: Inspection</h4>
          <p>
            The latch is damaged. Because the policy uses <strong>or</strong>,
            either condition is enough to require inspection—even though the tag
            is present.
          </p>
          <div className="facilitator-note">
            <strong>Facilitator note</strong>
            <p>
              A facilitator checks the reasoning itself. Text length is not a
              measure of reasoning quality.
            </p>
          </div>
          <button type="button" className="secondary-button" onClick={reset}>
            Try again
          </button>
        </div>
      )}
    </section>
  )
}

function App() {
  const [mode, setMode] = useState<keyof typeof timings>('standard')
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null)
  const [selectedLab, setSelectedLab] = useState<number | null>(null)
  const timing = timings[mode]

  const chooseWorkshop = (workshop: Workshop) => {
    setSelectedWorkshop(workshop)
    setSelectedLab(null)
    window.setTimeout(() => {
      document.getElementById('lab-picker')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 0)
  }

  return (
    <div className="app-shell">
      <header className="site-header page-width">
        <a className="wordmark" href="#top" aria-label="Figma Workshops home">
          <span>FW</span>
          <b>Figma Workshops</b>
        </a>
        <div className="prototype-label">
          <span aria-hidden="true" />
          Public teaching prototype
        </div>
      </header>

      <main id="top">
        <section className="hero page-width">
          <div>
            <p className="kicker">Choose a lab</p>
            <h1>
              Make something.
              <br />
              <em>Learn by doing.</em>
            </h1>
          </div>
          <div className="hero-intro">
            <p>
              Three practical workshop paths for turning an idea into a visual,
              testable artifact.
            </p>
            <small>
              An unofficial classroom demonstration. Not a Northeastern University
              website.
            </small>
          </div>
        </section>

        <TimingStrip mode={mode} setMode={setMode} />

        <section className="workshop-section page-width" aria-labelledby="paths-title">
          <div className="section-heading">
            <p className="section-number">01</p>
            <div>
              <p className="kicker">Start here</p>
              <h2 id="paths-title">Who are you designing for?</h2>
            </div>
          </div>
          <div className="workshop-grid">
            {workshops.map((workshop) => (
              <button
                type="button"
                className={`workshop-card ${
                  selectedWorkshop?.id === workshop.id ? 'selected' : ''
                }`}
                key={workshop.id}
                onClick={() => chooseWorkshop(workshop)}
                aria-pressed={selectedWorkshop?.id === workshop.id}
              >
                <span className="card-topline">
                  <span>{workshop.eyebrow}</span>
                  <span className="arrow-box">
                    <ArrowIcon />
                  </span>
                </span>
                <strong>{workshop.title}</strong>
                <p>{workshop.description}</p>
                <span className="lab-count">
                  {workshop.labs.length.toString().padStart(2, '0')} labs
                </span>
              </button>
            ))}
          </div>
        </section>

        {selectedWorkshop && (
          <section
            className="lab-area"
            id="lab-picker"
            aria-labelledby="labs-title"
          >
            <div className="page-width lab-layout">
              <div className="lab-main">
                <div className="section-heading">
                  <p className="section-number">02</p>
                  <div>
                    <p className="kicker">{selectedWorkshop.eyebrow}</p>
                    <h2 id="labs-title">Choose your lab</h2>
                    <p className="section-deck">{selectedWorkshop.title}</p>
                  </div>
                </div>

                <div className="lab-list">
                  {selectedWorkshop.labs.map((lab, index) => (
                    <article
                      className={`lab-card ${selectedLab === index ? 'open' : ''}`}
                      key={lab.title}
                    >
                      <button
                        type="button"
                        className="lab-select"
                        onClick={() =>
                          setSelectedLab(selectedLab === index ? null : index)
                        }
                        aria-expanded={selectedLab === index}
                      >
                        <span className="lab-index">
                          {(index + 1).toString().padStart(2, '0')}
                        </span>
                        <span className="lab-copy">
                          <strong>{lab.title}</strong>
                          <span>{lab.outcome}</span>
                        </span>
                        <span className="plus" aria-hidden="true">
                          {selectedLab === index ? '−' : '+'}
                        </span>
                      </button>
                      {selectedLab === index && (
                        <div className="lab-detail">
                          {lab.interactive ? (
                            <Lesson />
                          ) : (
                            <div className="starter-panel">
                              <div>
                                <p className="kicker">Teaching starter</p>
                                <h3>{lab.title}</h3>
                                <p>
                                  Use the official workshop repository for the
                                  handout and starter materials.
                                </p>
                              </div>
                              <a
                                href={REPO_URL}
                                target="_blank"
                                rel="noreferrer"
                                className="repo-link"
                              >
                                Open workshop repository <ExternalIcon />
                              </a>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>

              <aside className="summary" aria-label="Session summary">
                <p className="kicker">Your session</p>
                <h3>{selectedWorkshop.title}</h3>
                <dl>
                  <div>
                    <dt>Format</dt>
                    <dd>{mode === 'standard' ? 'Standard' : 'Compact'}</dd>
                  </div>
                  <div>
                    <dt>Total time</dt>
                    <dd>{timing.total} min</dd>
                  </div>
                  <div>
                    <dt>Lecture</dt>
                    <dd>{timing.lecture} min</dd>
                  </div>
                  <div>
                    <dt>Lab</dt>
                    <dd>{timing.lab} min</dd>
                  </div>
                  <div>
                    <dt>Discussion</dt>
                    <dd>{timing.discussion} min</dd>
                  </div>
                </dl>
                <p className="summary-lab">
                  <span>Selected lab</span>
                  <strong>
                    {selectedLab !== null
                      ? selectedWorkshop.labs[selectedLab].title
                      : 'Choose from the list'}
                  </strong>
                </p>
                <a href={REPO_URL} target="_blank" rel="noreferrer">
                  View official repository <ExternalIcon />
                </a>
              </aside>
            </div>
          </section>
        )}
      </main>

      <footer className="page-width">
        <p>
          Built for teaching, practice, and discussion.
          <span> No sign-in. No analytics. No learner data collected.</span>
        </p>
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          GitHub repository <ExternalIcon />
        </a>
      </footer>
    </div>
  )
}

export default App

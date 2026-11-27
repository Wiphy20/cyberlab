import type { Challenge } from '../data/challenges'

export type Answer = {
  selected: number
  correct: boolean
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="brand" aria-label="CyberLab">
      <span className="brand-mark" aria-hidden="true">
        <span />
      </span>
      <div>
        <strong>CYBER<span>LAB</span></strong>
        {!compact && <small>SECURITY TRAINING</small>}
      </div>
    </div>
  )
}

export function ScanCorners() {
  return (
    <div className="scan-corners" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </div>
  )
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 6l4 4-4 4" />
    </svg>
  )
}

export function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 4.5 6v5.4c0 4.7 3.2 8.4 7.5 9.6 4.3-1.2 7.5-4.9 7.5-9.6V6L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function LabHeader({
  challenge,
  index,
  completed,
}: {
  challenge: Challenge
  index: number
  completed: number
}) {
  const progress = (completed / 6) * 100

  return (
    <header className="lab-header">
      <div className="lab-header-main">
        <Brand compact />
        <div className="simulation-badge"><i /> SIMULATION</div>
        <div className="header-step">
          <span>FASE ATUAL</span>
          <strong>{challenge.phase}</strong>
        </div>
        <div className="header-count">
          <span>DESAFIO</span>
          <strong>{String(index + 1).padStart(2, '0')}<em>/06</em></strong>
        </div>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Progresso dos desafios concluídos"
        aria-valuemin={0}
        aria-valuemax={6}
        aria-valuenow={completed}
      >
        <span style={{ width: `${progress}%` }} />
      </div>
    </header>
  )
}

export function EvidencePanel({ challenge }: { challenge: Challenge }) {
  if (!challenge.evidence) return null

  if (challenge.terminal) {
    return (
      <section className="terminal-panel" aria-label="Resultado fictício da varredura">
        <div className="terminal-bar">
          <span className="terminal-dots"><i /><i /><i /></span>
          <strong>{challenge.evidence.label}</strong>
          <span className="terminal-status"><i /> OFFLINE DATA</span>
        </div>
        <pre>
          {challenge.evidence.lines.map((line, index) => (
            <span className={index === 0 ? 'command' : ''} key={`${line}-${index}`}>
              {line || '\u00A0'}
            </span>
          ))}
        </pre>
        <div className="terminal-foot">
          <span>ENDEREÇO ILUSTRATIVO · NENHUMA CONEXÃO EXTERNA REALIZADA</span>
          <span>192.0.2.15</span>
        </div>
      </section>
    )
  }

  return (
    <section className="evidence-panel">
      <div className="evidence-heading">
        <span><i /> EVIDÊNCIA TÉCNICA</span>
        <strong>{challenge.evidence.label}</strong>
      </div>
      <div className="evidence-lines">
        {challenge.evidence.lines.map((line, index) => (
          <div key={line}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{line}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function AnswerOption({
  label,
  text,
  selected,
  locked,
  isCorrect,
  isWrong,
  onSelect,
}: {
  label: string
  text: string
  selected: boolean
  locked: boolean
  isCorrect: boolean
  isWrong: boolean
  onSelect: () => void
}) {
  const status = isCorrect ? 'correct' : isWrong ? 'wrong' : selected ? 'selected' : ''

  return (
    <button
      type="button"
      className={`answer-option ${status}`}
      onClick={onSelect}
      disabled={locked}
      aria-pressed={selected}
    >
      <span className="option-letter">{label}</span>
      <span className="option-text">{text}</span>
      <span className="option-indicator" aria-hidden="true">
        {isCorrect ? '✓' : isWrong ? '×' : <i />}
      </span>
    </button>
  )
}

export function FeedbackPanel({
  challenge,
  answer,
}: {
  challenge: Challenge
  answer: Answer
}) {
  return (
    <div className={`feedback-panel ${answer.correct ? 'success' : 'error'}`} role="status">
      <div className="feedback-icon">{answer.correct ? '✓' : '!'}</div>
      <div>
        <strong>{answer.correct ? 'ANÁLISE CORRETA' : 'ANÁLISE INCORRETA'}</strong>
        <p>{answer.correct ? challenge.successFeedback : challenge.errorFeedback}</p>
        <span>CONCEITO: {challenge.concept}</span>
      </div>
      <b>{answer.correct ? `+${challenge.points} PTS` : '0 PTS'}</b>
    </div>
  )
}

export function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`
}

import { useEffect, useState } from 'react'
import {
  AnswerOption,
  ArrowIcon,
  Brand,
  EvidencePanel,
  FeedbackPanel,
  LabHeader,
  ScanCorners,
  ShieldIcon,
  formatTime,
  type Answer,
} from './components/CyberLabUI'
import { challenges } from './data/challenges'

type Screen = 'home' | 'lab' | 'report'

type SessionState = {
  screen: Screen
  current: number
  answers: Record<number, Answer>
  startedAt: number | null
  finishedSeconds: number | null
}

const initialState: SessionState = {
  screen: 'home',
  current: 0,
  answers: {},
  startedAt: null,
  finishedSeconds: null,
}

function loadSession(): SessionState {
  try {
    const saved = sessionStorage.getItem('cyberlab-session')
    return saved ? { ...initialState, ...JSON.parse(saved) } : initialState
  } catch {
    return initialState
  }
}

function getClassification(score: number) {
  if (score >= 80) return 'ANALISTA DE SEGURANÇA'
  if (score >= 60) return 'ANALISTA EM DESENVOLVIMENTO'
  if (score >= 40) return 'APRENDIZ'
  return 'INICIANTE'
}

function AppFooter() {
  return (
    <footer className="app-footer">
      <span>CYBERLAB EDUCATIONAL ENVIRONMENT</span>
      <span>v1.0.0 · SIMULAÇÃO SEGURA</span>
    </footer>
  )
}

function HomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <main className="home-screen">
      <div className="grid-overlay" />
      <header className="home-nav">
        <Brand />
        <div className="secure-status"><i /> AMBIENTE SEGURO <span>·</span> 100% SIMULADO</div>
      </header>

      <div className="home-content">
        <section className="hero">
          <div className="eyebrow"><span>01</span> INFORMATION SECURITY TRAINING ENVIRONMENT</div>
          <h1><span>OPERAÇÃO:</span> SERVIDOR SEGURO</h1>
          <p className="hero-tagline">INVESTIGUE. <span>ANALISE.</span> PROTEJA.</p>
          <p className="hero-description">
            Uma empresa solicitou uma avaliação de segurança em seu servidor. Sua missão é
            investigar os serviços disponíveis, identificar possíveis riscos e escolher medidas
            de proteção.
          </p>

          <div className="mission-stats">
            <div><span>01</span><p>DIFICULDADE<strong>INTERMEDIÁRIA</strong></p></div>
            <div><span>02</span><p>DURAÇÃO<strong>5–7 MINUTOS</strong></p></div>
            <div><span>03</span><p>MISSÃO<strong>6 DESAFIOS</strong></p></div>
          </div>

          <button className="primary-button start-button" onClick={onStart}>
            <span>INICIAR INVESTIGAÇÃO</span>
            <ArrowIcon />
          </button>
          <p className="start-hint"><kbd>↵</kbd> CLIQUE PARA INICIAR A MISSÃO</p>
        </section>

        <aside className="server-visual" aria-label="Servidor fictício da missão">
          <ScanCorners />
          <div className="visual-label"><span>ALVO DA MISSÃO</span><b>SRV_01</b></div>
          <div className="shield-orbit">
            <span className="orbit orbit-one" />
            <span className="orbit orbit-two" />
            <div className="shield-core"><ShieldIcon /></div>
            <i className="node node-one" />
            <i className="node node-two" />
            <i className="node node-three" />
          </div>
          <div className="server-id">
            <span>SERVIDOR-EMPRESA-01</span>
            <strong>192.0.2.15</strong>
            <small>ENDEREÇO SIMULADO</small>
          </div>
          <div className="visual-meter"><span /><span /><span /><span /><span /></div>
        </aside>
      </div>

      <div className="simulation-warning">
        <span>!</span>
        <p><strong>SIMULAÇÃO EDUCACIONAL</strong>Nenhum sistema real será testado.</p>
        <i>NO EXTERNAL CONNECTIONS</i>
      </div>
      <AppFooter />
    </main>
  )
}

function LabScreen({
  state,
  onSelect,
  onVerify,
  onNext,
}: {
  state: SessionState
  onSelect: (option: number) => void
  onVerify: () => void
  onNext: () => void
}) {
  const challenge = challenges[state.current]
  const savedAnswer = state.answers[challenge.id]
  const [selected, setSelected] = useState<number | null>(savedAnswer?.selected ?? null)
  const [selectionError, setSelectionError] = useState(false)

  useEffect(() => {
    setSelected(state.answers[challenge.id]?.selected ?? null)
    setSelectionError(false)
  }, [challenge.id, state.answers])

  const choose = (option: number) => {
    if (savedAnswer) return
    setSelected(option)
    setSelectionError(false)
    onSelect(option)
  }

  const verify = () => {
    if (selected === null) {
      setSelectionError(true)
      return
    }
    onVerify()
  }

  return (
    <main className="lab-screen">
      <LabHeader
        challenge={challenge}
        index={state.current}
        completed={Object.keys(state.answers).length}
      />
      <div className="lab-layout">
        <section className="investigation-column">
          <div className="section-kicker"><span>01</span> CONTEXTO DA INVESTIGAÇÃO</div>
          <h1>DESAFIO {String(challenge.id).padStart(2, '0')} <em>+{challenge.points} PTS</em></h1>
          <p className="challenge-context">{challenge.context}</p>

          <div className="server-strip">
            <div><span>NOME DO ATIVO</span><strong>SERVIDOR-EMPRESA-01</strong></div>
            <div><span>ENDEREÇO SIMULADO</span><strong>192.0.2.15</strong></div>
            <i><span /> AMBIENTE ISOLADO</i>
          </div>
          <EvidencePanel challenge={challenge} />
        </section>

        <section className="question-card">
          <div className="section-kicker"><span>02</span> ANÁLISE NECESSÁRIA</div>
          <h2>{challenge.question}</h2>
          <p className="select-label">SELECIONE UMA ALTERNATIVA</p>
          <div className="options-list">
            {challenge.options.map((option, index) => (
              <AnswerOption
                key={option}
                label={String.fromCharCode(65 + index)}
                text={option}
                selected={selected === index}
                locked={Boolean(savedAnswer)}
                isCorrect={Boolean(savedAnswer) && index === challenge.correctOption}
                isWrong={Boolean(savedAnswer) && selected === index && !savedAnswer.correct}
                onSelect={() => choose(index)}
              />
            ))}
          </div>

          {selectionError && (
            <p className="selection-error" role="alert">
              Selecione uma alternativa antes de verificar.
            </p>
          )}

          {!savedAnswer ? (
            <button className="primary-button verify-button" onClick={verify}>
              <span>VERIFICAR RESPOSTA</span><ArrowIcon />
            </button>
          ) : (
            <>
              <FeedbackPanel challenge={challenge} answer={savedAnswer} />
              <button className="primary-button verify-button" onClick={onNext}>
                <span>{state.current === 5 ? 'VER RELATÓRIO FINAL' : 'PRÓXIMO DESAFIO'}</span>
                <ArrowIcon />
              </button>
            </>
          )}
          <p className="question-footnote">A resposta será bloqueada após a verificação.</p>
        </section>
      </div>
    </main>
  )
}

function ReportScreen({
  state,
  onRestart,
}: {
  state: SessionState
  onRestart: () => void
}) {
  const answers = Object.values(state.answers)
  const correct = answers.filter((answer) => answer.correct).length
  const score = challenges.reduce(
    (total, challenge) => total + (state.answers[challenge.id]?.correct ? challenge.points : 0),
    0,
  )
  const classification = getClassification(score)

  return (
    <main className="report-screen">
      <header className="report-nav"><Brand /><div className="simulation-badge"><i /> MISSÃO FINALIZADA</div></header>
      <section className="report-hero">
        <div className="completion-icon"><ShieldIcon /><span>✓</span></div>
        <div>
          <p>OPERAÇÃO FINALIZADA · RELATÓRIO DE DESEMPENHO</p>
          <h1>INVESTIGAÇÃO <span>CONCLUÍDA.</span></h1>
          <p>Todos os seis desafios foram analisados. Confira abaixo o resultado da sua missão.</p>
        </div>
      </section>

      <section className="score-dashboard">
        <div className="score-card">
          <span>PONTUAÇÃO FINAL</span>
          <strong>{score}<em>/100</em></strong>
          <div className="score-bar"><i style={{ width: `${score}%` }} /></div>
        </div>
        <div className="metric-card correct-metric"><span>RESPOSTAS CORRETAS</span><strong>{correct}<em>/06</em></strong></div>
        <div className="metric-card error-metric"><span>RESPOSTAS INCORRETAS</span><strong>{6 - correct}<em>/06</em></strong></div>
        <div className="metric-card"><span>TEMPO DE SESSÃO</span><strong className="time-value">{formatTime(state.finishedSeconds ?? 0)}</strong></div>
        <div className="rank-card">
          <span>CLASSIFICAÇÃO ALCANÇADA</span>
          <strong>{classification}</strong>
          <p>
            {score >= 80
              ? 'Excelente análise. Você demonstrou domínio dos princípios de investigação e proteção.'
              : score >= 60
                ? 'Bom trabalho. Você identificou conceitos importantes e está evoluindo na análise de riscos.'
                : 'Continue praticando. Revise as explicações para fortalecer sua tomada de decisão.'}
          </p>
        </div>
      </section>

      <section className="review-section">
        <div className="review-heading">
          <div className="section-kicker"><span>03</span> RELATÓRIO TÉCNICO</div>
          <h2>REVISAR INVESTIGAÇÃO</h2>
          <p>Compare suas decisões com as respostas recomendadas.</p>
        </div>
        <div className="review-list">
          {challenges.map((challenge) => {
            const answer = state.answers[challenge.id]
            return (
              <article className={`review-item ${answer.correct ? 'review-correct' : 'review-wrong'}`} key={challenge.id}>
                <div className="review-number">{String(challenge.id).padStart(2, '0')}</div>
                <div className="review-content">
                  <div className="review-meta">
                    <span>{challenge.phase}</span>
                    <b>{answer.correct ? '✓ ACERTO' : '× ERRO'}</b>
                  </div>
                  <h3>{challenge.question}</h3>
                  <div className="review-answers">
                    <p><span>SUA RESPOSTA</span>{String.fromCharCode(65 + answer.selected)}. {challenge.options[answer.selected]}</p>
                    <p><span>RESPOSTA CORRETA</span>{String.fromCharCode(65 + challenge.correctOption)}. {challenge.options[challenge.correctOption]}</p>
                  </div>
                  <p className="review-explanation">
                    {answer.correct ? challenge.successFeedback : challenge.errorFeedback}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="learning-message">
        <ShieldIcon />
        <div><span>MENSAGEM FINAL DE APRENDIZAGEM</span><p>A segurança da informação não consiste apenas em encontrar falhas, mas em compreender seus riscos, validar possíveis vulnerabilidades e adotar medidas adequadas de proteção.</p></div>
      </section>

      <button className="secondary-button" onClick={onRestart}>
        <span aria-hidden="true">↻</span> REINICIAR LABORATÓRIO
      </button>
      <AppFooter />
    </main>
  )
}

export default function App() {
  const [state, setState] = useState<SessionState>(loadSession)
  const [pendingSelections, setPendingSelections] = useState<Record<number, number>>({})

  useEffect(() => {
    sessionStorage.setItem('cyberlab-session', JSON.stringify(state))
  }, [state])

  const currentChallenge = challenges[state.current]
  const start = () => {
    const fresh = { ...initialState, screen: 'lab' as Screen, startedAt: Date.now() }
    setState(fresh)
    setPendingSelections({})
    window.scrollTo({ top: 0 })
  }

  const select = (option: number) => {
    setPendingSelections((current) => ({ ...current, [currentChallenge.id]: option }))
  }

  const verify = () => {
    const selected = pendingSelections[currentChallenge.id]
    if (selected === undefined || state.answers[currentChallenge.id]) return
    const answer = { selected, correct: selected === currentChallenge.correctOption }
    setState((current) => ({
      ...current,
      answers: { ...current.answers, [currentChallenge.id]: answer },
    }))
  }

  const next = () => {
    if (!state.answers[currentChallenge.id]) return
    if (state.current === challenges.length - 1) {
      const elapsed = state.startedAt ? Math.floor((Date.now() - state.startedAt) / 1000) : 0
      setState((current) => ({ ...current, screen: 'report', finishedSeconds: elapsed }))
    } else {
      setState((current) => ({ ...current, current: current.current + 1 }))
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const restart = () => {
    sessionStorage.removeItem('cyberlab-session')
    setPendingSelections({})
    setState(initialState)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (state.screen === 'home') return <HomeScreen onStart={start} />
  if (state.screen === 'report') return <ReportScreen state={state} onRestart={restart} />
  return <LabScreen state={state} onSelect={select} onVerify={verify} onNext={next} />
}

import { Link, useNavigate, useParams } from 'react-router-dom'
import { getTrilha } from '../trilhas'
import { taskKey, totalTarefas, useProgress } from '../storage'
import Conceito from './Conceito'
import Progresso from './Progresso'
import NaPratica from './NaPratica'

export default function TrilhaPage() {
  const { id, semana } = useParams()
  const navigate = useNavigate()
  const { isDone, toggle, concluidas, limpar } = useProgress()
  const trilha = getTrilha(id)

  if (!trilha) {
    return (
      <p>
        Trilha não encontrada. <Link to="/">Voltar</Link>
      </p>
    )
  }

  const numero = Number(semana ?? trilha.semanas[0].n)
  const atual = trilha.semanas.find((s) => s.n === numero) ?? trilha.semanas[0]
  const feitas = concluidas(trilha.id)
  const total = totalTarefas(trilha)

  function zerar() {
    if (window.confirm('Zerar o progresso desta trilha?')) limpar(trilha!.id)
  }

  return (
    <>
      <Link to="/" className="voltar">
        Todas as trilhas
      </Link>
      <h1 className="h1">{trilha.titulo}</h1>
      <Progresso valor={feitas} total={total} />
      <p className="muted pequeno">
        {feitas} de {total} tarefas ·{' '}
        <button type="button" className="link" onClick={zerar}>
          zerar progresso
        </button>
      </p>

      <nav className="semanas" aria-label="Semanas">
        {trilha.semanas.map((s) => {
          const todas = concluidas(trilha.id, String(s.n)) === s.tarefas.length
          return (
            <button
              key={s.n}
              type="button"
              className={s.n === atual.n ? 'pilula ativa' : 'pilula'}
              onClick={() => navigate(`/trilha/${trilha.id}/${s.n}`)}
              aria-current={s.n === atual.n ? 'page' : undefined}
            >
              S{s.n}
              {todas && <span className="ok" aria-label="concluída"> ✓</span>}
            </button>
          )
        })}
      </nav>

      <h2 className="h2">
        Semana {atual.n}: {atual.titulo}
      </h2>
      <p className="muted">{atual.objetivo}</p>

      <section className="bloco">
        <h3 className="h3">Tarefas da semana</h3>
        <ul className="tarefas">
          {atual.tarefas.map((t, i) => {
            const key = taskKey(atual.n, i)
            const feita = isDone(trilha.id, key)
            return (
              <li key={key}>
                <label className={feita ? 'feita' : undefined}>
                  <input type="checkbox" checked={feita} onChange={() => toggle(trilha.id, key)} />
                  <span>{t}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </section>

      <Conceito key={`${trilha.id}-${atual.n}`} conceito={atual.conceito} />

      <NaPratica exemplos={atual.exemplos} exercicio={atual.exercicio} />

      <section className="bloco">
        <h3 className="h3">Perguntas de entrevista</h3>
        {atual.perguntas.map((p) => (
          <details key={p.p} className="pergunta">
            <summary>{p.p}</summary>
            <p>{p.r}</p>
          </details>
        ))}
      </section>

      <div className="rodape-nav">
        {atual.n > trilha.semanas[0].n ? (
          <Link to={`/trilha/${trilha.id}/${atual.n - 1}`}>Semana anterior</Link>
        ) : (
          <span />
        )}
        {atual.n < trilha.semanas[trilha.semanas.length - 1].n && (
          <Link to={`/trilha/${trilha.id}/${atual.n + 1}`}>Próxima semana</Link>
        )}
      </div>
    </>
  )
}

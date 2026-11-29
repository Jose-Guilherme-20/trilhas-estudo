import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { buscar } from '../search'
import { totalTarefas, useProgress } from '../storage'
import { trilhas } from '../trilhas'
import Progresso from './Progresso'

export default function Home() {
  const [consulta, setConsulta] = useState('')
  const { concluidas } = useProgress()
  const resultados = useMemo(() => buscar(consulta), [consulta])

  return (
    <>
      <p className="lead">
        Planos de estudo semanais com tarefas, conceitos explicados com analogias da Pedagogia e
        perguntas de entrevista com resposta. O progresso fica salvo neste navegador.
      </p>

      <input
        type="search"
        className="busca"
        placeholder="Buscar trilha ou conceito"
        value={consulta}
        onChange={(e) => setConsulta(e.target.value)}
        aria-label="Buscar trilha ou conceito"
      />

      {consulta.trim() ? (
        <section aria-live="polite">
          <h2 className="h2">{resultados.length} resultado(s)</h2>
          {resultados.length === 0 && <p className="muted">Nada encontrado. Tente outro termo.</p>}
          <ul className="lista">
            {resultados.map((r) => (
              <li key={`${r.trilhaId}-${r.semana}`}>
                <Link to={`/trilha/${r.trilhaId}/${r.semana}`} className="linha">
                  <span>{r.titulo}</span>
                  <span className="muted">
                    {r.trilha} · semana {r.semana}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <div className="grade">
          {trilhas.map((t) => {
            const feitas = concluidas(t.id)
            const total = totalTarefas(t)
            return (
              <Link key={t.id} to={`/trilha/${t.id}`} className="card">
                <span className="sigla">{t.sigla}</span>
                <h2 className="card-titulo">{t.titulo}</h2>
                <p className="muted">{t.subtitulo}</p>
                <Progresso valor={feitas} total={total} />
                <p className="muted pequeno">
                  {feitas} de {total} tarefas
                </p>
              </Link>
            )
          })}
        </div>
      )}
    </>
  )
}

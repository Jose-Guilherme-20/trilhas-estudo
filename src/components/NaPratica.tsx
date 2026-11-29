import { useState } from 'react'
import type { Exemplo } from '../types'

function Bloco({ exemplo }: { exemplo: Exemplo }) {
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(exemplo.codigo)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      window.prompt('Copie o código abaixo:', exemplo.codigo)
    }
  }

  return (
    <div className="exemplo">
      <p className="exemplo-titulo">{exemplo.titulo}</p>
      <p className="muted pequeno">{exemplo.explicacao}</p>
      <div className="codigo-topo">
        <span className="pequeno muted">{exemplo.linguagem}</span>
        <button type="button" className="link" onClick={copiar}>
          {copiado ? 'copiado' : 'copiar'}
        </button>
      </div>
      <pre className="codigo">
        <code>{exemplo.codigo}</code>
      </pre>
    </div>
  )
}

interface Props {
  exemplos?: Exemplo[]
  exercicio?: string
}

export default function NaPratica({ exemplos, exercicio }: Props) {
  if (!exemplos?.length && !exercicio) return null

  return (
    <>
      {exemplos && exemplos.length > 0 && (
        <section className="bloco">
          <h3 className="h3">Na prática</h3>
          {exemplos.map((e) => (
            <Bloco key={e.titulo} exemplo={e} />
          ))}
        </section>
      )}
      {exercicio && (
        <section className="bloco destaque">
          <h3 className="h3">Exercício da semana</h3>
          <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{exercicio}</p>
        </section>
      )}
    </>
  )
}

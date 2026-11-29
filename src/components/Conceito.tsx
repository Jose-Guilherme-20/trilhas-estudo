import { useState } from 'react'
import type { Conceito as ConceitoTipo, No } from '../types'

type Aba = 'analogia' | 'cotidiano' | 'mapa'

function Arvore({ nos }: { nos: No[] }) {
  return (
    <ul className="arvore">
      {nos.map((n) => (
        <li key={n.t}>
          {n.t}
          {n.f && <Arvore nos={n.f} />}
        </li>
      ))}
    </ul>
  )
}

function paraTexto(nos: No[], nivel = 0): string {
  return nos
    .map((n) => '\t'.repeat(nivel) + n.t + (n.f ? '\n' + paraTexto(n.f, nivel + 1) : ''))
    .join('\n')
}

export default function Conceito({ conceito }: { conceito: ConceitoTipo }) {
  const [aba, setAba] = useState<Aba>('analogia')
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    const texto = conceito.titulo + '\n' + paraTexto(conceito.mapa, 1)
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      window.prompt('Copie o texto abaixo:', texto)
    }
  }

  const abas: { id: Aba; rotulo: string }[] = [
    { id: 'analogia', rotulo: 'Analogia' },
    { id: 'cotidiano', rotulo: 'Cotidiano' },
    { id: 'mapa', rotulo: 'Mapa mental' },
  ]

  return (
    <section className="bloco">
      <h3 className="h3">Conceito: {conceito.titulo}</h3>
      <div className="abas" role="tablist">
        {abas.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={aba === a.id}
            className={aba === a.id ? 'aba ativa' : 'aba'}
            onClick={() => setAba(a.id)}
          >
            {a.rotulo}
          </button>
        ))}
      </div>
      {aba === 'analogia' && <p>{conceito.analogia}</p>}
      {aba === 'cotidiano' && <p>{conceito.cotidiano}</p>}
      {aba === 'mapa' && (
        <>
          <Arvore nos={conceito.mapa} />
          <button type="button" className="btn" onClick={copiar}>
            {copiado ? 'Copiado' : 'Copiar para Miro ou MindMeister'}
          </button>
        </>
      )}
    </section>
  )
}

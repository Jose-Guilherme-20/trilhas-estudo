import { trilhas } from './trilhas'

export interface Resultado {
  trilhaId: string
  trilha: string
  semana: number
  titulo: string
}

export function normalizar(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

function textoDaSemana(partes: (string | undefined)[]): string {
  return normalizar(partes.filter(Boolean).join(' '))
}

const indice = trilhas.flatMap((t) =>
  t.semanas.map((s) => ({
    trilhaId: t.id,
    trilha: t.titulo,
    semana: s.n,
    titulo: s.titulo,
    texto: textoDaSemana([
      t.titulo,
      s.titulo,
      s.objetivo,
      s.conceito.titulo,
      s.conceito.analogia,
      s.conceito.cotidiano,
      ...s.tarefas,
      ...s.perguntas.flatMap((p) => [p.p, p.r]),
    ]),
  })),
)

export function buscar(consulta: string): Resultado[] {
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean)
  if (termos.length === 0) return []
  return indice
    .filter((i) => termos.every((t) => i.texto.includes(t)))
    .map(({ trilhaId, trilha, semana, titulo }) => ({ trilhaId, trilha, semana, titulo }))
}

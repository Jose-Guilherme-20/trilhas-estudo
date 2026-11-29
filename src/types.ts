export interface No {
  t: string
  f?: No[]
}

export interface Conceito {
  titulo: string
  analogia: string
  cotidiano: string
  mapa: No[]
}

export interface Pergunta {
  p: string
  r: string
}

export interface Semana {
  n: number
  titulo: string
  objetivo: string
  tarefas: string[]
  conceito: Conceito
  perguntas: Pergunta[]
}

export interface Trilha {
  id: string
  titulo: string
  subtitulo: string
  sigla: string
  semanas: Semana[]
}

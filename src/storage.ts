import { useCallback, useEffect, useState } from 'react'
import type { Trilha } from './types'

const KEY = 'trilhas-estudo:v1'

type Data = Record<string, Record<string, true>>

function load(): Data {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Data) : {}
  } catch {
    return {}
  }
}

export function taskKey(semana: number, indice: number): string {
  return `${semana}-${indice}`
}

export function totalTarefas(t: Trilha): number {
  return t.semanas.reduce((acc, s) => acc + s.tarefas.length, 0)
}

export function useProgress() {
  const [data, setData] = useState<Data>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data))
    } catch {
      /* armazenamento indisponível: o progresso vale só nesta sessão */
    }
  }, [data])

  const isDone = useCallback(
    (trilha: string, key: string) => Boolean(data[trilha]?.[key]),
    [data],
  )

  const toggle = useCallback((trilha: string, key: string) => {
    setData((prev) => {
      const atual = { ...(prev[trilha] ?? {}) }
      if (atual[key]) delete atual[key]
      else atual[key] = true
      return { ...prev, [trilha]: atual }
    })
  }, [])

  const concluidas = useCallback(
    (trilha: string, prefixo?: string) =>
      Object.keys(data[trilha] ?? {}).filter((k) => !prefixo || k.startsWith(prefixo + '-')).length,
    [data],
  )

  const limpar = useCallback((trilha: string) => {
    setData((prev) => ({ ...prev, [trilha]: {} }))
  }, [])

  return { isDone, toggle, concluidas, limpar }
}

import { useEffect, useState } from 'react'

type Tema = 'claro' | 'escuro'
const KEY = 'trilhas-estudo:tema'

function inicial(): Tema {
  try {
    const salvo = localStorage.getItem(KEY)
    if (salvo === 'claro' || salvo === 'escuro') return salvo
  } catch {
    /* ignora */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
}

export function useTema() {
  const [tema, setTema] = useState<Tema>(inicial)

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    try {
      localStorage.setItem(KEY, tema)
    } catch {
      /* ignora */
    }
  }, [tema])

  return { tema, alternar: () => setTema((t) => (t === 'claro' ? 'escuro' : 'claro')) }
}

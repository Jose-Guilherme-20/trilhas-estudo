import type { Trilha } from '../types'
import java from './java.json'
import react from './react.json'
import iaDotnet from './ia-dotnet.json'
import ingles from './ingles.json'

export const trilhas: Trilha[] = [java, react, iaDotnet, ingles] as Trilha[]

export function getTrilha(id: string | undefined): Trilha | undefined {
  return trilhas.find((t) => t.id === id)
}

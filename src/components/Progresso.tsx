interface Props {
  valor: number
  total: number
}

export default function Progresso({ valor, total }: Props) {
  const pct = total === 0 ? 0 : Math.round((valor / total) * 100)
  return (
    <div className="progresso" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="progresso-barra" style={{ width: `${pct}%` }} />
    </div>
  )
}

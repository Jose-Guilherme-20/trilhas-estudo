import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import TrilhaPage from './components/TrilhaPage'
import { useTema } from './theme'

export default function App() {
  const { tema, alternar } = useTema()

  return (
    <HashRouter>
      <header className="topo">
        <Link to="/" className="marca">
          Trilhas de estudo
        </Link>
        <button type="button" className="btn" onClick={alternar} aria-label="Alternar tema claro e escuro">
          {tema === 'claro' ? 'Modo escuro' : 'Modo claro'}
        </button>
      </header>
      <main className="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trilha/:id" element={<TrilhaPage />} />
          <Route path="/trilha/:id/:semana" element={<TrilhaPage />} />
          <Route path="*" element={<p>Página não encontrada. <Link to="/">Voltar</Link></p>} />
        </Routes>
      </main>
    </HashRouter>
  )
}

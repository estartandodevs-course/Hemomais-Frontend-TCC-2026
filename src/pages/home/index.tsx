import { useState } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/modules/button'
import './styles.css'

export function Home() {
  const [count, setCount] = useState(0)

  return (
    <section className="home-root">
      <h1 className="home-title">React + Vite + TypeScript</h1>
      <p className="home-subtitle">
        Boilerplate com React Router, ESLint e path aliases (<code>@/</code>) já configurados.
      </p>

      <div className="home-actions">
        <Button onClick={() => setCount((c) => c + 1)}>Cliques: {count}</Button>
        <Button variant="secondary" onClick={() => setCount(0)} disabled={count === 0}>
          Zerar
        </Button>
        <Link to="/rota-que-nao-existe" className="home-link">
          Testar página 404
        </Link>
      </div>
    </section>
  )
}

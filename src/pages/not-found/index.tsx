import { useNavigate } from 'react-router'
import { Button } from '@/components/modules/button'

export function NotFound() {
  const navigate = useNavigate()

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 40 }}>404</h1>
      <p style={{ color: 'var(--text-secondary)' }}>Página não encontrada.</p>
      <Button variant="outline" onClick={() => navigate('/')}>
        Voltar para a home
      </Button>
    </section>
  )
}
